#!/usr/bin/env python3
"""Deterministic random Delay 1 archetype roll (House Style v3.8).

Usage (from the Remotion-Videos root):
    python scripts/delay1_roll.py <slug>

Seed = the video slug (kebab-case, e.g. redis-postgres-bodyguard-2026-12-20).
    roll = int(sha256(slug)[:8], 16)
    pick = roll % N
Skip the archetype ids recorded on the `Delay 1 archetype: <id>` header line of
the last two existing videos (videos/*/script.md, newest publishDate first);
step (pick + 1) % N until the pick is not in that recent set. While fewer than
two workspace videos record an id, fall back to the bootstrap recent set from
scripts/delay1_archetypes.json. Same slug always yields the same archetype.
"""
from __future__ import annotations

import hashlib
import json
import re
import sys
from pathlib import Path

ARCHETYPE_RE = re.compile(r"(?im)^\s*Delay 1 archetype:\s*([a-z0-9-]+)\s*$")
VIDEO_JSON_DATE_RE = re.compile(r'"publishDate"\s*:\s*"([0-9-]+)"')


def load_config(root: Path) -> dict:
    cfg_path = root / "scripts" / "delay1_archetypes.json"
    return json.loads(cfg_path.read_text(encoding="utf-8"))


def recorded_history(root: Path) -> list[tuple[str, str]]:
    """Return [(sort_key, archetype_id)] for workspace videos that recorded one."""
    videos_dir = root / "videos"
    if not videos_dir.is_dir():
        return []
    found: list[tuple[str, str]] = []
    for script in sorted(videos_dir.glob("*/script.md")):
        match = ARCHETYPE_RE.search(script.read_text(encoding="utf-8", errors="replace"))
        if not match:
            continue
        folder = script.parent
        sort_key = folder.name
        vj = folder / "video.json"
        if vj.is_file():
            date_match = VIDEO_JSON_DATE_RE.search(vj.read_text(encoding="utf-8", errors="replace"))
            if date_match:
                sort_key = date_match.group(1) + "|" + folder.name
        found.append((sort_key, match.group(1)))
    found.sort(key=lambda item: item[0])
    return found


def roll_archetype(slug: str, ids: list[str], recent: list[str]) -> dict:
    digest = hashlib.sha256(slug.encode("utf-8")).hexdigest()
    roll = int(digest[:8], 16)
    n = len(ids)
    pick = roll % n
    skipped: list[str] = []
    recent_set = set(recent)
    while ids[pick] in recent_set and len(skipped) < n:
        skipped.append(ids[pick])
        pick = (pick + 1) % n
    return {
        "slug": slug,
        "sha256": digest,
        "roll": roll,
        "rawPick": roll % n,
        "pick": pick,
        "total": n,
        "id": ids[pick],
        "skipped": skipped,
        "recent": recent,
    }


def main(argv: list[str]) -> int:
    if len(argv) < 2 or argv[1] in ("-h", "--help"):
        print(__doc__.strip())
        return 0 if len(argv) >= 2 else 2
    slug = argv[1].strip().lower()
    root = Path(__file__).resolve().parent.parent
    cfg = load_config(root)
    entries = cfg["archetypes"]
    ids = [entry["id"] for entry in entries]
    names = {entry["id"]: entry["name"] for entry in entries}

    history = recorded_history(root)
    if len(history) >= 2:
        recent = [arch for _, arch in history[-2:]]
        recent_source = "last two workspace videos"
    else:
        recent = list(cfg.get("bootstrapRecent", []))
        recent_source = "bootstrap reference set (fewer than two recorded workspace videos)"

    result = roll_archetype(slug, ids, recent)
    print(f"seed: {result['slug']}")
    print(
        f"roll: {result['roll']} (sha256[:8] = 0x{result['sha256'][:8]} -> {result['roll']} mod {result['total']} = {result['rawPick']})"
    )
    print(f"pick: {result['pick'] + 1}/{result['total']} — {result['id']} ({names.get(result['id'], '?')})")
    print(f"skipped: {', '.join(result['skipped']) if result['skipped'] else 'none'}")
    print(f"recent: {', '.join(result['recent']) if result['recent'] else 'none'} ({recent_source})")
    print(f"record: Delay 1 archetype: {result['id']}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
