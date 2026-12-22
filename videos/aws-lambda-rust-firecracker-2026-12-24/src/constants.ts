import timeline from './timeline.json';
import type {Beat, BeatId} from '../../../src/shared/theme';
import {buildBeats} from '../../../src/shared/video';

export * from '../../../src/shared/theme';

/**
 * Green Box headline copy for each beat (short ALL-CAPS display lines, \n for
 * explicit line breaks). Timing from timeline.json is the single source of
 * truth. Story structure: before-after-metric; Delay 1 recipe (user-directed
 * override of the rolled hidden-price-tag): metaphor-seed.
 */
const GREEN_TEXT: Record<BeatId, string> = {
  hook: '125 MS BOOT\nUNDER 5 MIB',
  delay1: 'FAKE OFFICE PC',
  delay2: 'NO FAKE PC HARDWARE\n150 PER SECOND',
  rehook: '15 TRILLION+\nEVERY MONTH',
  answer: 'KVM SPEED\nNO FAKE PC',
  payoff: 'THOUSANDS PER HOST',
  closing: 'WHAT DO YOU THINK?',
};

export const DURATION_IN_FRAMES = timeline.totalFrames;
export const TOTAL_DURATION_SEC = timeline.totalDurationSec;

export const BEATS: Beat[] = buildBeats(timeline, GREEN_TEXT);
