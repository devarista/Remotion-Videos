# Script (editable) — Linux 7.4 Deleted C Binder for Rust

## 1 · Hook

Narration:
Linux just deleted thousands of lines of C because of Rust. [[pause: 250ms]] Why?

Markers: Hook verbatim user-supplied (exempt from humanizer). Spoken hook says "thousands"; exact 11,470 lives in the illustration only. User override 2026-12-24: extended duration approved, script decides length (max 2 min), no 40-50 s cap for this test.

## 2 · Delay 1

Narration:
Because they were never built for the same thing. [[pause: 250ms]] The C version was built to move messages fast. [[pause: 250ms]] Rust was written to move them safely.

Markers: Delay 1 archetype: unfair-fight-reframe (user override of deterministic roll zoom-out-multiplier 7/11, seed "linux-7-4-rust-binder-2026-12-26"). Purpose contrast in regular narrative (no "Picture + verb" analogy framing, per user rule).

## 3 · Delay 2

Narration:
Binder does that work underneath every Android app. [[pause: 250ms]] Apps use it to talk to each other. [[pause: 250ms]] The C version had been there since 2009.

Markers: Regular narrative (no "Picture + verb"). Binder is Android's IPC driver; C version in mainline since 2.6.29 (March 2009) -> 17 years.

## 4 · Rehook

Narration:
So after 17 years, why replace it now?

Markers: Links 2009 -> now. No pause marker after "?" per House Style v3.9.

## 5 · Answer

Narration:
Because the old way kept causing memory crashes. [[pause: 250ms]] Binder was rewritten in Rust to block most of that class of bug. [[pause: 250ms]] It landed in 6.18 and ran beside C for a year.

Markers: Rust Binder merged in Linux 6.18 (Nov 2025, Google/Alice Ryhl); ran alongside C ~1 year; C deleted in 7.4 (Hook/Closing). Google memory-safety rationale.

## 6 · Payoff

Narration:
And the numbers moved too. [[pause: 250ms]] Android's memory-bug share fell from 76% to under 20% as safe code spread. [[pause: 250ms]] Linux 7.4 also added AMD HDMI 2.1, early Apple M4 support, and an optional faster ext4 path.

Markers: 76% (2019) -> under 20% (2025) is Android-wide memory-safety share as safe code spread (Google figures), not Binder-only. AMD HDMI 2.1 FRL on by default in 7.4; Apple M4/M4 Pro/A18 Pro early bring-up; ext4 optional buffered_iomap path (off by default).

## 7 · Closing

Narration:
That is why those lines mattered. [[pause: 250ms]] Rust is now the only Binder. [[pause: 250ms]] What do you think?

Markers: Debate closing per House Style (no generic CTA). No pause marker after final "?".
