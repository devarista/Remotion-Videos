import type {BeatId} from './constants';

/**
 * Live caption chunks for the Green Box: inclusive word-index ranges into
 * beat.narration.split(/\s+/). Each chunk is 2–5 words and stays within its
 * beat. The approved script-editable.md is the source of truth.
 *
 * The narration contains three standalone em-dash tokens (delay2 idx 18,
 * rehook idx 7, payoff idx 12); CAPTION_OVERRIDES hides them (null) so the
 * captions read as clean spoken words. cue() in ./cues remaps narration
 * indices to TTS word frames so highlighting stays in sync after a dash.
 */
export const CAPTION_CHUNKS: Record<BeatId, Array<[number, number]>> = {
  hook: [
    [0, 2],
    [3, 5],
    [6, 7],
    [8, 9],
  ],
  delay1: [
    [0, 2],
    [3, 5],
    [6, 8],
    [9, 11],
    [12, 14],
    [15, 17],
  ],
  delay2: [
    [0, 3],
    [4, 7],
    [8, 11],
    [12, 14],
    [15, 17],
    [18, 20],
    [21, 23],
    [24, 27],
  ],
  rehook: [
    [0, 3],
    [4, 6],
    [7, 9],
    [10, 12],
  ],
  answer: [
    [0, 3],
    [4, 6],
    [7, 10],
    [11, 14],
    [15, 17],
    [18, 19],
  ],
  payoff: [
    [0, 2],
    [3, 5],
    [6, 8],
    [9, 11],
    [12, 15],
    [16, 18],
    [19, 22],
    [23, 25],
    [26, 28],
    [29, 30],
  ],
  closing: [
    [0, 3],
    [4, 6],
    [7, 9],
    [10, 13],
    [14, 17],
  ],
};

/**
 * Optional display overrides for specific word indices: `string` replaces the
 * rendered word; `null` hides the token. Indices follow CAPTION_CHUNKS.
 * Standalone em-dash tokens are hidden so captions keep only spoken words.
 */
export const CAPTION_OVERRIDES: Partial<
  Record<BeatId, Record<number, string | null>>
> = {
  delay2: {18: null},
  rehook: {7: null},
  payoff: {12: null},
};

/**
 * Negative-statement word indices (same indices as CAPTION_CHUNKS) render red
 * (red text + pale-red highlight/frame) instead of ink/blue:
 * hook "double"; delay1 "wastes … money?"; delay2 "twice … much";
 * answer "Double … price."; closing "overpaying".
 */
export const NEGATIVE_WORDS: Partial<Record<BeatId, readonly number[]>> = {
  hook: [2],
  delay1: [15, 17],
  delay2: [15, 17],
  answer: [4, 6],
  closing: [6],
};
