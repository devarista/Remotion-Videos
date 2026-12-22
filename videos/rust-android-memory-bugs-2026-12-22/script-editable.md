# Script (editable) — Google Android Cut Memory Bugs From 1,000 to 0.2 per Million Lines

## 1 · Hook

Narration:
Google didn't rewrite Android. [[pause: 250ms]] Its memory-bug rate still fell over 1,000-fold.

Markers: Hook is verbatim; never humanized. Approved default hook. Pause after "Android." (1); final sentence ends the section. Protected key line: "Google didn't rewrite Android. Its memory-bug rate still fell over 1,000-fold." On-screen window `android memory safety`; red `rewrite Android` myth tile with red ✗; orange `1,000-fold` hero stat + Ferris crab.

## 2 · Delay 1

Narration:
Every old house keeps its old rooms and adds a new wing. [[pause: 250ms]] One stays. [[pause: 250ms]] One is built to code.

Markers: Delay 1 archetype: metaphor-seed — The Analogy Seed. Story structure: myth-reality — Myth → Reality (Contrarian Reversal). Pauses after "wing." and "stays." (2); final sentence ends the section. Window `old rooms + new wing`; two bespoke tiled illustrations side by side — left blue old rooms with `stays as is` chip, right green new wing with `built to code` chip. No stamps, no red. Reused by Answer.

## 3 · Delay 2

Narration:
Android's C and C++ code ran near 1,000 memory-safety bugs per million lines. [[pause: 250ms]] Its five million lines of Rust come in at 0.2.

Markers: Pause after "lines." (1); final sentence ends the section. Window `density per million lines`; C/C++ ink bar fills to `~1,000`; orange Rust true-scale sliver with magnified lens callout `0.2` and chip `~5M lines of Rust`. Spectacle beat (~1.5–2.5 s). No red.

## 4 · Rehook

Narration:
Rust ships faster, with 20% fewer revisions and 25% less review time than C++.

Markers: No internal sentence periods; single sentence, so no pause marker. Window `rust change velocity`; two stacked metric rows `−20% fewer revisions` and `−25% less review time` with blue `vs C++` tag. Blue = neutral UI, green = improvement check.

## 5 · Answer

Narration:
The old rooms are Android's C and C++ code, kept and patched. [[pause: 250ms]] The new wing is new systems code in Rust.

Markers: Pause after "patched." (1); final sentence ends the section. Window `old rooms + new wing — mapped`; Delay 1 tiles return with blue `kept + patched` chip (existing C and C++ code) and green `new systems code` + Ferris crab badge (Rust).

## 6 · Payoff

Narration:
Memory-safety bugs fell below 20% of Android's total in 2025. [[pause: 250ms]] Rust changes roll back 4x less. [[pause: 250ms]] The catch: the 0.2 rests on one pre-release near-miss, CVE-2025-48530.

Markers: Pauses after "2025." and "less." (2); colon after "catch" takes no pause marker; final sentence ends the section. Window `android memory safety · 2025`; metric tile `under 20% of total vulns`; metric tile `4x lower rollback rate`; red-bordered caveat card `sample size: 1` / `CVE-2025-48530` near-miss. Orange = hero metrics, red = caveat.

## 7 · Closing

Narration:
What do you think? Rust's future, or too early to call?

Markers: Question marks only, so no pause markers. No verdict pill; starts on "What do you think?". Window `your call`; big question `What do you think?` then `Rust's future, or too early to call?` with small old-rooms/new-wing tiles + Ferris crab.
