# Why "It Works on My Machine" Happens (And How Docker Actually Fixes It)

Delay 1 archetype: midnight-scenario

## 1 · Hook
Docker never fixed your code. It shipped your laptop instead.

## 2 · Delay 1
It's 3 a.m. Your laptop passes checkout. Staging returns a 500 error on every request.

## 3 · Delay 2
Different machine underneath. Your laptop has glibc 2.39 and local config. The server has glibc 2.31 and none of it.

## 4 · Rehook
A Dockerfile freezes that whole stack. One piece stays behind: the kernel.

## 5 · Answer
Picture a shipping box: packed once, sealed. Your image is that box: app, OS libraries, runtime, and config. The container runs it isolated: its own files and processes, capped CPU and memory, sharing the host kernel.

## 6 · Payoff
Pin one image for CI and production. Docker fixes the box, not the kernel or CPU architecture.

## 7 · Closing
What do you think? Docker fix, or clever workaround?

---

- **Archetype roll:** midnight-scenario — The 3 A.M. Scenario, roll 2/11 (`roll 2502769512`, `sha256[:8] = 0x952d3b68 → 2502769512 mod 11 = 1`), seed `docker-works-on-my-machine-2026-12-22`, skipped none (recent: `consensus-gap`, `wrong-fix-shift`).
- **Word count:** 119 spoken words (Hook 10 · Delay 1 15 · Delay 2 20 · Rehook 12 · Answer 36 · Payoff 17 · Closing 9).
- **Estimated duration:** ≈44.8 s at 2.8 words/s + 9 × 250 ms marked pauses (2.25 s).
- **Actual duration:** 47.07 s / 1,412 frames @ 30 fps (`src/timeline.json`). Inside the 40–50 s window and under the 50.0 s hard cap; includes 9 × 250 ms pause markers (2.25 s).
- **Beat timing:** Hook 0.00–3.60 s (108 f) · Delay 1 3.60–9.77 s (185 f) · Delay 2 9.77–18.37 s (258 f) · Rehook 18.37–23.03 s (140 f) · Answer 23.03–37.43 s (432 f) · Payoff 37.43–43.47 s (181 f) · Closing 43.47–47.07 s (108 f).
- **VO tokenization note:** edge-tts returned `3 a.m.` as one word boundary in Delay 1 (14 timeline boundaries vs 15 whitespace tokens: `It's` `3` `a.m.` `Your`…). `CAPTION_OVERRIDES` delay1 `{1: "3 a.m.", 2: null}` shows one selection-box word, and `src/cues.ts` remaps all Delay 1 scene/caption token indices onto the timeline; `audio/cues.json` keeps raw timeline indices.
- **Humanizer:** applied to Delay 1 → Closing; Hook left verbatim; technical terms preserved (`glibc 2.39`, `glibc 2.31`, `500 error`, `Dockerfile`, `CI`, `CPU architecture`).
- **Pause rule:** `[[pause: 250ms]]` after every non-final sentence period inside a beat; none at beat end, after `?`, after a colon, or after decimals. `a.m.` closes its sentence, so its marker is required.

## Pause / marker table (30 fps)

| Marker | Beat | Position | Duration | Frames @ 30 fps |
|---|---|---|---|---|
| `[[pause: 250ms]]` | Hook | after "…your code." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Delay 1 | after "It's 3 a.m." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Delay 1 | after "…passes checkout." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Delay 2 | after "…machine underneath." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Delay 2 | after "…and local config." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Rehook | after "…that whole stack." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Answer | after "…packed once, sealed." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Answer | after "…and config." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 250ms]]` | Payoff | after "…CI and production." | 250 ms | ≈ 8 f (7.5 f) |

Total marked pause silence: 2,250 ms (≈ 68 frames @ 30 fps). Other markers (`Delay 1 archetype:`, on-screen notes) are production notes only and are never spoken.

## Verified facts & sources

- Docker first demoed publicly at PyCon on March 15, 2013 by Solomon Hykes: "shipping to the server is hard." — https://www.docker.com/blog/docker-nine-years-young/
- Docker docs: image = OS files, language runtime, dependencies/code and settings; immutable and layered. Container = isolated process with its own filesystem, process/network/hostname view, CPU/memory limits; every container shares the host kernel; Docker Desktop on macOS/Windows runs Linux containers inside a small Linux VM. — https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/
- Docker docs: "Docker solves the 'it works on my machine' problem by packaging applications and their dependencies into containers." Containers share the host kernel, so code must match the host architecture (`linux/amd64` won't run on arm64 without emulation). — https://docs.docker.com/build/building/multi-platform/
- Docker Engine security: kernel support for namespaces and cgroups. — https://docs.docker.com/engine/security/
- glibc versions: Ubuntu 24.04 LTS 2.39, Ubuntu 20.04 LTS 2.31. — https://sourceware.org/glibc/wiki/Release ; https://readelf.com/guides/glibc-version-by-distribution
- Docker Desktop uses WSL 2 on Windows and a managed Linux VM on macOS. — https://docs.docker.com/desktop/
- Alpine Linux uses musl libc, not glibc. — https://wiki.alpinelinux.org/wiki/Musl
