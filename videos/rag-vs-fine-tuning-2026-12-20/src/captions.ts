import type {BeatId} from './constants';

/**
 * Live caption chunks for the Green Box: inclusive word-index ranges into
 * beat.narration.split(/\s+/). Each chunk is 2–5 words and stays within its
 * beat. The approved script-editable.md is the source of truth.
 */
export const CAPTION_CHUNKS: Record<BeatId, Array<[number, number]>> = {
  hook: [
    [0, 2],
    [3, 5],
    [6, 8],
    [9, 11],
  ],
  delay1: [
    [0, 2],
    [3, 6],
    [7, 9],
    [10, 12],
  ],
  delay2: [
    [0, 3],
    [4, 7],
    [8, 10],
    [11, 13],
    [14, 16],
    [17, 19],
  ],
  rehook: [
    [0, 2],
    [3, 6],
    [7, 8],
    [9, 12],
  ],
  answer: [
    [0, 3],
    [4, 7],
    [8, 11],
    [12, 14],
    [15, 17],
    [18, 21],
    [22, 24],
    [25, 27],
    [28, 30],
  ],
  payoff: [
    [0, 3],
    [4, 6],
    [7, 9],
    [10, 12],
    [13, 15],
    [16, 18],
    [19, 23],
    [24, 26],
    [27, 29],
    [30, 32],
    [33, 36],
  ],
  closing: [
    [0, 3],
    [4, 6],
    [7, 8],
    [9, 10],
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
 * hook "wrong" (index 7); delay2 "hallucinations" (index 15).
 */
export const NEGATIVE_WORDS: Partial<Record<BeatId, readonly number[]>> = {
  hook: [7],
  delay2: [15],
};
