# Anthropic Built a Math Proof That Boots Linux & Doom

Delay 1 archetype: wrong-fix-shift

## 1 · Hook
Anthropic built a CPU out of pure math. It boots Linux and runs Doom.

## 2 · Delay 1
Everyone wants proven code. Proof doesn't remove trust. It moves it onto the chip.

## 3 · Delay 2
Anthropic built that x86 model in Lean and AnTT. It boots Linux 7.0 in 9 minutes. Doom draws 70 frames in 15 minutes.

## 4 · Rehook
It runs real Linux and Doom. But the match to real chips is tested, not proved.

## 5 · Answer
Linux and Doom fly a flight simulator. The proof checks every move against its rules. It can't prove the real plane matches. Proofs check moves; tests check the match.

## 6 · Payoff
Linux and Doom ran on math. But it's a research preview, tested on server chips, not for production.

## 7 · Closing
What do you think? Real breakthrough, or trust moved around?

---

- **Archetype roll:** wrong-fix-shift — The Wrong Fix, roll 4/11 (`roll 2919181763`, `sha256[:8] = 0xadff2dc3 → 2919181763 mod 11 = 3`, 0-indexed), seed `rattle-x86-model-linux-doom-2026-12-21`, skipped none (recent: `midnight-scenario`, `consensus-gap`).
- **Word count:** 124 spoken words (Hook 14 · Delay 1 14 · Delay 2 23 · Rehook 16 · Answer 29 · Payoff 18 · Closing 10).
- **Estimated duration:** ≈46.8 s at 2.8 words/s + 10 × 250 ms marked pauses (2.50 s).
- **Actual duration:** 42.53 s / 1,276 frames @ 30 fps (`src/timeline.json`). Inside the 40–50 s window and under the 50.0 s hard cap; includes 10 × 250 ms pause markers (2.50 s).
- **Beat timing:** Hook 0.00–4.57 s (137 f) · Delay 1 4.57–9.63 s (152 f) · Delay 2 9.63–18.70 s (272 f) · Rehook 18.70–23.37 s (140 f) · Answer 23.37–33.10 s (292 f) · Payoff 33.10–38.87 s (173 f) · Closing 38.87–42.53 s (110 f).
- **VO tokenization note:** edge-tts returned all 124 words with clean 1:1 boundaries against whitespace tokens (no merged tokens; `CAPTION_OVERRIDES` is empty).
- **Humanizer:** applied to Delay 1 → Closing; Hook left verbatim; technical terms preserved (`x86`, `Lean`, `AnTT`, `Linux 7.0`, `Doom`, `research preview`, `tested, not proved`).
- **Pause rule:** `[[pause: 250ms]]` after every non-final sentence period inside a beat; none at beat end, after `?`, after a semicolon, or after a decimal (`7.0`).

## Pause / marker table (30 fps)

| Marker | Beat | Position | Duration | Frames @ 30 fps |
|---|---|---|---|---|
| `[[pause: 250ms]]` | Hook | after "…pure math." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Delay 1 | after "…proven code." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Delay 1 | after "…remove trust." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Delay 2 | after "…and AnTT." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Delay 2 | after "…in 9 minutes." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Rehook | after "…and Doom." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Answer | after "…flight simulator." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Answer | after "…against its rules." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Answer | after "…real plane matches." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Payoff | after "…ran on math." | 250 ms | ≈ 8 f (7.5 f) |

Total marked pause silence: 2,500 ms (75 frames @ 30 fps). Other markers (`Delay 1 archetype:`, on-screen notes) are production notes only and are never spoken.

## Verified facts & sources

- `x86-model/` is a formal model of x86 processors and Linux processes, written twice in Lean (source of truth) and AnTT; it covers decode/encode, instruction semantics, x86-TSO memory order, paging, interrupts and virtual machines. — https://github.com/anthropics/rattle ; https://github.com/anthropics/rattle/tree/main/x86-model ; https://github.com/anthropics/rattle/blob/main/x86-model/x86/README.md
- Demo table (estimated on an Intel Sapphire Rapids server): Linux 7.0 boots from reset on four processors to a shell — 52 million steps, 9 minutes; Doom draws 70 frames — 250 million steps, 15 minutes. Doom README: Ubuntu's Chocolate Doom, first two seconds of a recorded Freedoom game, 70 frames at 320×200, ~15 min (two to start, then 11 s/frame). — https://github.com/anthropics/rattle/blob/main/x86-model/x86-examples/README.md ; https://github.com/anthropics/rattle/blob/main/x86-model/x86-examples/linux/README.md ; https://github.com/anthropics/rattle/blob/main/x86-model/x86-examples/doom/README.md
- Scope: the Linux 7.0 boot uses a small `kernel.config` (no ACPI, PCI or mitigations) to a BusyBox shell on a simplified board; firmware loader, clocks and devices are outside the model. Doom runs as a process under `x86-user` (host answers file, socket and time calls). — https://github.com/anthropics/rattle/blob/main/x86-model/x86-run/docs/BOOT.md ; https://github.com/anthropics/rattle/blob/main/x86-model/x86-examples/README.md
- Repo README: "Research preview. Not maintained and not accepting contributions."; "not security audited"; "Please do not use either for production use cases."; "Our proofs end at a model of x86 and Linux, whose match with the real ones is tested, not proved." Tests on chips ran on server parts only; model is one-sided and silent on side channels; "not enough for stock Linux". — https://github.com/anthropics/rattle ; https://github.com/anthropics/rattle/blob/main/x86-model/x86/docs/CLAIM.md ; https://github.com/anthropics/rattle/blob/main/x86-model/x86-user/docs/CLAIM.md
- Single "Initial release" commit `3237c1496bb7566637d2bacf51c67d8c984d4e56`, 2026-12-17T18:59:25Z; Apache-2.0. — https://api.github.com/repos/anthropics/rattle/commits?per_page=1
