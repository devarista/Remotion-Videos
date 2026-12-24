import type {BeatId} from './constants';

/**
 * Live caption chunks for the Green Box: inclusive word-index ranges into
 * beat.narration.split(/\s+/). Each chunk is 2–5 words and stays within its
 * beat. The approved script-editable.md (fresh narration, gate hash
 * 9699c27d…) is the source of truth.
 */
export const CAPTION_CHUNKS: Record<BeatId, Array<[number, number]>> = {
  hook: [
    [0, 2],
    [3, 6],
    [7, 10],
    [11, 12],
  ],
  delay1: [
    [0, 3],
    [4, 6],
    [7, 10],
    [11, 14],
    [15, 17],
    [18, 20],
  ],
  delay2: [
    [0, 3],
    [4, 7],
    [8, 11],
    [12, 15],
    [16, 19],
    [20, 23],
  ],
  rehook: [
    [0, 3],
    [4, 7],
    [8, 10],
    [11, 12],
  ],
  answer: [
    [0, 3],
    [4, 7],
    [8, 11],
    [12, 14],
    [15, 18],
    [19, 21],
  ],
  payoff: [
    [0, 3],
    [4, 6],
    [7, 10],
    [11, 13],
    [14, 17],
    [18, 20],
    [21, 24],
  ],
  closing: [
    [0, 3],
    [4, 6],
    [7, 9],
    [10, 12],
  ],
};

/**
 * Optional display overrides for specific word indices: `string` replaces the
 * rendered word; `null` hides the token. Indices follow CAPTION_CHUNKS.
 *
 * delay2: edge-tts merged "30 days" into one timeline token, so cue() indices
 * shift by one from split index 11 onward. These overrides re-map the displayed
 * caption text to the spoken token at each split index (narration unchanged);
 * index 23 hides the trailing duplicate "larger." token.
 */
export const CAPTION_OVERRIDES: Partial<
  Record<BeatId, Record<number, string | null>>
> = {
  delay2: {
    11: '30 days',
    12: 'AI',
    13: 'cards',
    14: 'managed',
    15: '32.7%.',
    16: 'They',
    17: 'also',
    18: 'arrived',
    19: 'about',
    20: '2.6',
    21: 'times',
    22: 'larger.',
    23: null,
  },
};

/**
 * Negative-statement word indices (same indices as CAPTION_CHUNKS) render red:
 * delay1 "slowly." (the wrong belief that reviewers read slowly),
 * rehook "code" (the rejected hypothesis). The spoken word "Wrong"
 * intentionally does not appear in this narration.
 */
export const NEGATIVE_WORDS: Partial<Record<BeatId, readonly number[]>> = {
  delay1: [6],
  rehook: [4],
};
