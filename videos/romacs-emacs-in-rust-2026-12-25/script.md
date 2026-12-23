# Romacs: Emacs in Rust, 180x Faster and Finally Multi-threaded

Delay 1 archetype: midnight-scenario

## 1 · Hook
Emacs froze for 11 seconds. The Rust rewrite answered in 10 milliseconds.

## 2 · Delay 1
Picture 3:00 A.M. A sync starts and the editor stops answering your keyboard. In Romacs, fuzzy search across 5,000 files drops from 88 milliseconds to 2.5.

## 3 · Delay 2
So is that the whole trick? Parsing 40,000 lines of C drops from 108 milliseconds to 594 microseconds. That is the 181x number.

## 4 · Rehook
Now the freeze. A 15-megabyte header: 1.84 seconds of freeze in GNU, 12.8 milliseconds in Romacs.

## 5 · Answer
Emacs Lisp stays sequential on the main VM. Search and parsing run in worker VMs, and frames render on a separate GPU thread.

## 6 · Payoff
Freezes nearly vanish. Pure Lisp loops lose: GNU native-comp is about 3 times faster there. Romacs is Linux-only. It dropped TTY, macOS, and 600,000 lines of old Lisp.

## 7 · Closing
What do you think? Faster editor, or only faster where it froze? Send it to someone hitting C-g at 3 A.M.

---

- **Archetype roll:** midnight-scenario — roll 2/11 from seed `romacs-emacs-in-rust-2026-12-25`; skipped: hidden-price-tag (recent: hidden-price-tag, flip-the-risk).
- **Narrative archetype:** dopamine addiction loop (micro-hook → mini-payoff → bigger question → escalating reveal → mechanism → final drop/catch → re-loop), mapped onto the 7 technical slots.
- **Word count:** 149 spoken words (Hook 12 · Delay 1 26 · Delay 2 23 · Rehook 16 · Answer 23 · Payoff 28 · Closing 21).
- **Estimated duration:** ≈53–55 s at +15% pace incl. 5 × 250 ms marked pauses (1.25 s) and beat tails, inside Pipeline v4's 35–60 s cap @ 60 fps.
- **Actual duration:** 57.13 s / 3,428 frames @ 60 fps (`src/timeline.json`, `make_vo.py`). Inside the 35–60 s v4 window. Beat starts: Hook 0.00 s · Delay 1 4.70 s · Delay 2 14.83 s · Rehook 24.52 s · Answer 31.87 s · Payoff 39.22 s · Closing 50.60 s. edge-tts merged 4 narration pairs into single TTS words (145 TTS words); `src/cues.ts` remaps narration indices onto TTS frames. TTS pronunciation: `181x` is spoken “181 times” (caption/gate keep `181x`; expanded words merged back to one timeline token).
- **Humanizer:** applied to Delay 1 → Closing (audited with `ai-writing-signs`); Hook left verbatim; facts/numbers/technical terms kept (594 microseconds, wgpu named on screen only, delay2/rehook numbers as spoken).
- **Pause markers:** 5 × [[pause: 250ms]] (1 each in Hook, Delay 1, Delay 2, Answer, Payoff). Total marked pause silence: 1,250 ms (75 frames @ 60 fps).
- **Story structure:** dopamine addiction loop (user-approved 2026-12-24; supersedes the earlier hybrid/before-to-after drafts).
- **Thumbnail archetype:** reference-card (topic-recolored: dark terminal skin, macro 181× hero — thumbnail_roll family `macro-number`, 2/9).
- **Delay 1 archetype:** midnight-scenario — The 3 A.M. Scenario.
- **Creative direction:** fps 60; dopamine escalation ladder; house paper canvas with ink/violet/rust/green/red semantics and dark ink accents only where the editor metaphor needs them; Inter 700 + JetBrains Mono; no spring UI cards, no single wrapper panel — varied per-beat compositions with Remotion-native count-ups/bar races (visual remake 2026-12-24; Manim removed from pipeline).

## Pause / marker table (60 fps)

| Marker | Beat | Location | Duration | Frames @ 60 fps |
|--------|------|----------|----------|-----------------|
| `[[pause: 250ms]]` | Hook | after "11 seconds." | 250 ms | 15 f |
| `[[pause: 250ms]]` | Delay 1 | after "your keyboard." | 250 ms | 15 f |
| `[[pause: 250ms]]` | Delay 2 | after "594 microseconds." | 250 ms | 15 f |
| `[[pause: 250ms]]` | Answer | after "main VM." | 250 ms | 15 f |
| `[[pause: 250ms]]` | Payoff | after "faster there." | 250 ms | 15 f |

Total marked pause silence: 1,250 ms (75 frames @ 60 fps). Other markers (`Delay 1 archetype:`, production notes) are never spoken.
