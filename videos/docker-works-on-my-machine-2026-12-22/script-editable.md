# Script (editable) — Why "It Works on My Machine" Happens (And How Docker Actually Fixes It)

## 1 · Hook

Narration:
Docker never fixed your code. [[pause: 250ms]] It shipped your laptop instead.

Markers: Hook is verbatim; never humanized. Protected key line: "Docker never fixed your code." Pause after "code." (1); final sentence ends the section.

## 2 · Delay 1

Narration:
It's 3 a.m. [[pause: 250ms]] Your laptop passes checkout. [[pause: 250ms]] Staging returns a 500 error on every request.

Markers: Delay 1 archetype: midnight-scenario — The 3 A.M. Scenario. Pauses after "a.m." and "checkout." (2); final sentence ends the section. On-screen window `3:00 a.m.`; phone mock with clock tile flipping to 3:00, live requests counter, refresh spinner, red HTTP 500 banner and red spike bar breaking the chart top on "every request".

## 3 · Delay 2

Narration:
Different machine underneath. [[pause: 250ms]] Your laptop has glibc 2.39 and local config. [[pause: 250ms]] The server has glibc 2.31 and none of it.

Markers: Pauses after "underneath." and "config." (2); decimals 2.39 and 2.31 take no marker; final sentence ends the section. On-screen label `.env` = local config. Verified: Ubuntu 24.04 ships glibc 2.39; Ubuntu 20.04 ships glibc 2.31.

## 4 · Rehook

Narration:
A Dockerfile freezes that whole stack. [[pause: 250ms]] One piece stays behind: the kernel.

Markers: Pause after "stack." (1); colon has no pause marker; final sentence ends the section. Neutral fact — no red on the kernel block.

## 5 · Answer

Narration:
Picture a shipping box: packed once, sealed. [[pause: 250ms]] Your image is that box: app, OS libraries, runtime, and config. [[pause: 250ms]] The container runs it isolated: its own files and processes, capped CPU and memory, sharing the host kernel.

Markers: Pauses after "sealed." and "config." (2); colons take no pause marker; final sentence ends the section. On-screen labels `namespaces` and `cgroups`; formula strip IMAGE = APP + RUNTIME + OS LIBS + CONFIG · CONTAINER = IMAGE + HOST KERNEL.

## 6 · Payoff

Narration:
Pin one image for CI and production. [[pause: 250ms]] Docker fixes the box, not the kernel or CPU architecture.

Markers: Pause after "production." (1); final sentence ends the section. Protected key line: "Docker fixes the box, not the kernel or CPU architecture."

## 7 · Closing

Narration:
What do you think? Docker fix, or clever workaround?

Markers: No periods in this section (question marks only), so no pause markers. No verdict pill; starts on "What do you think?".
