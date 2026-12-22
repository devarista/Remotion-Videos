import timeline from './timeline.json';
import type {Beat, BeatId} from '../../../src/shared/theme';
import {buildBeats} from '../../../src/shared/video';

export * from '../../../src/shared/theme';

/**
 * Green Box headline copy for each beat (short ALL-CAPS display lines).
 * Timing from timeline.json is the single source of truth.
 */
const GREEN_TEXT: Record<BeatId, string> = {
  hook: 'ANDROID: NO REWRITE · 1,000-FOLD DROP',
  delay1: 'OLD ROOMS + NEW WING',
  delay2: '1,000 vs 0.2 PER MILLION',
  rehook: '20% FEWER REVISIONS · 25% LESS REVIEW',
  answer: 'OLD ROOMS = C/C++ · NEW WING = RUST',
  payoff: 'UNDER 20% · 4x LESS ROLLBACK · 1 NEAR-MISS',
  closing: 'WHAT DO YOU THINK?',
};

export const DURATION_IN_FRAMES = timeline.totalFrames;
export const TOTAL_DURATION_SEC = timeline.totalDurationSec;

export const BEATS: Beat[] = buildBeats(timeline, GREEN_TEXT);
