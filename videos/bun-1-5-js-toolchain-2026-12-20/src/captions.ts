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
    [3, 5],
    [6, 9],
    [10, 12],
  ],
  delay2: [
    [0, 2],
    [3, 4],
    [5, 8],
    [9, 11],
    [12, 13],
    [14, 16],
    [17, 20],
    [21, 23],
    [24, 25],
  ],
  rehook: [
    [0, 2],
    [3, 5],
    [6, 9],
    [10, 12],
    [13, 14],
  ],
  answer: [
    [0, 2],
    [3, 5],
    [6, 8],
    [9, 11],
    [12, 14],
    [15, 17],
    [18, 20],
    [21, 22],
    [23, 25],
    [26, 29],
  ],
  payoff: [
    [0, 2],
    [3, 5],
    [6, 8],
    [9, 10],
    [11, 13],
    [14, 15],
    [16, 17],
    [18, 20],
    [21, 24],
  ],
  closing: [
    [0, 3],
    [4, 5],
    [6, 9],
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
 * (red text + pale-red highlight/frame) instead of ink/blue. This script makes
 * no wrong/negative claim: every beat is neutral facts, a mechanism or a
 * trade-off, so the set is intentionally empty.
 */
export const NEGATIVE_WORDS: Partial<Record<BeatId, readonly number[]>> = {};
