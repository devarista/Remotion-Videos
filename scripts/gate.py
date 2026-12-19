#!/usr/bin/env python3
"""Hard Review Gate for the Remotion-Videos shared workspace.

Every video lives in `videos/<slug>/` and owns its own gate file
`videos/<slug>/review-gate.json` (project == slug). All build entry points —
scripts/make_vo.py, scripts/mix_audio.py, scripts/audio_check.py,
scripts/stills.mjs, scripts/video-cli.mjs — call this module with the slug.

Workspace CLI (run from the Remotion-Videos root):
  python scripts/gate.py seal <slug>
  python scripts/gate.py approve <slug> --quote "<explicit user approval>"
  python scripts/gate.py reopen <slug>
  python scripts/gate.py require <slug>
  python scripts/gate.py require-workspace
  python scripts/gate.py status <slug>
  python scripts/gate.py list

Gate lifecycle:
  pending (after scaffold, + `seal` once script-editable.md exists)
    -> explicit user approval in chat -> `approve <slug> --quote "..."`
  approved -> if script-editable.md narration is edited: `reopen <slug>` makes
    it pending again; present the updated gate in chat, wait for NEW explicit
    approval, then `seal` (if needed) + `approve` again.

Approval is bound to the video slug, the narration hash and the timeline
narration. Changing any beat, copying a gate to another video, or stale
narration invalidates it.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Mapping

BEAT_ORDER = ["hook", "delay1", "delay2", "rehook", "answer", "payoff", "closing"]
GATE_FILENAME = "review-gate.json"
TIMELINE_REL = Path("src") / "timeline.json"
SCRIPT_EDITABLE_REL = Path("script-editable.md")
SCRIPT_MD_REL = Path("script.md")
VIDEOS_DIRNAME = "videos"
SLUG_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
ROOT = Path(__file__).resolve().parent.parent

_SECTION_RE = re.compile(r"(?m)^##\s+(\d+)\s*·\s*[^\n]*\n")
_NARRATION_RE = re.compile(
    r"(?m)^Narration:\s*\n(.*?)(?:\n\s*\n|\nMarkers:|\Z)", re.S
)
_MARKER_RE = re.compile(r"\[\[[^\]]*\]\]")


class GateError(RuntimeError):
    """Raised when a Review Gate is missing, pending, tampered with, or stale."""


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def clean_text(value: Any) -> str:
    return " ".join(str(value).split())


def resolve_video_dir(slug: str, root: Path | None = None) -> Path:
    """Validate a slug and return <root>/videos/<slug> (no existence check)."""
    base = Path(root) if root is not None else ROOT
    if not isinstance(slug, str) or not SLUG_RE.match(slug):
        raise GateError(
            f"Invalid video slug {slug!r}. Use lowercase letters, digits and single hyphens."
        )
    return base / VIDEOS_DIRNAME / slug


def video_slugs(root: Path | None = None) -> list[str]:
    """Slugs of scaffolded videos (folders with an index.ts) in sorted order."""
    base = Path(root) if root is not None else ROOT
    videos_dir = base / VIDEOS_DIRNAME
    if not videos_dir.is_dir():
        return []
    slugs: list[str] = []
    for entry in sorted(videos_dir.iterdir(), key=lambda p: p.name):
        if entry.is_dir() and SLUG_RE.match(entry.name) and (entry / "index.ts").is_file():
            slugs.append(entry.name)
    return slugs


def gate_path(video_dir: Path) -> Path:
    return video_dir / GATE_FILENAME


def timeline_path(video_dir: Path) -> Path:
    return video_dir / TIMELINE_REL


def script_editable_path(video_dir: Path) -> Path:
    return video_dir / SCRIPT_EDITABLE_REL


# ---------------------------------------------------------------------------
# Narration sources: script-editable.md, gate JSON, timeline.json
# ---------------------------------------------------------------------------

def parse_editable_script(path: Path) -> list[tuple[str, str]]:
    """Read the 7 numbered sections of script-editable.md.

    Returns [(beat_id, raw_narration)] in canonical BEAT_ORDER. raw_narration
    keeps inline markers such as [[pause: 300ms]]; spoken_text() strips them.
    """
    script = Path(path)
    if not script.is_file():
        raise GateError(f"Missing editable script: {script}")
    text = script.read_text(encoding="utf-8")
    sections = _SECTION_RE.split(text)
    found: dict[int, str] = {}
    for i in range(1, len(sections), 2):
        num = int(sections[i])
        if not 1 <= num <= 7:
            continue
        body = sections[i + 1]
        match = _NARRATION_RE.search(body)
        if not match:
            raise GateError(f"Beat {num}: no `Narration:` block found in {script}")
        found[num] = " ".join(
            line.strip() for line in match.group(1).strip().splitlines()
        )
    segments: list[tuple[str, str]] = []
    for idx, beat_id in enumerate(BEAT_ORDER, 1):
        if idx not in found:
            raise GateError(f"Beat {idx} ({beat_id}) missing from {script}")
        segments.append((beat_id, found[idx]))
    return segments


def spoken_text(raw: str) -> str:
    """Strip [[...]] markers and collapse whitespace to match timeline beat text."""
    return clean_text(_MARKER_RE.sub(" ", raw))


def narration_from_script(path: Path) -> dict[str, str]:
    narration: dict[str, str] = {}
    for beat_id, raw in parse_editable_script(path):
        text = spoken_text(raw)
        if not text:
            raise GateError(f"Beat {beat_id}: narration is empty in {path}")
        narration[beat_id] = text
    return narration


def narration_pairs(beats: Any) -> list[list[str]]:
    """Return [[beat_id, text], ...] in canonical order, validating all 7 beats."""
    if isinstance(beats, Mapping):
        keys = set(beats.keys())
        missing = [b for b in BEAT_ORDER if b not in keys]
        if missing:
            raise GateError("Narration/gate is missing beats: " + ", ".join(missing))
        pairs = [[bid, clean_text(beats[bid])] for bid in BEAT_ORDER]
    elif isinstance(beats, (list, tuple)):
        pairs = []
        for item in beats:
            if not isinstance(item, (list, tuple)) or len(item) < 2:
                raise GateError("Each narration beat must be [beat_id, text].")
            pairs.append([str(item[0]), clean_text(item[1])])
        ids = [pair[0] for pair in pairs]
        missing = [b for b in BEAT_ORDER if b not in ids]
        extra = [b for b in ids if b not in BEAT_ORDER]
        if missing or extra or len(ids) != len(BEAT_ORDER):
            raise GateError(
                "Narration beats must be exactly "
                + ", ".join(BEAT_ORDER)
                + f" (missing={missing}, extra={extra})."
            )
        by_id = {pair[0]: pair[1] for pair in pairs}
        pairs = [[bid, by_id[bid]] for bid in BEAT_ORDER]
    else:
        raise GateError("Narration must be a mapping or list of 7 beats.")
    for beat_id, text in pairs:
        if not text:
            raise GateError(f"Beat {beat_id}: narration text is empty.")
    return pairs


def narration_hash(beats: Any) -> str:
    """SHA-256 of the canonical narration JSON; identical for gate and timeline."""
    payload = json.dumps(narration_pairs(beats), ensure_ascii=False, separators=(",", ":"))
    return hashlib.sha256(payload.encode("utf-8")).hexdigest()


def narration_hash_from_segments(segments: Any) -> str:
    """segments: iterable of (beat_id, text[, tail_frames])."""
    mapping: dict[str, str] = {}
    for item in segments:
        if isinstance(item, (list, tuple)) and len(item) >= 2:
            mapping[str(item[0])] = str(item[1])
        else:
            raise GateError("Narration segments must be (beat_id, text) tuples.")
    return narration_hash(mapping)


def read_timeline(path: Path) -> dict[str, Any]:
    if not Path(path).is_file():
        raise GateError(f"Timeline missing: {path}. Run scripts/make_vo.py <slug> after approval.")
    try:
        doc = json.loads(Path(path).read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        raise GateError(f"Timeline is not valid JSON: {path} ({exc})") from exc
    if not isinstance(doc, dict) or not isinstance(doc.get("beats"), list):
        raise GateError(f"Timeline has no beats array: {path}")
    return doc


def narration_hash_from_timeline(path: Path) -> str:
    doc = read_timeline(path)
    return narration_hash({str(b.get("id")): b.get("text", "") for b in doc["beats"]})


# ---------------------------------------------------------------------------
# Gate file IO and validation
# ---------------------------------------------------------------------------

def _read_gate_raw(video_dir: Path) -> dict[str, Any]:
    path = gate_path(video_dir)
    if not path.is_file():
        raise GateError(
            f"Review Gate missing for '{video_dir.name}' ({path}). "
            "Present the full Review Gate in chat and STOP for explicit user approval before any build."
        )
    try:
        gate = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        raise GateError(f"review-gate.json is not valid JSON: {path} ({exc})") from exc
    if not isinstance(gate, dict):
        raise GateError("review-gate.json must contain a JSON object.")
    return gate


def _write_gate(video_dir: Path, gate: dict[str, Any]) -> None:
    gate_path(video_dir).write_text(
        json.dumps(gate, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )


def _check_project(gate: Mapping[str, Any], video_dir: Path) -> None:
    if gate.get("project") != video_dir.name:
        raise GateError(
            f"review-gate.json belongs to '{gate.get('project')}', not '{video_dir.name}'. "
            "Copying a gate to another video never authorizes it."
        )


def load_gate(video_dir: Path) -> dict[str, Any]:
    """Load and validate review-gate.json (project binding + narration seal)."""
    gate = _read_gate_raw(video_dir)
    _check_project(gate, video_dir)
    if gate.get("version") != 1:
        raise GateError("review-gate.json version must be 1.")
    if gate.get("status") not in {"pending", "approved"}:
        raise GateError("review-gate.json status must be 'pending' or 'approved'.")
    expected = gate.get("narrationSha256")
    if not isinstance(expected, str) or len(expected) != 64:
        raise GateError(
            "review-gate.json narrationSha256 is not sealed. "
            f"Run `python scripts/gate.py seal {video_dir.name}` on the pending gate."
        )
    actual = narration_hash(gate.get("narration"))
    if actual != expected:
        raise GateError(
            "review-gate.json narrationSha256 does not match its narration; "
            f"run `python scripts/gate.py seal {video_dir.name}` on a pending gate."
        )
    if gate["status"] == "approved":
        approval = gate.get("approval")
        if (
            not isinstance(approval, Mapping)
            or not clean_text(approval.get("quote", ""))
            or not clean_text(approval.get("approvedAt", ""))
        ):
            raise GateError("Approved gate is missing approval.quote / approval.approvedAt.")
    return gate


def _check_script_md(video_dir: Path, narration: Mapping[str, str]) -> list[str]:
    script_md = video_dir / SCRIPT_MD_REL
    if not script_md.is_file():
        return [f"script.md missing ({script_md})"]
    normalized_md = clean_text(script_md.read_text(encoding="utf-8"))
    missing = [bid for bid in BEAT_ORDER if clean_text(narration[bid]) not in normalized_md]
    if missing:
        return [
            "script.md is missing approved narration for: "
            + ", ".join(missing)
            + ". Update script.md to the approved gate text before recording approval."
        ]
    return []


def gate_problems(video_dir: Path, check_timeline: bool = True) -> list[str]:
    """Return every reason the gate does not currently authorize a build."""
    problems: list[str] = []
    try:
        raw = _read_gate_raw(video_dir)
    except GateError as exc:
        return [str(exc)]
    try:
        _check_project(raw, video_dir)
    except GateError as exc:
        return [str(exc)]
    if raw.get("status") != "approved":
        if raw.get("status") == "pending":
            return [
                f"Review Gate is PENDING for '{video_dir.name}'. STOP: present the Review Gate in chat "
                "and wait for a NEW explicit user message approving it before make_vo/audio/render/stills/thumbnail/studio."
            ]
        return [f"Review Gate status is invalid: {raw.get('status')!r}."]
    try:
        gate = load_gate(video_dir)
    except GateError as exc:
        return [str(exc)]
    narration = gate["narration"]
    editable = script_editable_path(video_dir)
    if not editable.is_file():
        problems.append(
            f"script-editable.md is missing ({editable}). Write it from the approved gate, then seal/approve."
        )
    else:
        try:
            current_hash = narration_hash(narration_from_script(editable))
        except GateError as exc:
            problems.append(str(exc))
        else:
            if current_hash != gate["narrationSha256"]:
                problems.append(
                    "script-editable.md narration no longer matches the approved gate "
                    f"(edited after approval or stale). Run `python scripts/gate.py reopen {video_dir.name}`, "
                    "present the updated Review Gate in chat and wait for a NEW explicit user approval."
                )
    problems.extend(_check_script_md(video_dir, narration))
    if check_timeline:
        tl = timeline_path(video_dir)
        if not tl.is_file():
            problems.append(
                f"Timeline missing ({tl}). After approval run `python scripts/make_vo.py {video_dir.name}`."
            )
        else:
            try:
                tl_hash = narration_hash_from_timeline(tl)
            except GateError as exc:
                problems.append(str(exc))
            else:
                if tl_hash != gate["narrationSha256"]:
                    problems.append(
                        "Timeline narration does not match the approved Review Gate "
                        "(edited after approval or stale). STOP, present the updated gate and wait for fresh approval."
                    )
    return problems


def require_approved(slug: str, check_timeline: bool = True) -> dict[str, Any]:
    """Validate that <slug> is approved for building; raise GateError otherwise."""
    video_dir = resolve_video_dir(slug)
    problems = gate_problems(video_dir, check_timeline=check_timeline)
    if problems:
        if len(problems) == 1 and "PENDING" in problems[0]:
            raise GateError(problems[0])
        raise GateError(
            f"Review Gate for '{slug}' does not authorize this build:\n- " + "\n- ".join(problems)
        )
    return load_gate(video_dir)


def seal_pending(slug: str) -> dict[str, Any]:
    """Populate a pending gate's narration + narrationSha256 from script-editable.md."""
    video_dir = resolve_video_dir(slug)
    gate = _read_gate_raw(video_dir)
    _check_project(gate, video_dir)
    if gate.get("status") != "pending":
        raise GateError(
            f"Gate for '{slug}' is {gate.get('status')!r}; seal only works on a pending gate. "
            f"If narration changed after approval, run `python scripts/gate.py reopen {slug}` first."
        )
    if gate.get("version") != 1:
        gate["version"] = 1
    narration = narration_from_script(script_editable_path(video_dir))
    gate["narration"] = narration
    gate["narrationSha256"] = narration_hash(narration)
    gate.pop("approval", None)
    gate["sealedAt"] = now_iso()
    _write_gate(video_dir, gate)
    load_gate(video_dir)
    return gate


