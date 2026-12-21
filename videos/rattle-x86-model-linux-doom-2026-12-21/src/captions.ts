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
    [11, 13],
  ],
  delay1: [
    [0, 3],
    [4, 7],
    [8, 10],
    [11, 13],
  ],
  delay2: [
    [0, 3],
    [4, 6],
    [7, 8],
    [9, 12],
    [13, 15],
    [16, 19],
    [20, 22],
  ],
  rehook: [
    [0, 3],
    [4, 5],
    [6, 9],
    [10, 12],
    [13, 13],
    [14, 15],
  ],
  answer: [
    [0, 3],
    [4, 6],
    [7, 10],
    [11, 14],
    [15, 18],
    [19, 21],
    [22, 24],
    [25, 28],
  ],
  payoff: [
    [0, 3],
    [4, 5],
    [6, 9],
    [10, 12],
    [13, 15],
    [16, 17],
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
 * All 124 edge-tts boundaries matched the approved whitespace tokens 1:1, so
 * no overrides are needed.
 */
export const CAPTION_OVERRIDES: Partial<
  Record<BeatId, Record<number, string | null>>
> = {};

/**
 * Negative-statement word indices (same indices as CAPTION_CHUNKS): words that
 * state the gap, limitation or warning render red (red text + pale-red
 * highlight/frame) instead of ink/blue.
 * delay1 `doesn't` (proof doesn't remove trust) · rehook `not proved.` ·
 * answer `can't prove` · payoff `not for production.` · closing `trust moved around?`.
 */
export const NEGATIVE_WORDS: Partial<Record<BeatId, readonly number[]>> = {
  delay1: [5],
  rehook: [14, 15],
  answer: [16, 17],
  payoff: [15, 16, 17],
  closing: [7, 8, 9],
};
