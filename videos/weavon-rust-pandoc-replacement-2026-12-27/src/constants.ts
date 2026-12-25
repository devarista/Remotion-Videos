import timeline from './timeline.json';
import type {Beat, BeatId} from '../../../src/shared/theme';
import {buildBeats} from '../../../src/shared/video';

export type {BeatId} from '../../../src/shared/theme';

/**
 * Green Box headline copy for each beat (short ALL-CAPS display lines).
 * LinearB v3.1 format renders top karaoke captions; GREEN_TEXT kept for spec parity.
 * Timing from timeline.json is the single source of truth.
 */
const GREEN_TEXT: Record<BeatId, string> = {
  hook: '195 MB vs 9.3 MB',
  delay1: 'ONE FILE IN. PDF OUT.',
  delay2: '65,891 OF 65,937 TESTS',
  rehook: 'WHERE IS TEX?',
  answer: 'PDF BY ITSELF. NO TEX.',
  payoff: '15.3x–49.7x FASTER',
  closing: 'IS THE SMALL ONE REAL?',
};

/** Local LinearB palette (Charcoal & Ember) — mirrors the reference video. */
export const COLORS = {
  ground: '#121212',
  surface: '#1E1E1E',
  surfaceHi: '#26262A',
  accent: '#FF8A3D',
  negative: '#EA868E',
  copper: '#C9855B',
  text: '#EDEDED',
  muted: '#A3A3A3',
} as const;

export const DURATION_IN_FRAMES = timeline.totalFrames;
export const TOTAL_DURATION_SEC = timeline.totalDurationSec;

export const BEATS: Beat[] = buildBeats(timeline, GREEN_TEXT);
