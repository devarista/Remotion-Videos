# A Dev Broke Anthropic's "Unbreakable" Language in 2 Days

Delay 1 archetype: wrong-fix-shift

## 1 · Hook
Before you trust math proofs, see how Anthropic's new language broke in 2 days. Why?

## 2 · Delay 1
Everyone fixes the code reader. The rulebook stays wrong; the problem moves.

## 3 · Delay 2
A developer found three bugs in Rattle's code reader. A harmless hint before one letter caused an error. The same hint before a number worked.

## 4 · Rehook
Four more bugs appeared the next day. None let bad code pass.

## 5 · Answer
Rattle's code reader is like a referee; its grammar is the rulebook. The proof shows the referee follows the rulebook, not that the rulebook matches what coders meant.

## 6 · Payoff
Anthropic's own documents say the proof doesn't cover everything. One creator says that gap is still unsolved. Someone has to check the rulebook.

## 7 · Closing
What do you think? Who checks the rulebook?

---

- **Archetype roll:** wrong-fix-shift — The Wrong Fix, roll 4/11 (sha256[:8] `0x731fc92a` → 1931462954 mod 11 = 3, 0-indexed), seed `anthropic-rattle-parser-bugs-2026-12-21`, skipped none (recent: `metaphor-seed`, `consensus-gap`).
- **Word count:** 123 spoken words (Hook 15 · Delay 1 12 · Delay 2 25 · Rehook 12 · Answer 28 · Payoff 23 · Closing 8).
- **Actual duration:** 40.07 s / 1,202 frames @ 30 fps (`src/timeline.json`). Inside the 40–50 s window and under the 50.0 s hard cap; includes 8 × 250 ms pause markers (2.0 s). (Pre-VO estimate was ≈47 s; edge-tts read it faster.)
- **Beat timing:** Hook 0.00–4.97 s (149 f) · Delay 1 4.97–9.57 s (138 f) · Delay 2 9.57–17.30 s (232 f) · Rehook 17.30–21.03 s (112 f) · Answer 21.03–29.60 s (257 f) · Payoff 29.60–37.33 s (232 f) · Closing 37.33–40.07 s (82 f).
- **VO tokenization note:** edge-tts returned `2 days` as one word boundary in the Hook (14 boundaries vs 15 whitespace tokens). Captions will use `CAPTION_OVERRIDES` hook `{12: "2 days.", 13: null}` so the active box tracks `2 days.` until `Why?`; Hook cues and SFX use the timeline boundary at `Why` (t=4.20 s) rather than token index 14.
- **Humanizer:** applied to Delay 1 → Closing; Hook left verbatim; beginner-friendly voice wording kept in the approved humanized script (`code reader`, `rulebook`, `referee`, `math proof`), with exact technical terms on screen (`parser`, `grammar`, `character literal`, `front end`, `threat model`).
- **Pause rule:** `[[pause: 250ms]]` after every non-final sentence period inside a beat; none at beat end, after `?`, after a semicolon, or after decimals.

## Pause / marker table (30 fps)

| Marker | Beat | Position | Duration | Frames @ 30 fps |
|---|---|---|---|---|
| `[[pause: 250ms]]` | Hook | after "…2 days." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Delay 1 | after "…code reader." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Delay 2 | after "…code reader." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Delay 2 | after "…caused an error." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Rehook | after "…the next day." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Answer | after "…is the rulebook." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Payoff | after "…cover everything." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Payoff | after "…still unsolved." | 250 ms | ≈ 8 f (7.5 f) |

Total marked pause silence: 2,000 ms (60 frames @ 30 fps). Other markers (`Delay 1 archetype:`, sound-keyword notes, on-screen notes) are production notes only and are never spoken.
