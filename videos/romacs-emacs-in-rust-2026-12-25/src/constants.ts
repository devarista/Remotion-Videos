import timeline from './timeline.json';
import type {Beat, BeatId} from '../../../src/shared/theme';
import {buildBeats} from '../../../src/shared/video';

export * from '../../../src/shared/theme';

/**
 * Green Box headline copy for each beat (short ALL-CAPS display lines, \n for
 * explicit line breaks). Replace the scaffold placeholders with the approved
 * video's copy. Timing from timeline.json is the single source of truth.
 */
const GREEN_TEXT: Record<BeatId, string> = {
  hook: 'FROZE 11 SECONDS',
  delay1: '3 A.M. · KEYBOARD DEAD',
  delay2: '181× — ONE BENCHMARK',
  rehook: 'NOW THE FREEZE',
  answer: "SPLIT, DON'T SHARE",
  payoff: 'WINS THE FREEZE. LOSES LOOPS.',
  closing: 'WHAT DO YOU THINK?',
};

export const DURATION_IN_FRAMES = timeline.totalFrames;
export const TOTAL_DURATION_SEC = timeline.totalDurationSec;

export const BEATS: Beat[] = buildBeats(timeline, GREEN_TEXT);
