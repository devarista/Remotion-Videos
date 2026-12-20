import type {BeatId} from './constants';

/**
 * Live caption chunks for the Green Box: inclusive word-index ranges into
 * beat.narration.split(/\s+/). Each chunk is 2–5 words and stays within its
 * beat. Replace the scaffold chunks after make_vo.py generates the real
 * narration; the approved script-editable.md is the source of truth.
 */
export const CAPTION_CHUNKS: Record<BeatId, Array<[number, number]>> = {
  hook: [
    [0, 2],
    [3, 5],
    [6, 8],
  ],
  delay1: [
    [0, 2],
    [3, 4],
    [5, 6],
    [7, 9],
    [10, 11],
  ],
  delay2: [
    [0, 3],
    [4, 6],
    [7, 10],
    [11, 14],
    [15, 16],
    [17, 20],
    [21, 23],
    [24, 26],
    [27, 28],
    [29, 31],
  ],
  rehook: [
    [0, 2],
    [3, 5],
    [6, 8],
    [9, 11],
  ],
  answer: [
    [0, 2],
    [3, 4],
    [5, 8],
    [9, 11],
    [12, 14],
    [15, 17],
    [18, 20],
    [21, 24],
    [25, 27],
  ],
  payoff: [
    [0, 2],
    [3, 4],
    [5, 7],
    [8, 9],
    [10, 12],
    [13, 16],
    [17, 18],
    [19, 22],
    [23, 24],
  ],
  closing: [
    [0, 3],
    [4, 6],
    [7, 9],
  ],
};

/**
 * Optional display overrides for specific word indices: `string` replaces the
 * rendered word; `null` hides the token. Indices follow CAPTION_CHUNKS.
 */
export const CAPTION_OVERRIDES: Partial<
  Record<BeatId, Record<number, string | null>>
> = {};

/**
 * Negative-statement word indices (same indices as CAPTION_CHUNKS): "Wrong",
 * the bad rewrite/wear, "Size lies", etc. They render red (red text + pale-red
 * highlight/frame) instead of ink/blue.
 */
export const NEGATIVE_WORDS: Partial<Record<BeatId, readonly number[]>> = {
  // "three bugs" (Rehook); "wrong" (Answer); "unmaintained",
  // "not security audited", and "not that the blueprint is right" (Payoff).
  rehook: [6, 7],
  answer: [8],
  payoff: [7, 10, 11, 12, 19, 20, 21, 22, 23, 24],
};
