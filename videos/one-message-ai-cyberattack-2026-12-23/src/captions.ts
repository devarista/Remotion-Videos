import type {BeatId} from './constants';

/**
 * Live caption chunks for the Green Box: inclusive word-index ranges into
 * beat.narration.split(/\s+/). Each chunk is 2–5 words and stays within its
 * beat. Indices follow the approved script-editable.md narration exactly
 * (129 words, matching timeline.json).
 */
export const CAPTION_CHUNKS: Record<BeatId, Array<[number, number]>> = {
  hook: [
    [0, 2],
    [3, 4],
    [5, 8],
    [9, 11],
  ],
  delay1: [
    [0, 2],
    [3, 6],
    [7, 10],
    [11, 13],
    [14, 15],
  ],
  delay2: [
    [0, 2],
    [3, 6],
    [7, 10],
    [11, 15],
    [16, 19],
    [20, 24],
    [25, 27],
  ],
  rehook: [
    [0, 2],
    [3, 5],
    [6, 7],
    [8, 10],
  ],
  answer: [
    [0, 3],
    [4, 5],
    [6, 7],
    [8, 11],
    [12, 14],
    [15, 18],
    [19, 21],
    [22, 24],
  ],
  payoff: [
    [0, 3],
    [4, 7],
    [8, 12],
    [13, 15],
    [16, 20],
    [21, 25],
  ],
  closing: [
    [0, 3],
    [4, 6],
    [7, 10],
  ],
};

/**
 * Display overrides: touch up scan-friendly forms without touching narration.
 * None needed for this video (all spoken tokens scan cleanly).
 */
export const CAPTION_OVERRIDES: Partial<
  Record<BeatId, Record<number, string | null>>
> = {};

/**
 * Negative-statement word indices (same indices as CAPTION_CHUNKS): red text,
 * pale-red highlight and red selection frame; they stay red once passed.
 * Hook "arsonists" (11); Delay 2 "minutes" (15) + "One flaw" (16,17);
 * Rehook "permanent tax" (6,7); Answer the non-compute pricing contrast
 * ("not token profit" 22–24 is a real contrast, kept red-mapped: profit is the harm);
 * Payoff "attackers keep the edge" (22–25).
 */
export const NEGATIVE_WORDS: Partial<Record<BeatId, readonly number[]>> = {
  hook: [11],
  delay2: [15, 16, 17],
  rehook: [6, 7],
  answer: [22, 23, 24],
  payoff: [22, 23, 24, 25],
};
