"""Voiceover + word-level timing for one video in Remotion-Videos.

Usage (from the Remotion-Videos root):
  python scripts/make_vo.py <slug>

Requires an approved Review Gate for <slug>. Voice: en-US-AndrewNeural at +15%.

Narration is loaded from `videos/<slug>/script-editable.md`: each beat
section's `Narration:` block is the source of truth. Inline markers:
  [[pause: 250ms]]  -> real silence inserted in the VO at that spot
  any other [[...]] -> stripped from the spoken text (production notes only)

Outputs inside videos/<slug>/:
  voiceover/<id>.mp3             per-beat narration audio (cached by content hash)
  voiceover/raw_words/<id>.json  word boundaries relative to segment start
  voiceover/chunks/              per-phrase cache (hash of voice + rate + text)
  voiceover/full_vo.wav          all segments placed on the video timeline
  voiceover/words_raw.json       global word timings (segment, text, start, end)
  voiceover/timeline.json        beat frame/seconds timeline (single source of truth)
  src/timeline.json              copy consumed by Remotion
"""
import asyncio
import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path

import edge_tts

from gate import (
    GateError,
    narration_hash_from_segments,
    parse_editable_script,
    require_approved,
    resolve_video_dir,
    spoken_text,
)

VOICE = "en-US-AndrewNeural"
RATE = "+15%"
# Default only; configure() overrides from videos/<slug>/video.json ("fps": 30|60).
FPS = 30
ROOT = Path(__file__).resolve().parent.parent

# Per-video paths, populated by configure(slug).
SLUG = ""
VIDEO_DIR = ROOT
OUT_DIR = ROOT
RAW_DIR = ROOT
CHUNK_DIR = ROOT
CHUNK_WORDS_DIR = ROOT
SCRIPT_MD = ROOT / "script-editable.md"
TIMELINE_DST = ROOT / "timeline.json"

# Tail silence after the narration (including any trailing [[pause:]]),
# authored at 30 fps and scaled to the per-video fps in load_segments()
# (so 8f @30 becomes 16f @60).
TAIL_FRAMES = {
    "hook": 8,
    "delay1": 8,
    "delay2": 8,
    "rehook": 8,
    "answer": 10,
    "payoff": 10,
    "closing": 20,
}

PAUSE_RE = re.compile(r"\[\[pause:\s*(\d+)\s*ms\s*\]\]", re.I)
MARKER_RE = re.compile(r"\[\[.*?\]\]", re.S)


