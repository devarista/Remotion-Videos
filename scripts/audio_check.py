#!/usr/bin/env python3
"""Loudness check for one video's mastered mix.

Usage: python scripts/audio_check.py <slug>
Runs the vendored audio-mixing-mastering measure_loudness.py against
public/videos/<slug>/audio/mix_final.wav with the House Style targets
(-14 LUFS +/- 0.5, true peak <= -1.0 dBTP). Exits non-zero when out of spec.
"""
from __future__ import annotations

import subprocess
import sys
from pathlib import Path

from gate import GateError, require_approved, resolve_video_dir

ROOT = Path(__file__).resolve().parent.parent


def main(slug: str) -> int:
    require_approved(slug, check_timeline=True)
    audio = ROOT / "public" / "videos" / slug / "audio" / "mix_final.wav"
    if not audio.is_file():
        raise GateError(f"Mastered audio missing: {audio}. Run `npm run audio -- {slug}` first.")
    cmd = [
        sys.executable,
        str(ROOT / "scripts" / "measure_loudness.py"),
        str(audio),
        "--target-lufs", "-14",
        "--lufs-tolerance", "0.5",
        "--target-true-peak", "-1",
        "--pretty",
    ]
    return subprocess.run(cmd).returncode


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1].startswith("-"):
        raise SystemExit("Usage: python scripts/audio_check.py <slug>")
    try:
        raise SystemExit(main(sys.argv[1]))
    except GateError as exc:
        print(f"[REVIEW GATE BLOCKED] {exc}", file=sys.stderr)
        raise SystemExit(2)
