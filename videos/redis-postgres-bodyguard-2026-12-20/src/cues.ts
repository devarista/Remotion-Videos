import timeline from './timeline.json';
import {createCue} from '../../../src/shared/video';

/**
 * Word-level cue frames derived from voiceover/words_raw.json (via timeline.json).
 * `cue('delay2', 6)` = local frame inside the Delay 2 <Sequence> where that word starts.
 */
export const cue = createCue(timeline);
