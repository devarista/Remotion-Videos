import type {BeatId} from './constants';

/**
 * Live caption chunks: inclusive word-index ranges into beat.narration.split(/\s+/).
 * Indices verified against timeline.json tokens (edge-tts merges "195 MB",
 * "9.3 MB", "15.3", "49.7", "1 MB", "Version 0.2.0", "9.26 MB" into single tokens).
 */
export const CAPTION_CHUNKS: Record<BeatId, Array<[number, number]>> = {
  hook: [[0, 2], [3, 5], [6, 8], [9, 10]],
  delay1: [[0, 3], [4, 7], [8, 11], [12, 15], [16, 19], [20, 23], [24, 27]],
  delay2: [
    [0, 3], [4, 7], [8, 11], [12, 15], [16, 19], [20, 23], [24, 27], [28, 31],
    [32, 35], [36, 39], [40, 43], [44, 47], [48, 51], [52, 55], [56, 60],
  ],
  rehook: [[0, 3], [4, 7]],
  answer: [
    [0, 3], [4, 7], [8, 11], [12, 15], [16, 19], [20, 23], [24, 27], [28, 31],
    [32, 35], [36, 39], [40, 43], [44, 47], [48, 51], [52, 55], [56, 59],
    [60, 63], [64, 67], [68, 71], [72, 74],
  ],
  payoff: [
    [0, 3], [4, 7], [8, 11], [12, 15], [16, 19], [20, 23], [24, 27], [28, 31],
    [32, 35], [36, 39], [40, 43], [44, 47], [48, 50],
  ],
  closing: [
    [0, 3], [4, 7], [8, 11], [12, 15], [16, 19], [20, 23], [24, 27], [28, 31],
    [32, 35], [36, 39],
  ],
};

/**
 * Display overrides for merged TTS tokens (see reference captions.ts pattern).
 * `null` hides the token (absorbed into the previous visible word).
 */
export const CAPTION_OVERRIDES: Partial<Record<BeatId, Record<number, string | null>>> = {
  hook: {
    2: '195 MB.',
    3: 'Weavon',
    4: 'weighs',
    5: '9.3 MB.',
    6: 'Is',
    7: 'the',
    8: 'small',
    9: 'one',
    10: 'real?',
  },
  payoff: {
    14: '1 MB',
    15: 'each.',
    16: 'Version 0.2.0',
    17: 'ran',
    18: '15.3x',
    19: null,
    20: 'to',
    21: '49.7x',
    22: null,
    23: 'faster',
    47: '9.26 MB,',
    48: 'stripped',
    49: 'down',
    50: 'small.',
  },
};

/** Negative-statement word indices render in coral. */
export const NEGATIVE_WORDS: Partial<Record<BeatId, readonly number[]>> = {
  hook: [2],
  delay2: [40, 42, 43, 44, 58],
  answer: [22],
};
