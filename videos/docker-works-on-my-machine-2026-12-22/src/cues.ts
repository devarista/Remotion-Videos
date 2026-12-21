import timeline from './timeline.json';
import type {BeatId} from '../../../src/shared/theme';
import {createCue} from '../../../src/shared/video';

const rawCue = createCue(timeline);

/**
 * Word cue frames in narration whitespace-token indices (same indices as
 * CAPTION_CHUNKS and scene cue(...) calls).
 *
 * edge-tts returned Delay 1's "3 a.m." as one word boundary (14 timeline
 * words vs 15 whitespace tokens: "It's" "3" "a.m." "Your"...). Collapse
 * tokens 1 + 2 onto the "3 a.m." boundary and shift every later Delay 1 token
 * down one timeline word so captions and scene cues stay word-accurate.
 * (audio/cues.json still uses raw timeline word indices.)
 */
export const cue = (beat: BeatId, wordIndex: number): number => {
  if (beat === 'delay1') {
    if (wordIndex <= 0) {
      return rawCue(beat, 0);
    }
    if (wordIndex <= 2) {
      return rawCue(beat, 1);
    }
    return rawCue(beat, wordIndex - 1);
  }
  return rawCue(beat, wordIndex);
};
