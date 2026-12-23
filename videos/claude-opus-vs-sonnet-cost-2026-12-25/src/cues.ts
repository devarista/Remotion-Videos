import timeline from './timeline.json';
import type {BeatId} from '../../../src/shared/theme';
import type {CueFn} from '../../../src/shared/video';

/**
 * Word-level cue frames derived from voiceover/words_raw.json (via timeline.json).
 * `cue('delay2', 6)` = local frame inside the Delay 2 <Sequence> where that word starts.
 *
 * Narration indices follow beat.narration.split(/\s+/), which includes three
 * standalone em-dash tokens that edge-tts never speaks. The stock createCue
 * would shift every post-dash cue by one word, so this wrapper remaps
 * narration indices onto TTS word frames (a dash token maps to the next
 * spoken word's frame). Scenes and CaptionTrack both consume this cue().
 */
const PUNCT_ONLY = /^[—–\-]+$/;

const buildCue = (): CueFn => {
  const fps = timeline.fps;
  const maps: Partial<Record<BeatId, number[]>> = {};
  for (const beat of timeline.beats) {
    const id = beat.id as BeatId;
    const ttsFrames = timeline.words
      .filter((w) => w.segment === id)
      .map((w) => Math.max(0, Math.round((w.start - beat.startSec) * fps)));
    const tokens = beat.text.split(/\s+/);
    const frames: number[] = [];
    let t = 0;
    for (const token of tokens) {
      if (PUNCT_ONLY.test(token)) {
        frames.push(ttsFrames[Math.min(t, ttsFrames.length - 1)] ?? 0);
      } else {
        frames.push(ttsFrames[Math.min(t, ttsFrames.length - 1)] ?? 0);
        t += 1;
      }
    }
    maps[id] = frames;
  }
  return (beatId, wordIndex) => {
    const frames = maps[beatId];
    if (!frames || wordIndex < 0) return 0;
    return frames[Math.min(wordIndex, frames.length - 1)] ?? 0;
  };
};

export const cue: CueFn = buildCue();
