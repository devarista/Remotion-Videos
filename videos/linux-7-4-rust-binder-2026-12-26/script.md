# Linux 7.4 Deleted C Binder for Rust

Delay 1 archetype: unfair-fight-reframe
Story structure: versus-showdown

## 1 · Hook
Linux just deleted thousands of lines of C because of Rust. Why?

## 2 · Delay 1
Because they were never doing the same job. C was built to move messages fast. Rust was built to move them safely.

## 3 · Delay 2
Binder does that work underneath every Android app. Apps use it to talk to each other. The C version had been there since 2009.

## 4 · Rehook
So after 17 years, why replace it now?

## 5 · Answer
Because the old way kept causing memory crashes. Rust was rewritten to block that class of bug. It landed in 6.18 and ran beside C for a year.

## 6 · Payoff
And the numbers moved with it. Android memory bugs fell from 76% to under 20% as safe code spread. Linux 7.4 also enabled AMD HDMI 2.1, early Apple M4 support, and an optional faster ext4 path.

## 7 · Closing
That is why those lines mattered. Rust is now the only Binder. What do you think?

---

- **Archetype roll:** deterministic roll was zoom-out-multiplier (7/11, seed `linux-7-4-rust-binder-2026-12-26`, skipped: none; recent: midnight-scenario, myth-bust-wrong-stamp); user explicitly overrode to unfair-fight-reframe for this formula test (approved gate 2026-12-24).
- **Story structure:** versus-showdown — A = C Binder (built to move messages fast), B = Rust Binder (built to move them safely); tiebreaker = memory safety (76% -> under 20%).
- **Word count:** 146 spoken words (Hook 12 · Delay 1 22 · Delay 2 24 · Rehook 8 · Answer 28 · Payoff 36 · Closing 16).
- **Estimated duration:** ≈54 s at +15% pace incl. 11 × 250 ms marked pauses. **Extended-duration override (user, 2026-12-24):** no 40–50 s cap for this video; script decides length, max 2 min. Still inside Pipeline v4's 35–60 s window.
- **Actual duration:** 48.40 s / 1,452 frames @ 30 fps (`src/timeline.json`, `make_vo.py` — LinearB v3.1 recreation on pulled origin/main `2de04a3`, user-directed 2026-12-25; narration/gate hash unchanged). Beat starts: Hook 0.00 s · Delay 1 4.10 s · Delay 2 10.37 s · Rehook 17.17 s · Answer 20.00 s · Payoff 28.53 s · Closing 43.30 s. Inside the v4 35–60 s window; user max-2-min rule noted.
- **Humanizer:** applied to Delay 1 → Closing (audited with `ai-writing-signs`); Hook left verbatim; facts/numbers/names/versions kept. Regular narrative rule (user): analogies stated plainly, never "Picture + verb".
- **Pause markers:** 11 × [[pause: 250ms]] (Hook 1 · Delay 1 2 · Delay 2 2 · Rehook 0 · Answer 2 · Payoff 2 · Closing 2). None at beat end, after "?", or after decimals (7.4, 6.18, 2.1).
- **Thumbnail archetype:** LinearB dark poster (rule 18, v3.1) — giant ember numeral 11,470, coral second line, tilted mini glass Binder card; Charcoal & Ember skin.
- **Delay 1 archetype:** unfair-fight-reframe — The Unfair Fight (user override).
- **Creative Direction Card (Pipeline v4.1 + LinearB v3.1, rule 18):** fps 30 (matches canonical ai-pr reference; constants authored at 30 fps); narrative archetype versus-showdown on the 7 slots; visual_archetype = dark cinematic physical-slab world; visual_theme = ground #121212, surfaces #1E1E1E/#26262A, ember #FF8A3D (accent/active), coral #EA868E (negative/C data only), copper #C9855B (wait/longevity only), text #EDEDED/#A3A3A3, Inter 700 + JetBrains Mono; layout_structure = top karaoke captions y~150, hero composition y~600-1350 over perspective grid floor, content x102-978; motion_signature = per-scene camera push-in (scale 1.02 to 1.07 + 10f blur-in), PhysicalBinderCard morphs across beats (state chip/IPC lines/counter), stroke-draw beam/links/ECG, tabular count-ups, callout leader-lines, CRT bookends in Video.tsx; transition_style = shared-element slab carry across whoosh cuts, Closing holds the card then resolves into CRT-off; skills = impeccable + cinetic/cinetic-studio, find-animation-opportunities sweep, gestures N/A (no gesture scene), improve-animations audit; registries pulled: none (house kit + PhysicalPrCard pattern suffices).

## Pause / marker table (30 fps)

| Marker | Beat | Position | Silence | Frames |
|---|---|---|---|---|
| `[[pause: 250ms]]` | Hook | after "Rust." | 250 ms | 7.5 f |
| `[[pause: 250ms]]` | Delay 1 | after "job." | 250 ms | 7.5 f |
| `[[pause: 250ms]]` | Delay 1 | after "fast." | 250 ms | 7.5 f |
| `[[pause: 250ms]]` | Delay 2 | after "app." | 250 ms | 7.5 f |
| `[[pause: 250ms]]` | Delay 2 | after "other." | 250 ms | 7.5 f |
| `[[pause: 250ms]]` | Answer | after "crashes." | 250 ms | 7.5 f |
| `[[pause: 250ms]]` | Answer | after "bug." | 250 ms | 7.5 f |
| `[[pause: 250ms]]` | Payoff | after "it." | 250 ms | 7.5 f |
| `[[pause: 250ms]]` | Payoff | after "spread." | 250 ms | 7.5 f |
| `[[pause: 250ms]]` | Closing | after "mattered." | 250 ms | 7.5 f |
| `[[pause: 250ms]]` | Closing | after "Binder." | 250 ms | 7.5 f |

## Verified facts & sources

- Linux 7.4 released Dec 20, 2026 by Linus Torvalds — https://linuxiac.com/linux-kernel-7-4-released-with-amd-hdmi-2-1-enabled-by-default-faster-ext4-writes/
- 11,470 lines of C Binder deleted; Rust sole Binder; first major C subsystem replaced wholesale by Rust — https://riscvlinux.com/linux-7-4-release-main-changes-arm-risc-v-and-mips-architectures
- Rust Binder merged in 6.18 (Nov 2025, Google/Alice Ryhl); deletion patch by Carlos Llamas merged Oct 24, 2026; ~1 year parallel — https://rust-for-linux.com/android-binder-driver , https://www.phoronix.com/news/Rust-Binder-For-Linux-6.18
- Android memory-safety bugs 76% (2019) -> under 20% (2025) Android-wide — https://thetechbag.com/blog/rust-binder-linux-android-memory-safety
- Binder mainline since 2.6.29 (March 2009) — https://kernelconfig.io/CONFIG_ANDROID_BINDER_IPC
- AMD HDMI 2.1 by default; Apple M4/M4 Pro/A18 Pro early; ext4 buffered_iomap optional — https://www.omgubuntu.co.uk/2026/12/linux-7-4-kernel-features , https://joho-todai.com/en/ext4-iomap-integration-linux-7-4
