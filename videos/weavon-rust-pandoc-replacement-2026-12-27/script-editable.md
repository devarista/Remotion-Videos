# Script (editable) — 195 MB Pandoc vs 9.3 MB Rust. No TeX?

## 1 · Hook
Narration:
Pandoc weighs 195 MB. Weavon weighs 9.3 MB. Is the small one real?

Markers: Opens the open-close loop (question closed in Payoff/Closing). User-approved simple-words rewrite including Hook.

## 2 · Delay 1
Narration:
Here is one file. It is called notes.md. [[pause: 250ms]] A computer program reads this file. [[pause: 250ms]] Then it makes a new file from it. Watch. No TeX is hiding anywhere.

Markers: Delay 1 archetype: concrete-cameo (user-chosen override of deterministic roll consensus-gap; user rejected consensus-gap and metaphor-seed at gate). One real file cameo opens the loop.

## 3 · Delay 2
Narration:
Pandoc turns one file into another file. [[pause: 250ms]] Markdown in, HTML out. Text in, PDF out. [[pause: 250ms]] Run Weavon with the name pandoc. Your old commands still work, word for word. [[pause: 250ms]] The team made 65,937 little tests. Weavon matched 65,891 of them. [[pause: 250ms]] 46 tests do not match. The team said that is on purpose. A few words and error messages also look different.

Markers: Story structure: before-after-metric (underlying slot arc). Narrative archetype: open-close loop (Pipeline v4).

## 4 · Rehook
Narration:
So where is TeX hiding in all this?

Markers: Loop tightens on the TeX question.

## 5 · Answer
Narration:
Normally Pandoc asks TeX to make the PDF. [[pause: 250ms]] TeX is a huge extra program. You must install it first, or the PDF fails. [[pause: 250ms]] Tell Weavon pdf-engine embedded instead. [[pause: 250ms]] It writes the PDF by itself, all in Rust. It draws words, math, and pictures. The fonts shrink and hide inside the file. [[pause: 250ms]] It even works when the computer PATH is empty. [[pause: 250ms]] Hard stuff like TikZ still needs lualatex. Exotic letters need an extra font pack too.

Markers: TeX question closes here; TikZ/font-pack caveats carried.

## 6 · Payoff
Narration:
Now the speed. [[pause: 250ms]] The team tested on one Apple Mac. The files were big, 1 MB each. [[pause: 250ms]] Version 0.2.0 ran 15.3x to 49.7x faster than Pandoc 3.13. [[pause: 250ms]] Why a range? Small jobs save a little time. Long jobs save a lot. [[pause: 250ms]] And the binary itself was only 9.26 MB, stripped down small.

Markers: Speed question closes; spectacle beat (bar race). Self-reported one-Mac attribution kept.

## 7 · Closing
Narration:
What do you think? Is the small one real? The speed numbers are the team's own tests, on one Mac. [[pause: 250ms]] Newer versions changed the numbers a little. [[pause: 250ms]] Would you swap today? Or wait for other people to test it first?

Markers: Loop closes back to Hook question; resolves to frame 0. Duration: user explicitly waived the 50 s House Style cap for this video (expanded explanation script, est. ~76 s).