def reopen(slug: str) -> dict[str, Any]:
    """After an approved video's script-editable.md changed, return it to pending.

    Lowering the gate to pending never authorizes a build. Present the updated
    gate in chat and wait for a NEW explicit user approval before approve().
    """
    video_dir = resolve_video_dir(slug)
    raw = _read_gate_raw(video_dir)
    _check_project(raw, video_dir)
    if raw.get("status") == "pending":
        sealed = seal_pending(slug)
        return sealed
    if raw.get("status") != "approved":
        raise GateError(f"Cannot reopen gate with status {raw.get('status')!r}.")
    gate = load_gate(video_dir)
    narration = narration_from_script(script_editable_path(video_dir))
    new_hash = narration_hash(narration)
    if new_hash == gate["narrationSha256"]:
        raise GateError(
            "script-editable.md narration is unchanged from the approved gate; nothing to reopen."
        )
    gate["status"] = "pending"
    gate["narration"] = narration
    gate["narrationSha256"] = new_hash
    gate.pop("approval", None)
    gate["reopenedAt"] = now_iso()
    _write_gate(video_dir, gate)
    load_gate(video_dir)
    return gate


def approve(slug: str, quote: str) -> dict[str, Any]:
    """Record fresh explicit user approval for a pending, sealed gate."""
    video_dir = resolve_video_dir(slug)
    quote = clean_text(quote)
    if len(quote) < 8:
        raise GateError("approve requires --quote with the user's explicit approving message (at least 8 characters).")
    gate = load_gate(video_dir)
    if gate["status"] != "pending":
        raise GateError(
            f"Gate for '{slug}' is already approved. If script-editable.md changed, run "
            f"`python scripts/gate.py reopen {slug}`, present the updated Review Gate and wait for a NEW approval."
        )
    try:
        current_hash = narration_hash(narration_from_script(script_editable_path(video_dir)))
    except GateError as exc:
        raise GateError(str(exc)) from exc
    if current_hash != gate["narrationSha256"]:
        raise GateError(
            "script-editable.md narration differs from the sealed pending gate. "
            f"Run `python scripts/gate.py seal {slug}` after updating the pending gate, then approve."
        )
    md_problems = _check_script_md(video_dir, gate["narration"])
    if md_problems:
        raise GateError(" ".join(md_problems))
    gate["status"] = "approved"
    gate["approval"] = {
        "approvedBy": "user",
        "approvedAt": now_iso(),
        "quote": quote,
    }
    _write_gate(video_dir, gate)
    return load_gate(video_dir)


