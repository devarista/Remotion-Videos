#!/usr/bin/env python3
"""Render a video's declarative Manim chart clips (gate-checked).

Usage (from the Remotion-Videos root):
    python scripts/manim_render.py <slug> [--only <clip-id>]

Requires an approved Review Gate for <slug>. Each clip declared in
`videos/<slug>/manim/spec.json` is rendered with the shared
scripts/manim_scenes.py ChartClip scene at 1080x1920 / 30fps (transparent
background) and published to:

    public/videos/<slug>/manim/<clip-id>.mov
    public/videos/<slug>/manim/clips.json        (manifest: duration, fps, size)

Remotion scenes embed a clip with <OffthreadVideo> from
`videos/<slug>/manim/clips.json` + cue('<beat>', <word>) sequencing, e.g.
src/shared/components/ManimClip.

Clip kinds: line-drop | bars | share-arc | counter. See scripts/manim_scenes.py.
"""
from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

from gate import GateError, require_approved, resolve_video_dir

ROOT = Path(__file__).resolve().parent.parent
SCENES = ROOT / "scripts" / "manim_scenes.py"
PID = str(os.getpid())


def probe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe", "-v", "error",
            "-show_entries", "format=duration",
            "-of", "default=nw=1:nk=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


def render_one(slug: str, clip_id: str) -> Path:
    spec = str(resolve_video_dir(slug) / "manim" / "spec.json")
    out_dir = ROOT / "public" / "videos" / slug / "manim"
    out_dir.mkdir(parents=True, exist_ok=True)
    media = ROOT / "media" / "techprof" / slug / clip_id
    env = {
        **os.environ,
        "TECHPROF_MANIM_SPEC": spec,
        "TECHPROF_MANIM_CLIP": clip_id,
        "PYTHONHASHSEED": "0",
    }
    cmd = [
        sys.executable, "-m", "manim", "render",
        "--media_dir", str(media),
        "-o", clip_id,
        "--format=mov",
        "--renderer=cairo",
        "-t",
        "-r", "1080,1920",
        "--fps", "30",
        "--verbosity=error",
        str(SCENES), "ChartClip",
    ]
    print(f"[{slug}] manim {clip_id} ...", flush=True)
    subprocess.run(cmd, check=True, env=env, cwd=str(ROOT))
    src = media / "videos" / "images" / f"{clip_id}.mov"
    if not src.exists():
        found = sorted(media.rglob("*.mov"), key=lambda p: p.stat().st_mtime, reverse=True)
        if not found:
            raise RuntimeError(f"manim produced no mov for clip {clip_id} (media: {media})")
        src = found[0]
    dst = out_dir / f"{clip_id}.mov"
    shutil.copyfile(src, dst)
    shutil.rmtree(media, ignore_errors=True)
    return dst


def main(slug: str, only: str | None) -> int:
    require_approved(slug, check_timeline=True)
    spec_path = resolve_video_dir(slug) / "manim" / "spec.json"
    if not spec_path.is_file():
        raise GateError(
            f"Manim spec missing: {spec_path}. Add videos/{slug}/manim/spec.json "
            "(clips with id, kind, values) before rendering."
        )
    try:
        doc = json.loads(spec_path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        raise GateError(f"Manim spec is not valid JSON: {spec_path} ({exc})") from exc
    clips = doc.get("clips") or []
    if not isinstance(clips, list) or not clips:
        raise GateError("Manim spec needs a non-empty clips array.")
    for clip in clips:
        if not isinstance(clip, dict) or not {"id", "kind"} <= set(clip):
            raise GateError("Each manim clip needs at least id and kind.")
    todo = [c["id"] for c in clips if only is None or c["id"] == only]
    if not todo:
        raise GateError(f"No clip with id {only!r} in {spec_path}")
    manifest_path = ROOT / "public" / "videos" / slug / "manim" / "clips.json"
    manifest: dict = {"slug": slug, "clips": {}}
    if manifest_path.is_file() and only is not None:
        try:
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            manifest = {"slug": slug, "clips": {}}
    for clip_id in todo:
        dst = render_one(slug, clip_id)
        manifest["clips"][clip_id] = {
            "src": f"videos/{slug}/manim/{clip_id}.mov",
            "durationSec": round(probe_duration(dst), 3),
            "fps": 30,
            "width": 1080,
            "height": 1920,
        }
    manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(f"[{slug}] manim done: {len(todo)} clip(s) -> {manifest_path.parent} (clips.json updated: {sorted(manifest['clips'])})")
    return 0


if __name__ == "__main__":
    args = sys.argv[1:]
    only = None
    slug = ""
    i = 0
    while i < len(args):
        if args[i] == "--only" and i + 1 < len(args):
            only = args[i + 1]
            i += 2
            continue
        slug = args[i]
        i += 1
    if not slug or slug.startswith("-"):
        raise SystemExit("Usage: python scripts/manim_render.py <slug> [--only <clip-id>]")
    try:
        raise SystemExit(main(slug, only))
    except GateError as exc:
        print(f"[REVIEW GATE BLOCKED] {exc}", file=sys.stderr)
        raise SystemExit(2)
