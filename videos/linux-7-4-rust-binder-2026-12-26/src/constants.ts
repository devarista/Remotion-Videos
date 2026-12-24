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
  hook: 'THOUSANDS OF LINES.\nDELETED.',
  delay1: 'DIFFERENT JOBS.',
  delay2: 'BINDER SINCE 2009',
  rehook: 'WHY 17 YEARS?',
  answer: 'RUST BLOCKS THE BUG',
  payoff: '76% TO UNDER 20%',
  closing: 'RUST-ONLY BINDER',
};

export const DURATION_IN_FRAMES = timeline.totalFrames;
export const TOTAL_DURATION_SEC = timeline.totalDurationSec;

export const BEATS: Beat[] = buildBeats(timeline, GREEN_TEXT);
