import type {BeatId} from './constants';

/**
 * Live caption chunks for the Green Box: inclusive word-index ranges into
 * beat.narration.split(/\s+/). Each chunk is 2–5 words and stays within its
 * beat. Word indices follow the narration tokens (149 total:
 * 12·26·23·16·23·28·21); cue() in ./cues remaps them onto the 145 edge-tts
 * word timings (four merged pairs) so highlighting stays in sync.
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
    [18, 20],
    [21, 23],
    [24, 25],
  ],
  delay2: [
    [0, 2],
    [3, 5],
    [6, 8],
    [9, 11],
    [12, 14],
    [15, 17],
    [18, 20],
    [21, 22],
  ],
  rehook: [
    [0, 2],
    [3, 5],
    [6, 8],
    [9, 11],
    [12, 15],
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
    [24, 27],
  ],
  closing: [
    [0, 2],
    [3, 5],
    [6, 8],
    [9, 11],
    [12, 14],
    [15, 17],
    [18, 20],
  ],
};

/**
 * Optional display overrides for specific word indices: `string` replaces the
 * rendered word; `null` hides the token. Indices follow CAPTION_CHUNKS.
 * No overrides needed: captions keep the spoken words verbatim (House Style
 * v3.13 — marks never appear in captions).
 */
export const CAPTION_OVERRIDES: Partial<
  Record<BeatId, Record<number, string | null>>
> = {};

/**
 * Negative-statement word indices (same indices as CAPTION_CHUNKS) render red:
 * hook "froze"; delay1 "stops answering"; rehook "freeze" (both); payoff
 * "lose"; closing "froze".
 */
export const NEGATIVE_WORDS: Partial<Record<BeatId, readonly number[]>> = {
  hook: [1],
  delay1: [8, 9],
  rehook: [2, 9],
  payoff: [6],
  closing: [11],
};
