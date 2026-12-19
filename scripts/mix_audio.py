"""Stem mixer + two-pass loudness master for one video in Remotion-Videos.

Usage (from the Remotion-Videos root):
  python scripts/mix_audio.py <slug>

Requires an approved Review Gate for <slug> whose timeline narration matches.
All outputs are scoped to that video:

Inputs:
  videos/<slug>/voiceover/full_vo.wav                narration stem (untouched)
  videos/<slug>/audio/cues.json                      declarative cue schedule (beat + word + offsetMs)
  videos/<slug>/src/timeline.json                    single source of truth for word timings
  videos/<slug>/video.json                           optional mix.keyLines QA windows
  audio/sfx/pack/master/*.wav                        shared sfx-skill signature cues (48 kHz/24-bit)
  audio/sfx/remotion/{whoosh,whip}.wav               shared @remotion/sfx CC0 transitions

Outputs:
  videos/<slug>/voiceover/stems/{vo,signature,transitions,pad}.wav  (48 kHz / 24-bit, sum = premix)
  videos/<slug>/voiceover/mix_final.wav
  public/videos/<slug>/audio/mix_final.wav           (48 kHz / 24-bit master used by Remotion)
  videos/<slug>/audio/qa-report.json                 loudness / key-line / fold-down checks
"""
from __future__ import annotations

import json
import math
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np

from gate import GateError, require_approved, resolve_video_dir

SR = 48000
ROOT = Path(__file__).resolve().parent.parent
PACK_DIR = ROOT / "audio" / "sfx" / "pack" / "master"
REMOTION_DIR = ROOT / "audio" / "sfx" / "remotion"
MEASURE_SCRIPT = ROOT / "scripts" / "measure_loudness.py"

# Per-video paths, populated by configure(slug).
SLUG = ""
VIDEO_DIR = ROOT
VO_PATH = ROOT / "full_vo.wav"
CUES_PATH = ROOT / "cues.json"
TIMELINE_PATH = ROOT / "timeline.json"
STEMS_DIR = ROOT / "stems"
OUT_FINAL = ROOT / "mix_final.wav"
OUT_PUBLIC = ROOT / "mix_final.wav"
QA_REPORT = ROOT / "qa-report.json"
KEY_LINES: list[dict] = []

TARGET_LUFS = -14.0
TARGET_TP = -1.2  # 0.2 dB safety margin so measured true peak stays <= -1.0 dBTP
TARGET_LRA = 11.0

# Mix contract (relative to the narration stem, which sits at about -20.4 LUFS):
#   VO first, signature accents second, transitions third, pad lowest.
# SFX_BUS_DUCK / PAD_DUCK are the sidechain depths applied while VO is active.
SFX_BUS_DUCK = 0.30  # ~ -3.1 dB on the signature + transitions buses
PAD_DUCK = 0.75  # ~ -12 dB on the pad while speech is present
PAD_LEVEL_DB = -11.5  # static pad level (on top of duck) -> ~20 dB under speech
VO_ENV_WINDOW_S = 0.040
VO_ACTIVE_DB = -36.0
DUCK_ATTACK_S = 0.006
DUCK_RELEASE_S = 0.180


def configure(slug: str) -> None:
    """Enforce the gate and bind every per-video path for <slug>."""
    global SLUG, VIDEO_DIR, VO_PATH, CUES_PATH, TIMELINE_PATH, STEMS_DIR
    global OUT_FINAL, OUT_PUBLIC, QA_REPORT, KEY_LINES
    require_approved(slug, check_timeline=True)
    SLUG = slug
    VIDEO_DIR = resolve_video_dir(slug)
    VO_PATH = VIDEO_DIR / "voiceover" / "full_vo.wav"
    CUES_PATH = VIDEO_DIR / "audio" / "cues.json"
    TIMELINE_PATH = VIDEO_DIR / "src" / "timeline.json"
    STEMS_DIR = VIDEO_DIR / "voiceover" / "stems"
    OUT_FINAL = VIDEO_DIR / "voiceover" / "mix_final.wav"
    OUT_PUBLIC = ROOT / "public" / "videos" / slug / "audio" / "mix_final.wav"
    QA_REPORT = VIDEO_DIR / "audio" / "qa-report.json"
    if not VO_PATH.exists():
        raise GateError(f"VO stem missing: {VO_PATH}. Run `python scripts/make_vo.py {slug}` after approval.")
    if not CUES_PATH.exists():
        raise GateError(f"Cue schedule missing: {CUES_PATH}")
    config_path = VIDEO_DIR / "video.json"
    key_lines: list = []
    if config_path.exists():
        config = json.loads(config_path.read_text(encoding="utf-8"))
        key_lines = config.get("mix", {}).get("keyLines", []) or []
    if not isinstance(key_lines, list):
        raise GateError("video.json mix.keyLines must be a list.")
    for item in key_lines:
        if not isinstance(item, dict) or not {"name", "start", "end"} <= set(item):
            raise GateError("Each mix.keyLines entry needs name, start and end (seconds).")
    KEY_LINES = key_lines


