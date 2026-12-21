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
  ],
  delay1: [
    [0, 2],
    [3, 6],
    [7, 9],
    [10, 11],
    [12, 14],
  ],
  delay2: [
    [0, 2],
    [3, 6],
    [7, 10],
    [11, 14],
    [15, 19],
  ],
  rehook: [
    [0, 2],
    [3, 5],
    [6, 8],
    [9, 11],
  ],
  answer: [
    [0, 3],
    [4, 6],
    [7, 11],
    [12, 14],
    [15, 17],
    [18, 22],
    [23, 27],
    [28, 31],
    [32, 35],
  ],
  payoff: [
    [0, 3],
    [4, 6],
    [7, 10],
    [11, 14],
    [15, 16],
  ],
  closing: [
    [0, 3],
    [4, 5],
    [6, 8],
  ],
};

/**
 * Delay 1 VO quirk: edge-tts returned `3 a.m.` as one word boundary (14
 * timeline words vs 15 whitespace tokens). Display tokens 1 + 2 as a single
 * `3 a.m.` so the selection box tracks it until the `Your` boundary at 4.87 s.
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
  delay1: [10, 11], // "500 error"
  delay2: [17, 18, 19], // "none of it"
};
