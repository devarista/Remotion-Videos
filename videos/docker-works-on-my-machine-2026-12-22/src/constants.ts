import timeline from './timeline.json';
import type {Beat, BeatId} from '../../../src/shared/theme';
import {buildBeats} from '../../../src/shared/video';

export * from '../../../src/shared/theme';

/**
 * Green Box headline copy for each beat (short ALL-CAPS display lines).
 * Timing from timeline.json is the single source of truth.
 */
const GREEN_TEXT: Record<BeatId, string> = {
  hook: 'DOCKER SHIPPED YOUR LAPTOP',
  delay1: '3 A.M. · STAGING RETURNS 500',
  delay2: 'GLIBC 2.39 vs 2.31 · CONFIG MISSING',
  rehook: 'ONE PIECE STAYS BEHIND: THE KERNEL',
  answer: 'IMAGE = APP + OS + RUNTIME + CONFIG',
  payoff: 'FIXES THE BOX, NOT THE KERNEL OR CPU',
  closing: 'WHAT DO YOU THINK?',
};

export const DURATION_IN_FRAMES = timeline.totalFrames;
export const TOTAL_DURATION_SEC = timeline.totalDurationSec;

export const BEATS: Beat[] = buildBeats(timeline, GREEN_TEXT);