def configure(slug: str):
    """Resolve per-video paths and enforce the approved Review Gate."""
    global SLUG, VIDEO_DIR, OUT_DIR, RAW_DIR, CHUNK_DIR, CHUNK_WORDS_DIR
    global SCRIPT_MD, TIMELINE_DST, FPS
    gate = require_approved(slug, check_timeline=False)
    SLUG = slug
    VIDEO_DIR = resolve_video_dir(slug)
    # Per-video fps (Pipeline v4: 30 or 60 from video.json, default 30 for
    # pre-v4 videos that predate the field).
    FPS = 30
    config_path = VIDEO_DIR / "video.json"
    if config_path.exists():
        try:
            config = json.loads(config_path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            raise SystemExit(f"Cannot read {config_path}: {exc}") from exc
        candidate = config.get("fps", 30)
        if candidate not in (30, 60):
            raise SystemExit(f"{config_path}: fps must be 30 or 60, got {candidate!r}")
        FPS = int(candidate)
    OUT_DIR = VIDEO_DIR / "voiceover"
    RAW_DIR = OUT_DIR / "raw_words"
    CHUNK_DIR = OUT_DIR / "chunks"
    CHUNK_WORDS_DIR = RAW_DIR / "chunks"
    SCRIPT_MD = VIDEO_DIR / "script-editable.md"
    TIMELINE_DST = VIDEO_DIR / "src" / "timeline.json"
    for folder in (OUT_DIR, RAW_DIR, CHUNK_DIR, CHUNK_WORDS_DIR):
        folder.mkdir(parents=True, exist_ok=True)
    return gate


def load_segments() -> list[tuple[str, str, int]]:
    """Read the 7 beat narrations (with markers) from script-editable.md."""
    try:
        parsed = parse_editable_script(SCRIPT_MD)
    except GateError as exc:
        raise SystemExit(str(exc)) from exc
    return [
        (seg_id, raw, int(round(TAIL_FRAMES[seg_id] * FPS / 30)))
        for seg_id, raw in parsed
    ]


def parse_narration(raw: str) -> tuple[str, list[tuple[str, object]]]:
    """Split a narration line into ('speech', text) / ('pause', ms) parts.

    Returns (spoken_text, parts). Spoken text has every [[...]] marker removed.
    """
    parts: list[tuple[str, object]] = []
    pos = 0
    for m in PAUSE_RE.finditer(raw):
        seg = re.sub(r"\s+", " ", MARKER_RE.sub(" ", raw[pos : m.start()])).strip()
        if seg:
            parts.append(("speech", seg))
        parts.append(("pause", int(m.group(1))))
        pos = m.end()
    tail = re.sub(r"\s+", " ", MARKER_RE.sub(" ", raw[pos:])).strip()
    if tail:
        parts.append(("speech", tail))
    spoken = " ".join(p[1] for p in parts if p[0] == "speech")
    return spoken, parts


# Pronunciation expansions applied ONLY to the text handed to edge-tts
# (captions, the gate hash, and timeline narration keep the original):
# a standalone number followed by x ("181x") is spoken "181 times", and a
# slash between words ("search/parsing") is spoken "search or parsing".
# The x pattern requires a non-word char after x, so resolution strings
# like "1080x1920" are untouched.
MULTIPLIER_RE = re.compile(r"(?<![\w])(\d+(?:\.\d+)?)x(?![\w])")
SLASH_RE = re.compile(r"(?<=\w)\s*/\s*(?=\w)")


def expand_spoken(text: str) -> str:
    """TTS-only pronunciation: '181x' -> '181 times', 'a/b' -> 'a or b'."""
    text = MULTIPLIER_RE.sub(r"\1 times", text)
    # 'and/or' is spoken 'and or' (the slash itself is silent/drop — the
    # following word already IS 'or'); handle before the general rule.
    text = re.sub(r"(?<=\band)\s*/\s*(?=or\b)", " ", text, flags=re.I)
    text = SLASH_RE.sub(" or ", text)
    return text


def _norm_word(s: str) -> str:
    return re.sub(r"[^a-z0-9]", "", s.lower())


def _expected_tts_norms(token: str) -> list[str]:
    """Normalized TTS words one original caption token expands to."""
    m = re.match(r"^(\d+(?:\.\d+)?)x(?=$|[^\w])", token)
    if m:
        return [_norm_word(m.group(1)), "times"]
    if "/" in token:
        parts = [_norm_word(p) for p in token.split("/")]
        parts = [p for p in parts if p]
        if parts == ["and", "or"]:
            return ["and", "or"]
        out: list[str] = []
        for i, part in enumerate(parts):
            if i:
                out.append("or")
            out.append(part)
        return out
    return [_norm_word(token)]


def merge_expanded_words(spoken: str, words: list[dict]) -> list[dict]:
    """Fold expanded TTS word groups back into single original tokens.

    edge-tts returns '181' + 'times' for one caption token '181x'; merging
    them (span = first.start .. last.end, text = original token) keeps
    timeline word indices aligned with caption/narration tokens. Tokens
    without expansions pass through untouched (pre-existing edge-tts
    merges such as '11 seconds' are left for cues.ts to remap).
    """
    tokens = spoken.split()
    if not any(len(_expected_tts_norms(t)) > 1 for t in tokens):
        return words
    out: list[dict] = []
    i = 0
    for token in tokens:
        expected = _expected_tts_norms(token)
        if i >= len(words):
            break
        if len(expected) > 1:
            group = words[i : i + len(expected)]
            if len(group) == len(expected) and [
                _norm_word(str(w["text"])) for w in group
            ] == expected:
                first_off = float(group[0]["offset"])
                last_end = float(group[-1]["offset"]) + float(group[-1]["duration"])
                label = token.rstrip(".,!?;:")
                out.append(
                    {
                        "text": label,
                        "offset": round(first_off, 4),
                        "duration": round(last_end - first_off, 4),
                    }
                )
                i += len(expected)
                continue
        out.append(words[i])
        i += 1
    out.extend(words[i:])
    return out


def probe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=nw=1:nk=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


async def synth_chunk(text: str):
    """Synthesize one phrase (no markers) through edge-tts, cached by content hash."""
    key = hashlib.sha1(f"{VOICE}|{RATE}|{text}".encode("utf-8")).hexdigest()[:16]
    mp3_path = CHUNK_DIR / f"{key}.mp3"
    words_path = CHUNK_WORDS_DIR / f"{key}.json"
    if mp3_path.exists() and words_path.exists():
        return mp3_path, json.loads(words_path.read_text(encoding="utf-8"))

    comm = edge_tts.Communicate(text, VOICE, rate=RATE, boundary="WordBoundary")
    words = []
    with open(mp3_path, "wb") as f:
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                words.append(
                    {
                        "text": chunk["text"],
                        "offset": chunk["offset"] / 10_000_000,
                        "duration": chunk["duration"] / 10_000_000,
                    }
                )
    words_path.write_text(json.dumps(words, indent=2), encoding="utf-8")
    return mp3_path, words


def compose_beat_mp3(out_path: Path, specs: list[dict]):
    """Concatenate trimmed phrase mp3s, padding each with its pause silence.

    Each spec: {path, start, end, pause} — audio is cut to [start, end] so the
    extra leading/trailing silence edge-tts adds per phrase does not stack up
    at every [[pause:]] boundary.
    """
    inputs: list[str] = []
    filters: list[str] = []
    for i, sp in enumerate(specs):
        inputs.extend(["-i", str(sp["path"])])
        total = (sp["end"] - sp["start"]) + sp["pause"]
        filters.append(
            f"[{i}:a]atrim=start={sp['start']:.4f}:end={sp['end']:.4f},"
            f"asetpts=PTS-STARTPTS,apad=whole_dur={total:.4f}[a{i}]"
        )
    n = len(specs)
    filter_complex = (
        ";".join(filters)
        + ";"
        + "".join(f"[a{i}]" for i in range(n))
        + f"concat=n={n}:v=0:a=1[out]"
    )
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-hide_banner",
            "-loglevel",
            "error",
            *inputs,
            "-filter_complex",
            filter_complex,
            "-map",
            "[out]",
            "-c:a",
            "libmp3lame",
            "-b:a",
            "96k",
            str(out_path),
        ],
        check=True,
    )


