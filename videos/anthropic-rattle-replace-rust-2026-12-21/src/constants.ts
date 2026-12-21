import timeline from './timeline.json';
import type {Beat, BeatId} from '../../../src/shared/theme';
import {buildBeats} from '../../../src/shared/video';

export * from '../../../src/shared/theme';

/**
 * Green Box headline copy for each beat (short ALL-CAPS display lines).
 * Timing from timeline.json is the single source of truth.
 */
const GREEN_TEXT: Record<BeatId, string> = {
  hook: 'RUST IS DEAD? READ THE README',
  delay1: '3 A.M. · API BURNING CPU',
  delay2: '25,000 STARS · RESEARCH PREVIEW',
  rehook: 'MESSAGES API RUNS ON RUST · ~70% LESS CPU',
  answer: 'ROAD CAR + CONCEPT CAR',
  payoff: 'DOESN’T REPLACE RUST',
  closing: 'WHAT DO YOU THINK?',
};

export const DURATION_IN_FRAMES = timeline.totalFrames;
export const TOTAL_DURATION_SEC = timeline.totalDurationSec;

export const BEATS: Beat[] = buildBeats(timeline, GREEN_TEXT);
