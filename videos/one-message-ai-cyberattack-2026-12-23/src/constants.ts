import timeline from './timeline.json';
import type {Beat, BeatId} from '../../../src/shared/theme';
import {buildBeats} from '../../../src/shared/video';

export * from '../../../src/shared/theme';

/**
 * Green Box headline copy for each beat (short ALL-CAPS display lines).
 * Timing from timeline.json is the single source of truth.
 */
const GREEN_TEXT: Record<BeatId, string> = {
  hook: 'FIREFIGHTER = ARSONIST?',
  delay1: 'ONE MESSAGE → EVERY SYSTEM',
  delay2: '1 WEEK → MINUTES',
  rehook: 'PERMANENT TAX',
  answer: 'DEFENDERS GET IT FIRST',
  payoff: 'BUILD HEARTHS WHILE FIRE BURNS',
  closing: 'WHAT DO YOU THINK?',
};

export const DURATION_IN_FRAMES = timeline.totalFrames;
export const TOTAL_DURATION_SEC = timeline.totalDurationSec;

export const BEATS: Beat[] = buildBeats(timeline, GREEN_TEXT);