def run(cmd: list[str], **kw) -> subprocess.CompletedProcess:
    return subprocess.run(cmd, check=True, **kw)


def decode_stereo(path: Path) -> np.ndarray:
    """Decode any WAV to float32 stereo at 48 kHz -> shape (n, 2)."""
    proc = run(
        [
            "ffmpeg", "-v", "error", "-i", str(path),
            "-f", "f32le", "-ac", "2", "-ar", str(SR), "-",
        ],
        stdout=subprocess.PIPE,
    )
    data = np.frombuffer(proc.stdout, dtype="<f4").astype(np.float64)
    return data.reshape(-1, 2)


def db(x: float) -> float:
    return 20.0 * math.log10(max(x, 1e-12))


def gain(x: float) -> float:
    return 10.0 ** (x / 20.0)


def write_wav(path: Path, data: np.ndarray, codec: str = "pcm_s24le") -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    clipped = np.clip(data, -1.0, 1.0).astype("<f4")
    run(
        [
            "ffmpeg", "-v", "error", "-y",
            "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
            "-c:a", codec, str(path),
        ],
        input=clipped.tobytes(),
    )


def add_at(buf: np.ndarray, sound: np.ndarray, start: int, gain_db: float, pan: float) -> None:
    if start >= buf.shape[0]:
        return
    end = min(buf.shape[0], start + sound.shape[0])
    n = end - start
    if n <= 0:
        from_start = -start if start < 0 else 0
        take_sound = sound[from_start:from_start + n]
        take_buf_start = 0
    else:
        from_start = -start if start < 0 else 0
        n = min(end - start, sound.shape[0] - from_start)
        take_sound = sound[from_start:from_start + n]
        take_buf_start = start + from_start
    theta = (pan + 1.0) * math.pi / 4.0
    g = gain(gain_db)
    buf[take_buf_start:take_buf_start + n, 0] += take_sound[:, 0] * g * math.cos(theta)
    buf[take_buf_start:take_buf_start + n, 1] += take_sound[:, 1] * g * math.sin(theta) * math.sqrt(2.0)


def word_time_map(timeline: dict) -> dict[str, dict]:
    beats = {b["id"]: b for b in timeline["beats"]}
    words: dict[str, list[dict]] = {}
    for w in timeline["words"]:
        words.setdefault(w["segment"], []).append(w)
    out = {}
    for bid, b in beats.items():
        ws = words.get(bid, [])
        out[bid] = {
            "startSec": b["startSec"],
            "endSec": b["startSec"] + b["durationInFrames"] / timeline["fps"],
            "words": [w["start"] for w in ws],
            "texts": [w["text"] for w in ws],
        }
    return out


def resolve_cue_time(cue: dict, maps: dict[str, dict]) -> float:
    m = maps[cue["beat"]]
    off = cue.get("offsetMs", 0) / 1000.0
    if cue["word"] is None:
        return m["startSec"] + off
    idx = cue["word"]
    if idx < 0 or idx >= len(m["words"]):
        raise ValueError(f"word index out of range: {cue}")
    return m["words"][idx] + off


def build_pad(n: int, start_s: float, end_s: float) -> np.ndarray:
    """Subtle warm bed under the explainer body (delay1 -> closing)."""
    t = np.arange(n) / SR
    dur = end_s - start_s
    env = np.zeros(n)
    inside = (t >= start_s) & (t <= end_s)
    x = (t[inside] - start_s) / dur
    # slow fade in / out + gentle drift
    env[inside] = np.minimum(1.0, np.minimum(x / 0.08, (1.0 - x) / 0.10)) ** 1.2
    env[inside] *= 1.0 + 0.12 * np.sin(2 * math.pi * 0.07 * t[inside])
    notes = [110.0, 164.81, 220.0, 329.63]  # A2 E3 A3 E4 — open, calm
    lfo = [0.11, 0.17, 0.13, 0.09]
    out = np.zeros((n, 2))
    for i, (f, rate) in enumerate(zip(notes, lfo)):
        w = 2 * math.pi * f * t
        wob = 0.6 + 0.4 * np.sin(2 * math.pi * rate * t + i * 1.7)
        det = 0.0025 * f
        left = np.sin(w - 2 * math.pi * det * t) + 0.35 * np.sin(2 * w)
        right = np.sin(w + 2 * math.pi * det * t) + 0.35 * np.sin(2 * w)
        out[:, 0] += left * wob
        out[:, 1] += right * wob
    out *= env[:, None]
    out /= np.max(np.abs(out)) + 1e-12
    out *= gain(-24.0)  # pre-duck peak ~ -24 dBFS; refined by PAD_LEVEL_DB below
    return out * gain(PAD_LEVEL_DB)


