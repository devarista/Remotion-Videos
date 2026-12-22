import timeline from './timeline.json';
import type {BeatId} from '../../../src/shared/theme';
import {createCue} from '../../../src/shared/video';

const rawCue = createCue(timeline);

/**
 * Word cue frames in narration whitespace-token indices (same indices as
 * CAPTION_CHUNKS and scene cue(...) calls).
 *
 * edge-tts returned Answer's "yes/no," as three boundaries ("yes" "/" "no":
 * 28 timeline words vs 26 whitespace tokens). Token 21 ("yes/no,") uses the
 * "yes" boundary; every later Answer token shifts forward two timeline words
 * (multiple-choice -> 24, or -> 25, rubric -> 26, probabilities -> 27) so
 * captions and scene cues stay word-accurate.
 * (audio/cues.json still uses raw timeline word indices.)
 */
export const cue = (beat: BeatId, wordIndex: number): number => {
  if (beat === 'answer' && wordIndex >= 22) {
    return rawCue(beat, wordIndex + 2);
  }
  return rawCue(beat, wordIndex);
};
