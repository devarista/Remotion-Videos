# Script (editable) — Bun 1.5 Just Replaced Your Entire JS Toolchain

## 1 · Hook

Narration:
Bun 1.5 just replaced tsc, ESLint, Prettier, and Vitest with one binary.

Markers: Hook verbatim — never humanized. Sound-keyword cue: "binary" (impact). No pause markers: single sentence ends the section.

## 2 · Delay 1

Narration:
One real app: Claude Code's compiled build uses 40% less memory and CPU.

Markers: Delay 1 archetype: concrete-cameo — One Real Cameo. Sound-keyword cue: "40%". On-screen labels only: v2.1.339 · 20% faster startup · 22% smaller binary. No pause markers: single sentence ends the section.

## 3 · Delay 2

Narration:
bun check beats tsc by up to 3.7 times. [[pause: 250ms]] bun lint beats ESLint by over 30 times, and bun fmt checks Prettier's repo in 50 milliseconds.

Markers: Pause after "times." (1); the comma is not a period. On-screen benchmark table: bun check · Effect 905 files · 0.86 s (tsc 7.1: 3.22 s, 3.7x); bun lint · Effect 370,839 lines · 0.64 s (ESLint: 36.9 s, 57x default / 31x parallel); bun fmt · Prettier's own repo, 2,615 files · 50 ms (Prettier 3.10.2: 9.8 s). Footer pill: bun test — runs Vitest files, 512/514 snapshot tests pass.

## 4 · Rehook

Narration:
Your types do real work now. [[pause: 250ms]] bun run erases them; bun compile reads them first.

Markers: Pause after "now." (1); semicolon is not a period. On-screen snippets: `account.balance` + `cmp dword [rdi+0xc], -2`.

## 5 · Answer

Narration:
JIT cooks each order from scratch. [[pause: 250ms]] bun compile is meal prep: types do the chopping, so Express answers in 22 milliseconds, not 78. [[pause: 250ms]] JIT cooks to order; AOT preps ahead.

Markers: Pauses after "scratch." and "78." (2). ONE everyday analogy (cooking: JIT cooks to order, bun compile = meal prep); window title keeps the kitchen (`kitchen · JIT vs bun compile`). Formula strip "JIT cooks to order · AOT preps ahead". Bar baselines: Bun JIT 78 ms · Node 26 112 ms.

## 6 · Payoff

Narration:
Keep it for CLIs and serverless. [[pause: 250ms]] A warmed-up JIT still wins: compiled Express runs 11% slower, Fastify 20%. [[pause: 250ms]] You only build for your own platform.

Markers: Pauses after "serverless." and "20%." (2). On-screen caveat strip (not spoken): `bun check: no language server — editors keep TypeScript`; plus `existing package.json scripts still win — use --no-script`, `no vitest.config.ts — move options to bunfig.toml`; command strip bun check · bun lint · bun fmt · bun test (runs Vitest files).

## 7 · Closing

Narration:
What do you think? One binary, or keep your toolchain?

Markers: No periods in this section, so no pause markers per the rule. No verdict pill. Settle chime only after narration ends.
