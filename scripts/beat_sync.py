#!/usr/bin/env python3
"""Librosa beat / onset / energy analysis for one video's mastered mix.

Usage (from the Remotion-Videos root):
    python scripts/beat_sync.py <slug>

Requires an approved Review Gate for <slug>. Analyzes the already-mastered
mix at public/videos/<slug>/audio/mix_final.wav (or ?raw to use the
voiceover stem) and writes videos/<slug>/audio/beat-map.json:

  tempoBpm, beats[]       beat_track times (s) + nearest word index per beat
  onsets[]                onset_detect times (s) + nearest word index
  energy[]                RMS per 250ms hop (visual pulse / pop gating)
  words[]                 timeline word boundaries (copied from timeline.json)
  beatsInWords            estimate: which beats have no onset within 120ms

Consumed by scenes for beat-synced pops/pulses and by mix QA. Word indices
use the same timeline word order as cues.json / mix_audio.py.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

import numpy as np

import librosa

from gate import GateError, require_approved, resolve_video_dir

ROOT = Path(__file__).resolve().parent.parent
HOP = 512
ENERGY_HOP_S = 0.25
SR = 22050


def nearest_word(words: list[dict], t: float) -> dict | None:
    best = None
    for i, w in enumerate(words):
        d = abs(float(w["start"]) - t)
        if best is None or d < best["dist"]:
            best = {"beat": w.get("segment"), "wordIndex": i, "dist": d, "start": float(w["start"])}
    return best


def main(slug: str, raw: bool = False) -> int:
    require_approved(slug, check_timeline=True)
    video_dir = resolve_video_dir(slug)
    timeline_path = video_dir / "src" / "timeline.json"
    timeline = json.loads(timeline_path.read_text(encoding="utf-8"))
    words = timeline["words"]
    if raw:
        audio = video_dir / "voiceover" / "full_vo.wav"
        label = "raw-vo"
    else:
        audio = ROOT / "public" / "videos" / slug / "audio" / "mix_final.wav"
        label = "mastered-mix"
    if not audio.is_file():
        raise GateError(f"Audio missing: {audio}. Run `npm run audio -- {slug}` first (or pass ?raw).")
    print(f"[{slug}] librosa {label}: {audio.name} (~{timeline['totalDurationSec']:.1f}s) ...", flush=True)
    y, sr = librosa.load(str(audio), sr=SR, mono=True)
    duration = float(len(y) / sr)

    tempo_arr = librosa.feature.tempo(y=y, sr=sr, hop_length=HOP)
    tempo_bpm = float(np.asarray(tempo_arr).reshape(-1)[0]) if np.size(tempo_arr) else 0.0
    _, beat_frames = librosa.beat.beat_track(y=y, sr=sr, hop_length=HOP, units="frames")
    beat_times = librosa.frames_to_time(np.asarray(beat_frames).reshape(-1), sr=sr, hop_length=HOP)
    onset_times = librosa.onset.onset_detect(y=y, sr=sr, hop_length=HOP, units="time", backtrack=True)

    rms_frames = librosa.feature.rms(y=y, frame_length=2048, hop_length=HOP)[0]
    frame_s = HOP / sr
    energy = []
    steps = max(1, int(round(ENERGY_HOP_S / frame_s)))
    for start in range(0, len(rms_frames), steps):
        chunk = rms_frames[start:start + steps]
        if len(chunk) == 0:
            continue
        energy.append({
            "t": round(float(start * frame_s), 3),
            "rms": round(float(np.sqrt(np.mean(np.asarray(chunk, dtype=np.float64) ** 2))), 5),
        })

    def annotate(times) -> list[dict]:
        out = []
        for t in np.asarray(times, dtype=np.float64).reshape(-1):
            near = nearest_word(words, float(t))
            out.append({
                "sec": round(float(t), 4),
                "frame": int(round(float(t) * 30)),
                "nearestWord": near,
            })
        return out

    beats = annotate(beat_times)
    onsets = annotate(onset_times)
    onset_secs = [o["sec"] for o in onsets]
    beats_no_onset = sum(
        1 for b in beats
        if not onset_secs or min(abs(s - b["sec"]) for s in onset_secs) > 0.12
    )

    result = {
        "slug": slug,
        "source": str(audio.relative_to(ROOT)) if audio.is_relative_to(ROOT) else str(audio),
        "sampleRate": sr,
        "durationSec": round(duration, 3),
        "timelineDurationSec": timeline["totalDurationSec"],
        "tempoBpm": round(tempo_bpm, 2),
        "beats": beats,
        "onsets": onsets,
        "energy": energy,
        "words": [
            {"segment": w.get("segment"), "text": w.get("text"),
             "start": round(float(w["start"]), 4), "end": round(float(w["end"]), 4)}
            for w in words
        ],
        "beatsInWords": {
            "totalBeats": len(beats),
            "beatsWithoutOnsetWithin120ms": beats_no_onset,
            "note": "High values mean the mastered mix has weak beat salience (speech + pad bed); use onsets/energy for visual pulses instead of forcing beats.",
        },
    }
    out_path = video_dir / "audio" / "beat-map.json"
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    print(
        f"[{slug}] tempo {tempo_bpm:.1f} BPM | {len(beats)} beats (nearest-word annotated) | "
        f"{len(onsets)} onsets | {len(energy)} energy hops | -> {out_path}"
    )
    return 0


if __name__ == "__main__":
    args = sys.argv[1:]
    raw = False
    slug = ""
    for a in args:
        if a in ("--raw", "raw", "?raw"):
            raw = True
        elif not a.startswith("-"):
            slug = a
    if not slug:
        raise SystemExit("Usage: python scripts/beat_sync.py <slug> [--raw]")
    try:
        raise SystemExit(main(slug, raw))
    except GateError as exc:
        print(f"[REVIEW GATE BLOCKED] {exc}", file=sys.stderr)
        raise SystemExit(2)