def status(slug: str) -> dict[str, Any]:
    video_dir = resolve_video_dir(slug)
    info: dict[str, Any] = {
        "video": slug,
        "gate_file": str(gate_path(video_dir)),
        "state": "blocked",
    }
    if not video_dir.is_dir():
        info["reasons"] = [f"Video folder not found: {video_dir}"]
        return info
    try:
        raw = _read_gate_raw(video_dir)
        info["project"] = raw.get("project")
        info["status"] = raw.get("status")
        info["narrationSha256"] = raw.get("narrationSha256")
        info["approval"] = raw.get("approval")
    except GateError as exc:
        info["reasons"] = [str(exc)]
        return info
    check_timeline = raw.get("status") != "pending"
    problems = gate_problems(video_dir, check_timeline=check_timeline)
    if not problems:
        info["state"] = "approved"
    elif raw.get("status") == "pending" and all(
        "PENDING" in p for p in problems
    ):
        info["state"] = "pending"
    else:
        info["reasons"] = problems
    return info


def require_workspace() -> None:
    """All scaffolded videos must be approved (used by Studio before opening)."""
    problems: list[str] = []
    for slug in video_slugs():
        p = gate_problems(resolve_video_dir(slug), check_timeline=True)
        if p:
            problems.append(f"[{slug}] " + " ".join(p))
    if problems:
        raise GateError("Workspace has unapproved or stale video gates:\n" + "\n".join(problems))


