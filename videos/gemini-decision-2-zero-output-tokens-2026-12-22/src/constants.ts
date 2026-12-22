import timeline from './timeline.json';
import type {Beat, BeatId} from '../../../src/shared/theme';
import {buildBeats} from '../../../src/shared/video';

export * from '../../../src/shared/theme';

/**
 * Green Box headline copy for each beat (short ALL-CAPS display lines).
 * Timing from timeline.json is the single source of truth.
 */
const GREEN_TEXT: Record<BeatId, string> = {
  hook: 'ZERO DOLLARS FOR OUTPUT TOKENS',
  delay1: 'EVERYONE SAYS CUT COSTS · THE MISSING CONDITION',
  delay2: 'NORMAL MODELS WRITE · THINKING TOKENS BILLED',
  rehook: '1,000 QUESTIONS · 120–170 MS',
  answer: 'ANSWER SHEET · 0 OUTPUT TOKENS',
  payoff: '$0.10 / 1M IN · $0 OUT · GATEKEEPER',
  closing: 'WHAT DO YOU THINK?',
};

export const DURATION_IN_FRAMES = timeline.totalFrames;
export const TOTAL_DURATION_SEC = timeline.totalDurationSec;

export const BEATS: Beat[] = buildBeats(timeline, GREEN_TEXT);
