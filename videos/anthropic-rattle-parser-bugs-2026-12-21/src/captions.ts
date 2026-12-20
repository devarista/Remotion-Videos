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
    [5, 6],
    [7, 10],
    [11, 14],
  ],
  delay1: [
    [0, 2],
    [3, 4],
    [5, 8],
    [9, 11],
  ],
  delay2: [
    [0, 2],
    [3, 5],
    [6, 8],
    [9, 11],
    [12, 14],
    [15, 17],
    [18, 20],
    [21, 24],
  ],
  rehook: [
    [0, 2],
    [3, 6],
    [7, 11],
  ],
  answer: [
    [0, 2],
    [3, 6],
    [7, 11],
    [12, 16],
    [17, 19],
    [20, 23],
    [24, 27],
  ],
  payoff: [
    [0, 3],
    [4, 8],
    [9, 11],
    [12, 16],
    [17, 20],
    [21, 22],
  ],
  closing: [
    [0, 3],
    [4, 7],
  ],
};

/**
 * Hook VO quirk: edge-tts returned `2 days` as one word boundary (14 words in
 * timeline vs 15 whitespace tokens). Display tokens 12 + 13 as a single
 * `2 days.` so the selection box tracks it until the `Why?` boundary at 4.20 s.
 */
export const CAPTION_OVERRIDES: Partial<
  Record<BeatId, Record<number, string | null>>
> = {
  hook: {
    12: '2 days.',
    13: null,
  },
};

/**
 * Negative-statement word indices (same indices as CAPTION_CHUNKS): red text,
 * pale-red highlight and red selection frame; they stay red once passed.
 * Hook: "broke". Delay 2: "three bugs" + "caused an error". Rehook: "bugs".
 * Answer: the whole "not that the rulebook … meant." gap clause. Payoff:
 * "doesn't cover everything" + "gap is still unsolved".
 */
export const NEGATIVE_WORDS: Partial<Record<BeatId, readonly number[]>> = {
  hook: [10],
  delay2: [3, 4, 15, 16, 17],
  rehook: [2],
  answer: [20, 21, 22, 23, 24, 25, 26, 27],
  payoff: [6, 7, 8, 12, 13, 14, 15, 16],
};