def vo_presence(vo_mono: np.ndarray) -> np.ndarray:
    """0..1 speech-presence envelope with fast attack and ~180 ms release."""
    win = max(1, int(VO_ENV_WINDOW_S * SR))
    # trailing RMS via cumulative sums
    power = vo_mono ** 2
    csum = np.concatenate([[0.0], np.cumsum(power)])
    idx = np.arange(len(vo_mono))
    lo = np.maximum(0, idx - win + 1)
    rms = np.sqrt(np.maximum(0.0, (csum[idx + 1] - csum[lo]) / (idx - lo + 1)))
    rms_db = 20 * np.log10(np.maximum(rms, 1e-9))
    target = np.clip((rms_db - (VO_ACTIVE_DB - 6.0)) / 6.0, 0.0, 1.0)
    # look-ahead 12 ms so the duck is engaged just before speech onset
    lead = int(0.012 * SR)
    if lead > 0 and lead < len(target):
        target = np.concatenate([target[lead:], np.full(lead, target[-1])])
    a_att = math.exp(-1.0 / (DUCK_ATTACK_S * SR))
    a_rel = math.exp(-1.0 / (DUCK_RELEASE_S * SR))
    out = np.empty_like(target)
    level = 0.0
    for i in range(len(target)):
        tgt = target[i]
        coeff = a_att if tgt > level else a_rel
        level = coeff * level + (1.0 - coeff) * tgt
        out[i] = level
    return out


def short_term_db(x: np.ndarray, start_s: float, end_s: float, hop_ms: float = 100.0) -> list[float]:
    """RMS dBFS in 100 ms hops over a window (both channels average)."""
    mono = x.mean(axis=1)
    a = max(0, int(start_s * SR))
    b = min(len(mono), int(end_s * SR))
    hop = int(hop_ms / 1000 * SR)
    vals = []
    for s in range(a, max(a + 1, b - hop + 1), hop):
        seg = mono[s:s + hop]
        if len(seg) < 16:
            continue
        vals.append(float(20 * np.log10(max(np.sqrt(np.mean(seg ** 2)), 1e-9))))
    return vals


