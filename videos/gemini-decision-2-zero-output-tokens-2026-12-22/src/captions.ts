import type {BeatId} from './constants';

/**
 * Live caption chunks for the Green Box: inclusive word-index ranges into
 * beat.narration.split(/\s+/). Each chunk is 2–5 words and stays within its
 * beat. Indices follow the approved script-editable.md narration exactly.
 */
export const CAPTION_CHUNKS: Record<BeatId, Array<[number, number]>> = {
  hook: [
    [0, 3],
    [4, 7],
    [8, 10],
    [11, 12],
    [13, 16],
    [17, 19],
  ],
  delay1: [
    [0, 3],
    [4, 7],
    [8, 10],
    [11, 14],
    [15, 18],
  ],
  delay2: [
    [0, 3],
    [4, 8],
    [9, 10],
    [11, 13],
    [14, 16],
  ],
  rehook: [
    [0, 3],
    [4, 7],
    [8, 12],
  ],
  answer: [
    [0, 3],
    [4, 7],
    [8, 11],
    [12, 14],
    [15, 18],
    [19, 20],
    [21, 22],
    [23, 25],
  ],
  payoff: [
    [0, 3],
    [4, 6],
    [7, 9],
    [10, 12],
    [13, 15],
    [16, 19],
  ],
  closing: [
    [0, 3],
    [4, 6],
    [7, 10],
  ],
};

/**
 * Display overrides keyed by narration-token index. None needed for the
 * approved script: captions read narration whitespace tokens directly.
 */
export const CAPTION_OVERRIDES: Partial<
  Record<BeatId, Record<number, string | null>>
> = {};

/**
 * Negative-statement word indices (same indices as CAPTION_CHUNKS): the
 * wrong "free-tier promo" belief, the per-word billing gap, and the paid
 * thinking-token / expensive reasoning-model bills. Rendered red.
 */
export const NEGATIVE_WORDS: Partial<Record<BeatId, readonly number[]>> = {
  hook: [18, 19], // "free-tier promo"
  delay1: [15, 16, 17, 18], // "pay per generated word"
  delay2: [13, 14, 15], // "bill thinking tokens"
  payoff: [17, 18, 19], // "expensive reasoning models"
};
