import type {BeatId} from './constants';

/**
 * Live caption chunks for the Green Box: inclusive word-index ranges into
 * beat.narration.split(/\s+/). Each chunk is 2–5 words and stays within its
 * beat. The approved script-editable.md is the source of truth.
 */
export const CAPTION_CHUNKS: Record<BeatId, Array<[number, number]>> = {
  hook: [
    [0, 2],
    [3, 4],
    [5, 7],
    [8, 10],
    [11, 12],
  ],
  delay1: [
    [0, 2],
    [3, 4],
    [5, 7],
    [8, 10],
    [11, 13],
    [14, 15],
  ],
  delay2: [
    [0, 2],
    [3, 5],
    [6, 8],
    [9, 12],
    [13, 15],
    [16, 18],
  ],
  rehook: [
    [0, 2],
    [3, 5],
    [6, 8],
    [9, 11],
  ],
  answer: [
    [0, 3],
    [4, 7],
    [8, 10],
    [11, 13],
    [14, 17],
    [18, 21],
    [22, 24],
    [25, 28],
    [29, 32],
  ],
  payoff: [
    [0, 2],
    [3, 6],
    [7, 9],
    [10, 12],
    [13, 15],
    [16, 18],
    [19, 22],
    [23, 26],
    [27, 29],
  ],
  closing: [
    [0, 3],
    [4, 7],
    [8, 11],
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
 * Negative-statement word indices (same indices as CAPTION_CHUNKS) render red
 * (red text + pale-red highlight/frame) instead of ink/blue:
 * delay2 "lose" ×2; rehook "dies," and "stampede."
 */
export const NEGATIVE_WORDS: Partial<Record<BeatId, readonly number[]>> = {
  delay2: [3, 8],
  rehook: [2, 11],
};