def measure_master(path: Path) -> dict:
    """Run the audio-mixing-mastering skill's measure_loudness.py (if present) + ffmpeg."""
    result: dict = {}
    if MEASURE_SCRIPT.exists():
        proc = subprocess.run(
            [sys.executable, str(MEASURE_SCRIPT), str(path), "--pretty"],
            capture_output=True, text=True,
        )
        try:
            result["measure_loudness"] = json.loads(proc.stdout)
        except Exception:
            result["measure_loudness"] = {"stdout": proc.stdout, "stderr": proc.stderr}
        result["measure_exit_code"] = proc.returncode
    proc = subprocess.run(
        ["ffmpeg", "-hide_banner", "-nostats", "-i", str(path),
         "-filter_complex", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True, text=True,
    )
    summary = proc.stderr[proc.stderr.rfind("Summary:"):]
    for label, key in [("I:", "integrated_lufs"), ("LRA:", "lra_lu"), ("Peak:", "true_peak_dbfs")]:
        m = re.search(rf"{label}\s+(-?[0-9.]+)", summary)
        if m:
            result[key] = float(m.group(1))
    return result


def main(slug: str) -> None:
    configure(slug)
    timeline = json.loads(TIMELINE_PATH.read_text(encoding="utf-8"))
    maps = word_time_map(timeline)
    cues_doc = json.loads(CUES_PATH.read_text(encoding="utf-8"))
    cues = cues_doc["cues"]
    total_sec = timeline["totalDurationSec"]
    n = int(round(total_sec * SR))

    # ---- load stems ----
    vo = decode_stereo(VO_PATH)
    if len(vo) < n:
        vo = np.vstack([vo, np.zeros((n - len(vo), 2))])
    vo = vo[:n]

    cache: dict[str, np.ndarray] = {}

    def load_sound(name: str, stem: str) -> np.ndarray:
        key = f"{stem}:{name}"
        if key not in cache:
            folder = PACK_DIR if stem == "signature" else REMOTION_DIR
            path = folder / f"{name}.wav"
            if not path.exists():
                raise FileNotFoundError(f"Missing SFX stem: {path}")
            cache[key] = decode_stereo(path)
        return cache[key]

    sig_raw = np.zeros((n, 2))
    trn_raw = np.zeros((n, 2))
    events = []
    for cue in cues:
        t = resolve_cue_time(cue, maps)
        sound = load_sound(cue["sound"], cue["stem"])
        start = int(round(t * SR))
        target = sig_raw if cue["stem"] == "signature" else trn_raw
        add_at(target, sound, start, float(cue.get("gainDb", 0.0)), float(cue.get("pan", 0.0)))
        events.append({
            "beat": cue["beat"], "word": cue.get("word"), "timeSec": round(t, 4),
            "sound": cue["sound"], "stem": cue["stem"], "gainDb": cue.get("gainDb", 0.0),
            "pan": cue.get("pan", 0.0), "note": cue.get("note", ""),
        })

    # ---- pad bed ----
    # pad body runs from the first explainer beat (delay1) to the closing cut
    pad_raw = build_pad(n, maps["delay1"]["startSec"], maps["closing"]["startSec"])

    # ---- VO-keyed ducking ----
    presence = vo_presence(vo.mean(axis=1))
    sfx_duck = 1.0 - SFX_BUS_DUCK * presence
    pad_duck = 1.0 - PAD_DUCK * presence
    sig = sig_raw * sfx_duck[:, None]
    trn = trn_raw * sfx_duck[:, None]
    pad = pad_raw * pad_duck[:, None]

    premix = vo + sig + trn + pad

    # ---- write stems + premix ----
    STEMS_DIR.mkdir(parents=True, exist_ok=True)
    write_wav(STEMS_DIR / "vo.wav", vo)
    write_wav(STEMS_DIR / "signature.wav", sig)
    write_wav(STEMS_DIR / "transitions.wav", trn)
    write_wav(STEMS_DIR / "pad.wav", pad)

    stem_sum_err = float(np.max(np.abs((vo + sig + trn + pad) - premix)))

    with tempfile.TemporaryDirectory(prefix="mix_audio_") as td:
        premix_path = Path(td) / "premix.wav"
        write_wav(premix_path, premix, codec="pcm_f32le")

        # ---- two-pass loudnorm master (linear gain when possible) ----
        target = f"loudnorm=I={TARGET_LUFS}:TP={TARGET_TP}:LRA={TARGET_LRA}"
        pass1 = subprocess.run(
            ["ffmpeg", "-hide_banner", "-nostats", "-i", str(premix_path),
             "-af", target + ":print_format=json", "-f", "null", "-"],
            capture_output=True, text=True, check=True,
        )
        m = re.search(r"\{\s*\"input_i\".*?\}", pass1.stderr, re.S)
        if not m:
            raise RuntimeError("Could not parse loudnorm pass 1 output:\n" + pass1.stderr[-2000:])
        st = json.loads(m.group(0))
        measured = {
            "I": float(st["input_i"]),
            "TP": float(st["input_tp"]),
            "LRA": float(st["input_lra"]),
            "thresh": float(st["input_thresh"]),
            "offset": float(st["target_offset"]),
        }
        pass2_af = (
            f"{target}:measured_I={measured['I']}:measured_TP={measured['TP']}:"
            f"measured_LRA={measured['LRA']}:measured_thresh={measured['thresh']}:"
            f"offset={measured['offset']}:linear=true:print_format=summary"
        )
        OUT_FINAL.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-i", str(premix_path), "-af", pass2_af,
             "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s24le", str(OUT_FINAL)],
            check=True, capture_output=True, text=True,
        )
    OUT_PUBLIC.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(OUT_FINAL, OUT_PUBLIC)

    # ---- QA ----
    master = decode_stereo(OUT_FINAL)
    # Key-line protection: compare full premix vs VO-only loudness per 100 ms hop
    # over the spoken hops only (RMS > -40 dBFS in VO), plus overall window RMS.
    def window_rms_db(x: np.ndarray, start_s: float, end_s: float) -> float:
        seg = x[max(0, int(start_s * SR)):min(len(x), int(end_s * SR))]
        return float(20 * np.log10(max(np.sqrt(np.mean(seg ** 2)), 1e-9)))

    key_checks = []
    for kl in KEY_LINES:
        vo_hops = np.array(short_term_db(vo, kl["start"], kl["end"]))
        mix_hops = np.array(short_term_db(premix, kl["start"], kl["end"]))
        bus_hops = np.array(short_term_db(sig + trn, kl["start"], kl["end"]))
        active = vo_hops > -34.0  # genuinely spoken 100 ms hops (ignore room tone/pauses)
        if active.any():
            deltas = mix_hops[active] - vo_hops[active]  # full − VO, LU per hop
        else:
            deltas = np.array([0.0])
        key_checks.append({
            "name": kl["name"],
            "start": kl["start"], "end": kl["end"],
            "spokenHops": int(active.sum()), "totalHops": int(len(vo_hops)),
            "voRmsDb": round(window_rms_db(vo, kl["start"], kl["end"]), 2),
            "premixRmsDb": round(window_rms_db(premix, kl["start"], kl["end"]), 2),
            "sfxBusRmsDb": round(window_rms_db(sig + trn, kl["start"], kl["end"]), 2),
            "maxFullMinusVoLu": round(float(deltas.max()), 2),
            "meanFullMinusVoLu": round(float(deltas.mean()), 2),
        })

    mid = 0.5 * (premix[:, 0] + premix[:, 1])
    side = 0.5 * (premix[:, 0] - premix[:, 1])
    corr = float(np.corrcoef(premix[:, 0], premix[:, 1])[0, 1])
    qa = {
        "target": {"integratedLufs": TARGET_LUFS, "truePeakDbtp": TARGET_TP},
        "durationSec": round(len(master) / SR, 4),
        "expectedDurationSec": total_sec,
        "sampleRate": SR,
        "master": measure_master(OUT_PUBLIC),
        "loudnormPass1": measured,
        "stems": {
            "vo": {"integratedLufs": None, "peakDbfs": round(db(np.max(np.abs(vo))), 2)},
            "signature": {"peakDbfs": round(db(np.max(np.abs(sig))), 2),
                          "rmsDbfs": round(db(np.sqrt(np.mean(sig ** 2))), 2)},
            "transitions": {"peakDbfs": round(db(np.max(np.abs(trn))), 2)},
            "pad": {"peakDbfs": round(db(np.max(np.abs(pad))), 2),
                    "rmsDbfs": round(db(np.sqrt(np.mean(pad ** 2))), 2)},
            "premixPeakDbfs": round(db(np.max(np.abs(premix))), 2),
            "masterPeakDbfs": round(db(np.max(np.abs(master))), 2),
            "stemSumMaxError": stem_sum_err,
        },
        "foldDown": {
            "midRmsDbfs": round(db(np.sqrt(np.mean(mid ** 2))), 2),
            "sideRmsDbfs": round(db(np.sqrt(np.mean(side ** 2))), 2),
            "channelCorrelation": round(corr, 3),
        },
        "keyLines": key_checks,
        "events": events,
    }
    QA_REPORT.write_text(json.dumps(qa, indent=2), encoding="utf-8")

    print(f"Wrote {OUT_FINAL} + {OUT_PUBLIC} ({len(master) / SR:.3f}s, {len(events)} SFX cues)")
    print(f"  master: {qa['master'].get('integrated_lufs')} LUFS, "
          f"LRA {qa['master'].get('lra_lu')} LU, TP {qa['master'].get('true_peak_dbfs')} dBFS")
    print(f"  stems: VO peak {qa['stems']['vo']['peakDbfs']} dBFS | "
          f"signature peak {qa['stems']['signature']['peakDbfs']} dBFS | "
          f"transitions peak {qa['stems']['transitions']['peakDbfs']} dBFS | "
          f"pad peak {qa['stems']['pad']['peakDbfs']} dBFS | premix peak {qa['stems']['premixPeakDbfs']} dBFS")
    print(f"  stereo: corr {corr:.3f}, mid {qa['foldDown']['midRmsDbfs']} dBFS, side {qa['foldDown']['sideRmsDbfs']} dBFS")
    for k in key_checks:
        print(f"  key line '{k['name']}' [{k['start']}–{k['end']}s]: full−VO mean {k['meanFullMinusVoLu']} LU, "
              f"max {k['maxFullMinusVoLu']} LU over {k['spokenHops']}/{k['totalHops']} spoken hops; "
              f"SFX bus {k['sfxBusRmsDb']} dB vs VO {k['voRmsDb']} dB")
    if MEASURE_SCRIPT.exists():
        print(f"  measure_loudness.py exit code: {qa['master'].get('measure_exit_code')}")


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1].startswith("-"):
        raise SystemExit("Usage: python scripts/mix_audio.py <slug>")
    try:
        main(sys.argv[1])
    except GateError as exc:
        print(f"[REVIEW GATE BLOCKED] {exc}", file=sys.stderr)
        raise SystemExit(2)