async def synth_segment(seg_id: str, raw_text: str):
    """Beat narration mp3 + word boundaries (supports [[pause: Nms]] markers)."""
    mp3_path = OUT_DIR / f"{seg_id}.mp3"
    words_path = RAW_DIR / f"{seg_id}.json"
    meta_path = RAW_DIR / f"{seg_id}.meta.json"
    spoken, parts = parse_narration(raw_text)
    # Cache key includes the expanded TTS text so pronunciation-rule changes
    # invalidate stale chunks/beat audio (gate hash itself is unaffected).
    cache_key = hashlib.sha1(
        f"{VOICE}|{RATE}|{raw_text}|{expand_spoken(spoken)}".encode("utf-8")
    ).hexdigest()
    if mp3_path.exists() and words_path.exists() and meta_path.exists():
        try:
            if json.loads(meta_path.read_text(encoding="utf-8")).get("key") == cache_key:
                return mp3_path, json.loads(words_path.read_text(encoding="utf-8"))
        except (json.JSONDecodeError, OSError):
            pass
    cursor = 0.0
    words: list[dict] = []
    specs: list[dict] = []
    i = 0
    while i < len(parts):
        kind, val = parts[i]
        if kind == "pause":
            # leading / orphan pause (no speech before it in this beat)
            cursor += int(val) / 1000.0
            i += 1
            continue
        pause_ms = 0
        j = i + 1
        while j < len(parts) and parts[j][0] == "pause":
            pause_ms += int(parts[j][1])
            j += 1
        chunk_mp3, cwords = await synth_chunk(expand_spoken(str(val)))
        dur = probe_duration(chunk_mp3)
        # Trim edge-tts lead/tail padding around the phrase's own words so
        # silences at [[pause:]] boundaries stay exactly as marked.
        if cwords:
            first = float(cwords[0]["offset"])
            last = float(cwords[-1]["offset"]) + float(cwords[-1]["duration"])
            t0 = max(0.0, first - 0.06)
            t1 = min(dur, last + 0.16)
            if t1 <= t0 + 0.05:
                t0, t1 = 0.0, dur
        else:
            t0, t1 = 0.0, dur
        pause_s = pause_ms / 1000.0
        for w in cwords:
            words.append(
                {
                    "text": w["text"],
                    "offset": round(cursor + max(0.0, float(w["offset"]) - t0), 4),
                    "duration": round(float(w["duration"]), 4),
                }
            )
        specs.append({"path": chunk_mp3, "start": t0, "end": t1, "pause": pause_s})
        cursor += (t1 - t0) + pause_s
        i = j

    if not specs:
        raise SystemExit(f"{seg_id}: narration has no speech text")
    words = merge_expanded_words(spoken, words)
    compose_beat_mp3(mp3_path, specs)
    words_path.write_text(json.dumps(words, indent=2), encoding="utf-8")
    meta_path.write_text(json.dumps({"key": cache_key}, indent=2), encoding="utf-8")
    expected = len(spoken.split())
    if len(words) != expected:
        print(f"WARNING {seg_id}: edge-tts returned {len(words)} words, expected {expected}")
    return mp3_path, words


