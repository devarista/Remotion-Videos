import type {BeatId} from './constants';

/**
 * Live caption chunks for the Green Box: inclusive word-index ranges into
 * beat.narration.split(/\s+/). Each chunk is 2–5 words and stays within its
 * beat. Indices follow the approved script-editable.md narration exactly.
 */
export const CAPTION_CHUNKS: Record<BeatId, Array<[number, number]>> = {
  hook: [
    [0, 2],
    [3, 4],
    [5, 7],
    [8, 9],
    [10, 11],
  ],
  delay1: [
    [0, 2],
    [3, 4],
    [5, 7],
    [8, 10],
    [11, 13],
    [14, 15],
    [16, 17],
    [18, 19],
  ],
  delay2: [
    [0, 2],
    [3, 5],
    [6, 8],
    [9, 10],
    [11, 12],
    [13, 15],
  ],
  rehook: [
    [0, 1],
    [2, 3],
    [4, 6],
    [7, 8],
    [9, 10],
    [11, 12],
    [13, 14],
    [15, 17],
  ],
  answer: [
    [0, 2],
    [3, 6],
    [7, 9],
    [10, 11],
    [12, 13],
    [14, 17],
    [18, 20],
    [21, 22],
    [23, 24],
    [25, 29],
    [30, 34],
  ],
  payoff: [
    [0, 1],
    [2, 4],
    [5, 6],
    [7, 9],
    [10, 12],
  ],
  closing: [
    [0, 3],
    [4, 5],
    [6, 8],
  ],
};

/**
 * Delay 1 VO quirk: edge-tts returned `3 a.m.` as one word boundary (19
 * timeline words vs 20 whitespace tokens). Display tokens 1 + 2 as a single
 * `3 a.m.` so the selection box tracks it until the `Your` boundary at 5.60 s.
 * src/cues.ts remaps all D1 caption/scene indices onto the timeline.
 */
export const CAPTION_OVERRIDES: Partial<
  Record<BeatId, Record<number, string | null>>
> = {
  delay1: {
    1: '3 a.m.',
    2: null,
  },
};

/**
 * Negative-statement word indices (same indices as CAPTION_CHUNKS): red text,
 * pale-red highlight and red selection frame; they stay red once passed.
 */
export const NEGATIVE_WORDS: Partial<Record<BeatId, readonly number[]>> = {
  hook: [9, 10, 11], // "don't ship it"
  delay1: [13], // "dead,"
  delay2: [11, 12, 13, 14, 15], // "not maintained, not accepting contributions"
  rehook: [7, 8], // "not Rattle"
  payoff: [2, 3, 4, 7, 8, 9, 10, 11, 12], // "doesn't replace Rust" + "unmaintained research preview, not security audited"
};
