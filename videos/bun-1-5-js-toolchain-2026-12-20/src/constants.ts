import timeline from './timeline.json';
import type {Beat, BeatId} from '../../../src/shared/theme';
import {buildBeats} from '../../../src/shared/video';

export * from '../../../src/shared/theme';

/**
 * Green Box headline copy for each beat (short ALL-CAPS display lines, \n for
 * explicit line breaks). Timing from timeline.json is the single source of truth.
 */
const GREEN_TEXT: Record<BeatId, string> = {
  hook: 'BUN 1.5 · ONE BINARY',
  delay1: 'ONE REAL APP: CLAUDE CODE',
  delay2: 'THE BENCHMARKS',
  rehook: 'WHAT HAPPENS TO TYPES',
  answer: 'JIT COOKS TO ORDER · AOT PREPS AHEAD',
  payoff: 'WHEN TO SHIP COMPILED',
  closing: 'WHAT DO YOU THINK?',
};

export const DURATION_IN_FRAMES = timeline.totalFrames;
export const TOTAL_DURATION_SEC = timeline.totalDurationSec;

export const BEATS: Beat[] = buildBeats(timeline, GREEN_TEXT);
