import type {BeatId} from './constants';

/**
 * Live caption chunks for the Green Box: inclusive word-index ranges into
 * beat.narration.split(/\s+/). Each chunk is 2–5 words and stays within its
 * beat. Indices follow the approved script-editable.md narration exactly.
 */
export const CAPTION_CHUNKS: Record<BeatId, Array<[number, number]>> = {
  hook: [
    [0, 2],
    [3, 5],
    [6, 8],
    [9, 10],
  ],
  delay1: [
    [0, 3],
    [4, 7],
    [8, 11],
    [12, 14],
    [15, 18],
  ],
  delay2: [
    [0, 3],
    [4, 7],
    [8, 11],
    [12, 15],
    [16, 18],
    [19, 22],
  ],
  rehook: [
    [0, 3],
    [4, 7],
    [8, 11],
    [12, 13],
  ],
  answer: [
    [0, 3],
    [4, 8],
    [9, 12],
    [13, 16],
    [17, 20],
  ],
  payoff: [
    [0, 3],
    [4, 7],
    [8, 11],
    [12, 15],
    [16, 19],
    [20, 22],
    [23, 25],
  ],
  closing: [
    [0, 3],
    [4, 6],
    [7, 10],
  ],
};

/**
 * Display overrides keyed by narration-token index: none needed for the
 * approved script (captions read narration whitespace tokens directly).
 */
export const CAPTION_OVERRIDES: Partial<
  Record<BeatId, Record<number, string | null>>
> = {};

/**
 * Negative-statement word indices (same indices as CAPTION_CHUNKS): the
 * myth "rewrite" in the Hook and the Payoff caveat ("catch:", "pre-release
 * near-miss, CVE-2025-48530"). They render red.
 */
export const NEGATIVE_WORDS: Partial<Record<BeatId, readonly number[]>> = {
  hook: [2], // "rewrite"
  payoff: [17, 23, 24, 25], // "catch:" ... "pre-release near-miss, CVE-2025-48530."
};
