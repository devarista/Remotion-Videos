# Script (editable) — How AWS Runs Every Lambda Function on 100% Rust (Firecracker)

## 1 · Hook

Narration:
Lambda boots an isolated computer in 125 milliseconds, under 5 MiB overhead.

Markers: Hook is verbatim; never humanized. Approved default hook (H1, 50/60). Protected key line: "Lambda boots an isolated computer in 125 milliseconds, under 5 MiB overhead." On-screen window `lambda boot`; orange `125 ms` + `under 5 MiB` hero tiles with Ferris crab (Rust VMM).

## 2 · Delay 1

Narration:
Every cloud computer starts as a full fake office PC. [[pause: 250ms]] One builds the room, one runs the desk.

Markers: Delay 1 archetype: hidden-price-tag — The Price Tag (rolled 1/11, seed "aws-lambda-rust-firecracker-2026-12-24", skipped: none). Delay 1 recipe override (user-directed): metaphor-seed — The Analogy Seed. Story structure: before-after-metric — Before → After (Metric Drop). Pause after "PC." (1); final sentence ends the section. Window `fake office pc`; two tiled bespoke SVG illustrations side by side — left blue room-builder with `builds the room` chip, right green desk-runner with `runs the desk` chip. No stamps, no red. Reused by Answer. No mechanism, no real names, no figures in this beat.

## 3 · Delay 2

Narration:
Firecracker skips BIOS boot, PCI, USB, graphics and sound emulation, yet starts 150 microVMs per second per host.

Markers: Single sentence, so no pause marker. Window `no fake pc hardware`; device chips `BIOS · PCI · USB · GPU · SOUND` struck through one by one; orange `150 / host` counter lands last. Red = struck legacy devices (negative), orange = hero rate.

## 4 · Rehook

Narration:
Over 15 trillion Lambda invocations a month run this way.

Markers: Single sentence, so no pause marker. Window `15 trillion+ / every month`; macro `15T+` numeral fills the card with tiny invocation dots streaming past. No inner progress bar.

## 5 · Answer

Narration:
That fake office PC is the old QEMU way. [[pause: 250ms]] Firecracker keeps KVM speed, boots Linux directly, and emulates only network, disk, and simple sockets.

Markers: Pause after "way." (1); final sentence ends the section. Window `fake office pc — mapped`; Delay 1 tiles return and get named — blue builder tile → `QEMU-style fake PC`, green runner tile → `KVM guest` — beside small labels `virtio-net · virtio-block · virtio-vsock` + formula strip `KVM + VIRTIO ONLY = MICROVM`. Exact virtio names stay as small on-screen labels only; voice keeps plain words (network, disk, sockets).

## 6 · Payoff

Narration:
Every tenant gets a VM barrier, so thousands of microVMs can pack onto one host. [[pause: 250ms]] The 5 MiB figure uses a 1 CPU, 128 MiB test VM.

Markers: Pause after "host." (1); final sentence ends the section. Window `thousands per host`; Manim counter clip (`150/s`) + host wall tiles filling inside the card; caveat chip `≤5 MiB · 1 CPU / 128 MiB TEST` on the last sentence. Green = VM barrier / pack wins; ink caveat chip. Protected key line: "The 5 MiB figure uses a 1 CPU, 128 MiB test VM."

## 7 · Closing

Narration:
What do you think? Would you trade a fake PC for boots this fast?

Markers: Question marks only, so no pause markers. No verdict pill; starts on "What do you think?". Window `your call`; big question `What do you think?` then `Would you trade a fake PC for boots this fast?` with small fake-office-pc tiles + lightning boot tile.
