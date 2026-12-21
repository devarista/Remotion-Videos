# Did Anthropic Just Replace Rust With Rattle?

Delay 1 archetype: midnight-scenario

## 1 · Hook
Everyone says Rattle killed Rust. Anthropic's own README says don't ship it.

## 2 · Delay 1
It's 3 a.m. Your API is burning CPU. Your feed says Rust is dead, so you start planning a rewrite.

## 3 · Delay 2
Rattle's repo has over 25,000 stars. The README opens: research preview, not maintained, not accepting contributions.

## 4 · Rehook
Anthropic's production Messages API runs on Rust, not Rattle. That rewrite cut CPU per request by about 70%.

## 5 · Answer
Rattle borrows Rust's syntax and standard library. It still needs Rust's toolchain to build. Picture a concept car on Rust's blueprint: one track, x86-64 Linux. Rust is the road car. Rattle is the concept car.

## 6 · Payoff
So Rattle doesn't replace Rust. It's an unmaintained research preview, not security audited.

## 7 · Closing
What do you think? Rust killer, or lab demo?

---

- **Archetype roll:** midnight-scenario — The 3 A.M. Scenario, roll 2/11 (`roll 1568541811`, `sha256[:8] = 0x5d7e0c73 → 1568541811 mod 11 = 1`, 0-indexed), seed `anthropic-rattle-replace-rust-2026-12-21`, skipped none (recent: `wrong-fix-shift`, `consensus-gap`).
- **Word count:** 123 spoken words (Hook 12 · Delay 1 20 · Delay 2 16 · Rehook 18 · Answer 35 · Payoff 13 · Closing 9).
- **Estimated duration:** ≈46.4 s at 2.8 words/s + 10 × 250 ms marked pauses (2.50 s).
- **Actual duration:** 49.20 s / 1,476 frames @ 30 fps (`src/timeline.json`). Inside the 40–50 s window and under the 50.0 s hard cap; includes 10 × 250 ms pause markers (2.50 s).
- **Beat timing:** Hook 0.00–4.33 s (130 f) · Delay 1 4.33–11.03 s (201 f) · Delay 2 11.03–18.90 s (236 f) · Rehook 18.90–26.23 s (220 f) · Answer 26.23–40.43 s (426 f) · Payoff 40.43–45.83 s (162 f) · Closing 45.83–49.20 s (101 f).
- **VO tokenization note:** edge-tts returned `3 a.m.` as one word boundary in Delay 1 (19 timeline boundaries vs 20 whitespace tokens: `It's` `3` `a.m.` `Your`…). `CAPTION_OVERRIDES` delay1 `{1: "3 a.m.", 2: null}` shows one selection-box word, and `src/cues.ts` remaps all Delay 1 scene/caption token indices onto the timeline; `audio/cues.json` keeps raw timeline indices.
- **Humanizer:** applied to Delay 1 → Closing; Hook left verbatim; technical terms preserved (`README`, `Messages API`, `Rust toolchain`, `research preview`, `x86-64 Linux`, `security audited`).
- **Pause rule:** `[[pause: 250ms]]` after every non-final sentence period inside a beat; none at beat end, after `?`, after a colon, or after a decimal. `a.m.` closes its sentence, so its marker is required.

## Pause / marker table (30 fps)

| Marker | Beat | Position | Duration | Frames @ 30 fps |
|---|---|---|---|---|
| `[[pause: 250ms]]` | Hook | after "…killed Rust." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Delay 1 | after "It's 3 a.m." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Delay 1 | after "…burning CPU." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Delay 2 | after "…25,000 stars." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Rehook | after "…not Rattle." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Answer | after "…standard library." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Answer | after "…to build." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Answer | after "…x86-64 Linux." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Answer | after "…road car." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Payoff | after "…replace Rust." | 250 ms | ≈ 8 f (7.5 f) |

Total marked pause silence: 2,500 ms (75 frames @ 30 fps). Other markers (`Delay 1 archetype:`, on-screen notes) are production notes only and are never spoken.

## Verified facts & sources

- Rattle published on GitHub Dec 17, 2026 (`anthropics/rattle`), Apache-2.0, single "Initial release" commit: "Research preview. Not maintained and not accepting contributions." Not security audited; "Please do not use either for production use cases." — https://github.com/anthropics/rattle
- Rattle is a Rust-like dependently-typed language; syntax, type system, MIR and standard library follow Rust's; borrow checker follows Polonius; README says "We owe the most to Rust." Contracts (`requires` / `ensures`) are written in AnTT. Supports only x86-64 Linux (no glibc), no package registry, assumes Bazel monorepo; bootstrapping depends on unverified AnTT which uses the Rust toolchain. — https://github.com/anthropics/rattle
- Repo page showed 25.6k stars and 2.0k forks at fetch time (Dec 21, 2026); TNW reported >24,000 stars by Dec 20. X post "RUST IS DEAD" had about 5,100 likes within two days. — https://github.com/anthropics/rattle ; https://thenextweb.com/news/anthropic-rattle-programming-language-formal-verification ; https://paddo.dev/blog/rattle-the-proof-held
- Anthropic's Messages API migration post (Nov 25, 2026): migrated from Python to Rust; about 70% less CPU per request; median time to first token cut about 20%; public traffic on Rust by September 2026 per figure caption. — https://www.anthropic.com/research/migrating-api-to-rust
- README's "10x faster debug builds" and "<100ms incremental" are aims; verified zlib ~1.5× libdeflate is preliminary; proofs end at a model of x86/Linux tested but not proved; frontend compilation is trusted and known holes exist. — https://github.com/anthropics/rattle