def _print_blocked(exc: Exception) -> None:
    print(f"[REVIEW GATE BLOCKED] {exc}", file=sys.stderr)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Hard Review Gate for Remotion-Videos")
    sub = parser.add_subparsers(dest="command", required=True)

    p_seal = sub.add_parser("seal", help="seal a pending gate from script-editable.md")
    p_seal.add_argument("slug")

    p_approve = sub.add_parser("approve", help="record explicit user approval for a pending gate")
    p_approve.add_argument("slug")
    p_approve.add_argument("--quote", required=True, help="the user's explicit approving message")

    p_reopen = sub.add_parser("reopen", help="return an edited approved gate to pending")
    p_reopen.add_argument("slug")

    p_require = sub.add_parser("require", help="exit non-zero unless <slug> is approved")
    p_require.add_argument("slug")

    sub.add_parser("require-workspace", help="exit non-zero unless every scaffolded video is approved")

    p_status = sub.add_parser("status", help="print gate status JSON for <slug>")
    p_status.add_argument("slug")

    sub.add_parser("list", help="print gate status JSON for every scaffolded video")

    args = parser.parse_args(argv)
    try:
        if args.command == "seal":
            gate = seal_pending(args.slug)
            print(f"[REVIEW GATE] sealed pending - {args.slug} - {gate['narrationSha256']}")
        elif args.command == "approve":
            gate = approve(args.slug, args.quote)
            print(f"[REVIEW GATE] approved - {gate['project']} - {gate['narrationSha256']}")
        elif args.command == "reopen":
            gate = reopen(args.slug)
            print(
                f"[REVIEW GATE] reopened pending - {args.slug} - {gate['narrationSha256']}\n"
                "Present the updated Review Gate in chat and wait for a NEW explicit user approval."
            )
        elif args.command == "require":
            gate = require_approved(args.slug, check_timeline=True)
            print(f"[REVIEW GATE] approved - {gate['project']} - {gate['narrationSha256']}")
        elif args.command == "require-workspace":
            require_workspace()
            print("[REVIEW GATE] workspace approved")
        elif args.command == "status":
            print(json.dumps(status(args.slug), indent=2, ensure_ascii=False))
        elif args.command == "list":
            print(json.dumps([status(s) for s in video_slugs()], indent=2, ensure_ascii=False))
    except GateError as exc:
        _print_blocked(exc)
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