def mix_to_timeline(results, total_duration: float, out_wav: Path):
    inputs = []
    filter_parts = []
    mix_labels = []
    for i, (seg_id, start_sec, mp3_path) in enumerate(results):
        inputs.extend(["-i", str(mp3_path)])
        delay_ms = int(round(start_sec * 1000))
        label = f"a{i}"
        filter_parts.append(f"[{i}:a]adelay={delay_ms}|{delay_ms}[{label}]")
        mix_labels.append(f"[{label}]")

    n = len(results)
    filter_complex = (
        ";".join(filter_parts)
        + f";{''.join(mix_labels)}amix=inputs={n}:normalize=0,"
        + f"apad=whole_dur={total_duration}[out]"
    )
    cmd = [
        "ffmpeg",
        "-y",
        "-hide_banner",
        "-loglevel",
        "error",
        *inputs,
        "-filter_complex",
        filter_complex,
        "-map",
        "[out]",
        "-ar",
        "48000",
        "-ac",
        "2",
        "-t",
        str(total_duration),
        str(out_wav),
    ]
    subprocess.run(cmd, check=True)


async def main(slug: str):
    gate = configure(slug)
    segments = load_segments()
    if (
        narration_hash_from_segments([(sid, spoken_text(raw)) for sid, raw, _ in segments])
        != gate["narrationSha256"]
    ):
        raise GateError(
            "script-editable.md narration does not match the approved gate hash. "
            f"Run `python scripts/gate.py reopen {slug}`, present the updated Review Gate and wait for fresh approval."
        )
    results = []
    raw = []
    for seg_id, raw_text, tail_frames in segments:
        spoken, _ = parse_narration(raw_text)
        mp3_path, words = await synth_segment(seg_id, raw_text)
        dur = probe_duration(mp3_path)
        raw.append((seg_id, spoken, tail_frames, mp3_path, words, dur))

    # Frame-accurate beat timeline: narration frames + tail silence.
    cursor = 0
    beats = []
    all_words = []
    for seg_id, text, tail_frames, mp3_path, words, dur in raw:
        narr_frames = int(-(-dur * FPS // 1))  # ceil to whole frames
        duration_frames = narr_frames + tail_frames
        start_sec = cursor / FPS
        beats.append(
            {
                "id": seg_id,
                "text": text,
                "startFrame": cursor,
                "durationInFrames": duration_frames,
                "startSec": round(start_sec, 4),
                "narrationSec": round(dur, 4),
            }
        )
        results.append((seg_id, start_sec, mp3_path))
        for w in words:
            all_words.append(
                {
                    "segment": seg_id,
                    "text": w["text"],
                    "start": round(start_sec + w["offset"], 3),
                    "end": round(start_sec + w["offset"] + w["duration"], 3),
                }
            )
        cursor += duration_frames

    total_frames = cursor
    total_duration = total_frames / FPS

    timeline = {
        "fps": FPS,
        "voice": VOICE,
        "rate": RATE,
        "totalFrames": total_frames,
        "totalDurationSec": round(total_duration, 3),
        "beats": beats,
    }
    (OUT_DIR / "words_raw.json").write_text(json.dumps(all_words, indent=2), encoding="utf-8")

    # Single combined timeline (beats + words) for both voiceover/ and Remotion.
    remotion_timeline = {**timeline, "words": all_words}
    combined_json = json.dumps(remotion_timeline, indent=2)
    (OUT_DIR / "timeline.json").write_text(combined_json, encoding="utf-8")
    TIMELINE_DST.parent.mkdir(parents=True, exist_ok=True)
    TIMELINE_DST.write_text(combined_json, encoding="utf-8")

    mix_to_timeline(results, total_duration, OUT_DIR / "full_vo.wav")

    print(f"[{slug}] Total: {total_duration:.2f}s ({total_frames} frames @ {FPS}fps)")
    for b in beats:
        print(
            f"  {b['id']:8s} f{b['startFrame']:5d} +{b['durationInFrames']:4d} "
            f"({b['startSec']:.2f}s, narr {b['narrationSec']:.2f}s)"
        )
    print(f"Done: {OUT_DIR / 'full_vo.wav'} + words_raw.json + {TIMELINE_DST}")


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1].startswith("-"):
        raise SystemExit("Usage: python scripts/make_vo.py <slug>")
    try:
        asyncio.run(main(sys.argv[1]))
    except GateError as exc:
        print(f"[REVIEW GATE BLOCKED] {exc}", file=sys.stderr)
        raise SystemExit(2)
