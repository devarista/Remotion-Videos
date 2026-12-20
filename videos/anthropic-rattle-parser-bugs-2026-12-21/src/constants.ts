import timeline from './timeline.json';
import type {Beat, BeatId} from '../../../src/shared/theme';
import {buildBeats} from '../../../src/shared/video';

export * from '../../../src/shared/theme';

/**
 * Green Box headline copy for each beat (short ALL-CAPS display lines).
 * Timing from timeline.json is the single source of truth.
 */
const GREEN_TEXT: Record<BeatId, string> = {
  hook: 'WHY DID IT BREAK IN 2 DAYS?',
  delay1: 'THE WRONG FIX · CODE READER',
  delay2: '3 BUGS · ONE LETTER VS A NUMBER',
  rehook: 'THE NEXT DAY · 0 BAD CODE PASSED',
  answer: 'REFEREE + RULEBOOK',
  payoff: 'THE PROOF DOESN’T COVER EVERYTHING',
  closing: 'WHAT DO YOU THINK?',
};

export const DURATION_IN_FRAMES = timeline.totalFrames;
export const TOTAL_DURATION_SEC = timeline.totalDurationSec;

export const BEATS: Beat[] = buildBeats(timeline, GREEN_TEXT);
