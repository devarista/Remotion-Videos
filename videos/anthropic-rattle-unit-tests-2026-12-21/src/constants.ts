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
  hook: 'KILL UNIT TESTS?',
  delay1: 'EVERYONE SAYS · THE GAP',
  delay2: 'RATTLE · DEC 17, 2026',
  rehook: 'THE NEXT DAY · 3 BUGS',
  answer: 'TESTS = SPOT-CHECK · PROOF = EVERY INPUT',
  payoff: 'THE CATCH: WHO CHECKS THE BLUEPRINT?',
  closing: 'WHAT DO YOU THINK?',
};

export const DURATION_IN_FRAMES = timeline.totalFrames;
export const TOTAL_DURATION_SEC = timeline.totalDurationSec;

export const BEATS: Beat[] = buildBeats(timeline, GREEN_TEXT);
