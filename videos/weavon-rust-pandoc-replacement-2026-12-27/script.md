# 195 MB Pandoc vs 9.3 MB Rust. No TeX?

Delay 1 archetype: concrete-cameo
Story structure: before-after-metric
Narrative archetype: open-close loop (Pipeline v4, mapped onto the 7 slots)
Thumbnail archetype: split-diptych (rolled) — built as LinearB dark poster per user-confirmed reference format (`videos/ai-pr-acceptance-bottleneck-2026-12-26`), House Style rule 18
Duration waiver: user explicitly waived the 50.0 s House Style cap for this video (expanded simple-words explanation script, est. ~76 s). Gate approval quote: "Proceeeddddd!!!!!!!!!!!!"

Word count: 277 spoken words (Hook 13 · Delay 1 28 · Delay 2 61 · Rehook 8 · Answer 75 · Payoff 52 · Closing 40)
Estimated duration: ~76 s at +15% TTS pace (277 words ÷ ~230 wpm ≈ 72 s + 17 × 250 ms pauses ≈ 4.3 s). Actual duration from `src/timeline.json` after VO generation.

Pause table (House Style v3.9 — after every non-final sentence period in a beat; none at beat end, after `?`, or after decimals):

| Beat | Markers | Time |
|---|---|---|
| Hook | 0 | 0 ms |
| Delay 1 | 2 | 500 ms |
| Delay 2 | 4 | 1000 ms |
| Rehook | 0 | 0 ms |
| Answer | 5 | 1250 ms |
| Payoff | 4 | 1000 ms |
| Closing | 2 | 500 ms |
| **Total** | **17** | **4250 ms (≈8 frames each at 30 fps; 250 ms × 30 = 7.5 f)** |

## Narration (approved gate text, markers stripped for reading)

**Hook:** Pandoc weighs 195 MB. Weavon weighs 9.3 MB. Is the small one real?

**Delay 1:** Here is one file. It is called notes.md. A computer program reads this file. Then it makes a new file from it. Watch. No TeX is hiding anywhere.

**Delay 2:** Pandoc turns one file into another file. Markdown in, HTML out. Text in, PDF out. Run Weavon with the name pandoc. Your old commands still work, word for word. The team made 65,937 little tests. Weavon matched 65,891 of them. 46 tests do not match. The team said that is on purpose. A few words and error messages also look different.

**Rehook:** So where is TeX hiding in all this?

**Answer:** Normally Pandoc asks TeX to make the PDF. TeX is a huge extra program. You must install it first, or the PDF fails. Tell Weavon pdf-engine embedded instead. It writes the PDF by itself, all in Rust. It draws words, math, and pictures. The fonts shrink and hide inside the file. It even works when the computer PATH is empty. Hard stuff like TikZ still needs lualatex. Exotic letters need an extra font pack too.

**Payoff:** Now the speed. The team tested on one Apple Mac. The files were big, 1 MB each. Version 0.2.0 ran 15.3x to 49.7x faster than Pandoc 3.13. Why a range? Small jobs save a little time. Long jobs save a lot. And the binary itself was only 9.26 MB, stripped down small.

**Closing:** What do you think? Is the small one real? The speed numbers are the team's own tests, on one Mac. Newer versions changed the numbers a little. Would you swap today? Or wait for other people to test it first?

## Facts (all v0.2.0, verified against primary sources at Gate 1)

- Drop-in Pandoc 3.13 compat (run named `pandoc` / `--compat=pandoc-3.13` / `weavon setup --as-pandoc`): https://github.com/weavon/weavon/blob/v0.2.0/README.md
- 9,256,784 B (9.26 MB) stripped ARM64 binary vs Pandoc 3.13 195.4 MB: https://github.com/weavon/weavon/blob/v0.2.0/docs/BENCHMARKS.md
- 15.3x–49.7x faster, 2026-12-04, quiet Apple Silicon ARM64 macOS, median wall time, 1 MB inputs; project self-reported: BENCHMARKS.md
- 65,891/65,937 test units (99.93%; 46 differ on purpose): README.md
- `--pdf-engine=embedded` writes PDF 1.7 in Rust (text/math/SVG, font subsets, empty PATH ok); TikZ needs lualatex, exotic glyphs need a font pack: README.md
- Humanizer + ai-writing-signs: Delay 1 → Closing rewritten plain/simple per user request (Hook also rewritten per explicit user instruction); facts/numbers/versions unchanged.
