import type {BeatId} from './constants';

/**
 * Live caption chunks for the Green Box: inclusive word-index ranges into
 * beat.narration.split(/\s+/). Each chunk is 2–3 words and stays within its
 * beat. Indices follow the approved narration in script-editable.md (TTS
 * merges "since 2009" / "17 years" in delay2/rehook; shared CaptionTrack
 * maps timings onto narration tokens).
 *
 * Rebuilt for the revised narration (hash f009c744): hook 12, delay1 25,
 * delay2 24, rehook 8, answer 32, payoff 35, closing 16 words.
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
    [6, 8],
    [9, 11],
    [12, 14],
    [15, 17],
    [18, 19],
    [20, 22],
    [23, 24],
  ],
  delay2: [
    [0, 2],
    [3, 5],
    [6, 8],
    [9, 11],
    [12, 14],
    [15, 17],
    [18, 20],
    [21, 23],
  ],
  rehook: [
    [0, 1],
    [2, 4],
    [5, 7],
  ],
  answer: [
    [0, 2],
    [3, 5],
    [6, 7],
    [8, 10],
    [11, 13],
    [14, 16],
    [17, 19],
    [20, 22],
    [23, 25],
    [26, 28],
    [29, 31],
  ],
  payoff: [
    [0, 2],
    [3, 5],
    [6, 8],
    [9, 11],
    [12, 14],
    [15, 17],
    [18, 20],
    [21, 23],
    [24, 26],
    [27, 29],
    [30, 32],
    [33, 34],
  ],
  closing: [
    [0, 2],
    [3, 5],
    [6, 8],
    [9, 11],
    [12, 13],
    [14, 15],
  ],
};

/**
 * Optional display overrides for specific word indices: `string` replaces the
 * rendered word; `null` hides the token. Indices follow CAPTION_CHUNKS.
 * None needed: numbers/versions (6.18, 76%, 2.1) render as spoken.
 */
export const CAPTION_OVERRIDES: Partial<
  Record<BeatId, Record<number, string | null>>
> = {};

/**
 * Negative-statement word indices (same indices as CAPTION_CHUNKS): the old
 * way's "crashes" (answer idx 7) and the past 76% memory-bug share
 * (payoff idx 10) render red (red text + pale-red highlight/frame) instead
 * of ink/blue.
 */
export const NEGATIVE_WORDS: Partial<Record<BeatId, readonly number[]>> = {
  answer: [7],
  payoff: [10],
};
