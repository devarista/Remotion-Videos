import timeline from './timeline.json';
import type {Beat, BeatId} from '../../../src/shared/theme';
import {buildBeats} from '../../../src/shared/video';

export * from '../../../src/shared/theme';

/**
 * Green Box headline copy for each beat (short ALL-CAPS display lines, \n for
 * explicit line breaks). Timing from timeline.json is the single source of truth.
 */
const GREEN_TEXT: Record<BeatId, string> = {
  hook: 'DOUBLE THE PRICE',
  delay1: 'WHAT IF?',
  delay2: '65 VS 59',
  rehook: 'SAME SCORE',
  answer: 'FIRST CLASS',
  payoff: 'PICK THE RIGHT ONE',
  closing: 'WHAT DO YOU THINK?',
};

export const DURATION_IN_FRAMES = timeline.totalFrames;
export const TOTAL_DURATION_SEC = timeline.totalDurationSec;

export const BEATS: Beat[] = buildBeats(timeline, GREEN_TEXT);
