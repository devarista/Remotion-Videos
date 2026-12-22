import type {BeatId} from './constants';

/**
 * Live caption chunks for the Green Box: inclusive word-index ranges into
 * beat.narration.split(/\s+/). Each chunk is 2–5 words and stays within its
 * beat. Indices match timeline.json word order (verified 1:1 with narration
 * whitespace tokens after make_vo.py).
 */
export const CAPTION_CHUNKS: Record<BeatId, Array<[number, number]>> = {
  // Lambda(0) boots(1) an(2) isolated(3) computer(4) in(5) 125(6) milliseconds,(7) under(8) 5(9) MiB(10) overhead.(11)
  hook: [[0, 2], [3, 5], [6, 8], [9, 11]],
  // Every(0) cloud(1) computer(2) starts(3) as(4) a(5) full(6) fake(7) office(8) PC.(9) One(10) builds(11) the(12) room,(13) one(14) runs(15) the(16) desk.(17)
  delay1: [[0, 2], [3, 5], [6, 9], [10, 13], [14, 17]],
  // Firecracker(0) skips(1) BIOS(2) boot,(3) PCI,(4) USB,(5) graphics(6) and(7) sound(8) emulation,(9) yet(10) starts(11) 150(12) microVMs(13) per(14) second(15) per(16) host.(17)
  delay2: [[0, 3], [4, 7], [8, 11], [12, 15], [16, 17]],
  // Over(0) 15(1) trillion(2) Lambda(3) invocations(4) a(5) month(6) run(7) this(8) way.(9)
  rehook: [[0, 2], [3, 5], [6, 9]],
  // That(0) fake(1) office(2) PC(3) is(4) the(5) old(6) QEMU(7) way.(8) Firecracker(9) keeps(10) KVM(11) speed,(12) boots(13) Linux(14) directly,(15) and(16) emulates(17) only(18) network,(19) disk,(20) and(21) simple(22) sockets.(23)
  answer: [[0, 3], [4, 8], [9, 11], [12, 15], [16, 19], [20, 23]],
  // Every(0) tenant(1) gets(2) a(3) VM(4) barrier,(5) so(6) thousands(7) of(8) microVMs(9) can(10) pack(11) onto(12) one(13) host.(14) The(15) 5(16) MiB(17) figure(18) uses(19) a(20) 1(21) CPU,(22) 128(23) MiB(24) test(25) VM.(26)
  payoff: [[0, 3], [4, 7], [8, 11], [12, 14], [15, 18], [19, 22], [23, 26]],
  // What(0) do(1) you(2) think?(3) Would(4) you(5) trade(6) a(7) fake(8) PC(9) for(10) boots(11) this(12) fast?(13)
  closing: [[0, 3], [4, 7], [8, 11], [12, 13]],
};

/**
 * Optional display overrides for specific word indices: `string` replaces the
 * rendered word; `null` hides the token. Indices follow CAPTION_CHUNKS.
 * Numbers already scan cleanly ("125", "5 MiB", "150", "15 trillion"), so no
 * overrides are needed — narration timings stay untouched.
 */
export const CAPTION_OVERRIDES: Partial<
  Record<BeatId, Record<number, string | null>>
> = {};

/**
 * Negative-statement word indices (same indices as CAPTION_CHUNKS): the struck
 * legacy devices in Delay 2 render red (red text + pale-red highlight/frame).
 * "skips(1)" + the device list "BIOS boot,(2-3) PCI,(4) USB,(5) graphics(6)
 * and(7) sound(8) emulation,(9)" state what Firecracker removed — negative.
 */
export const NEGATIVE_WORDS: Partial<Record<BeatId, readonly number[]>> = {
  delay2: [1, 2, 3, 4, 5, 6, 7, 8, 9],
};
