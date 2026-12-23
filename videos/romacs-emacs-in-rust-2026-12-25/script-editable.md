# Script (editable) — Romacs: Emacs in Rust, 180x Faster and Finally Multi-threaded

## 1 · Hook

Narration:
Emacs froze for 11 seconds. [[pause: 250ms]] The Rust rewrite answered in 10 milliseconds.

Markers: Hook verbatim (exempt from humanizer). Dopamine micro-hook: freeze 11.6 s → 10.3 ms (author benchmark, typing during keep-lines on a 6.5 MB file, 2011 ThinkPad X220); rounds to 11 s / 10 ms.

## 2 · Delay 1

Narration:
Picture 3:00 A.M. A sync starts and the editor stops answering your keyboard. [[pause: 250ms]] In Romacs, fuzzy search across 5,000 files drops from 88 milliseconds to 2.5.

Markers: Delay 1 archetype: midnight-scenario (roll 2/11, seed "romacs-emacs-in-rust-2026-12-25", skipped: hidden-price-tag). Mini-payoff: fuzzy find 88.2 ms → 2.51 ms over 5,000 files (author benchmarks).

## 3 · Delay 2

Narration:
So is that the whole trick? Parsing 40,000 lines of C drops from 108 milliseconds to 594 microseconds. [[pause: 250ms]] That is the 181x number.

Markers: Bigger question, then bigger reveal. syntax-ppss on 40K-line xdisp.c: 108 ms GNU → 594 µs Romacs = 181x (author benchmarks, Ryzen 9 5950X). Manim counter/bar visual on this pair.

## 4 · Rehook

Narration:
Now the freeze. A 15-megabyte header: 1.84 seconds of freeze in GNU, 12.8 milliseconds in Romacs.

Markers: Escalating reveal: opening a 15 MB C header, 1.84 s UI freeze → 12.8 ms (144x, author benchmarks). Manim bars visual on this pair. No pause marker after "?" per House Style v3.9.

## 5 · Answer

Narration:
Emacs Lisp stays sequential on the main VM. [[pause: 250ms]] Search and parsing run in worker VMs, and frames render on a separate GPU thread.

Markers: Mechanism. Elisp keeps sequential semantics on the main VM; heavy Lisp (search, parsing, syncs) runs in worker VMs (Erlang/Racket Places model); immutable frame snapshots go to a wgpu render thread. Multithreaded at subsystem level, not shared-memory Lisp threads.

## 6 · Payoff

Narration:
Freezes nearly vanish. Pure Lisp loops lose: GNU native-comp is about 3 times faster there. [[pause: 250ms]] Romacs is Linux-only. It dropped TTY, macOS, and 600,000 lines of old Lisp.

Markers: Final drop + one catch (author's own numbers): GNU native-comp ~3x faster on tight pure-Elisp loops; Linux x86_64 only (Wayland/X11 + Vulkan); TTY (-nw) dropped; 600K+ lines of legacy Elisp cut; not chasing GNU parity.

## 7 · Closing

Narration:
What do you think? Faster editor, or only faster where it froze? Send it to someone hitting C-g at 3 A.M.

Markers: Re-loop callback to the 3 A.M. freeze. Targeted share CTA (Mode B). No pause markers inside (questions carry the beat).
