import timeline from './timeline.json';
import type {BeatId} from '../../../src/shared/theme';
import {createCue} from '../../../src/shared/video';

const rawCue = createCue(timeline);

/**
 * Word cue frames in narration whitespace-token indices (same indices as
 * CAPTION_CHUNKS and scene cue(...) calls).
 *
 * edge-tts merged Payoff's "in 2025" into one boundary ("in 2025": 25
 * timeline words vs 26 whitespace tokens). Narration tokens 0..8 map 1:1;
 * token 9 ("2025.") shares raw word 8; every later Payoff token shifts one
 * timeline word back (Rust -> 9, 4x -> 13, catch -> 16, CVE -> 24).
 * (audio/cues.json keeps raw timeline indices.)
 */
export const cue = (beat: BeatId, wordIndex: number): number => {
  if (beat === 'payoff') {
    if (wordIndex === 9) {
      return rawCue(beat, 8);
    }
    if (wordIndex >= 10) {
      return rawCue(beat, wordIndex - 1);
    }
  }
  return rawCue(beat, wordIndex);
};
