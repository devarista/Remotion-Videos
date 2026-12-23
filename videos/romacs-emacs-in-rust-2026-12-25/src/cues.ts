import timeline from './timeline.json';
import type {BeatId} from '../../../src/shared/theme';
import type {CueFn} from '../../../src/shared/video';

/**
 * Word-level cue frames derived from voiceover/words_raw.json (via timeline.json).
 * `cue('delay2', 6)` = local frame inside the Delay 2 <Sequence> where that word starts.
 *
 * Narration indices follow beat.narration.split(/\s+/). edge-tts merges four
 * narration token pairs into single TTS words in this video ("11 seconds",
 * "3:00 A.M.", "1.84 seconds", "3 A.M."), so the stock createCue would shift
 * later cues in those beats by one word. This wrapper aligns narration tokens
 * to TTS words by normalized text: accumulated narration tokens (punctuation
 * stripped, lowercased) are matched greedily against each TTS word, and every
 * token in a merged group shares that TTS word's start frame. Scenes and
 * CaptionTrack both consume this cue().
 */
const norm = (s: string): string => s.toLowerCase().replace(/[^a-z0-9]/g, '');

const buildCue = (): CueFn => {
  const fps = timeline.fps;
  const maps: Partial<Record<BeatId, number[]>> = {};
  for (const beat of timeline.beats) {
    const id = beat.id as BeatId;
    const ttsWords = timeline.words.filter((w) => w.segment === id);
    const ttsFrames = ttsWords.map((w) =>
      Math.max(0, Math.round((w.start - beat.startSec) * fps)),
    );
    const tokens = beat.text.split(/\s+/);
    const frames: number[] = [];
    let t = 0;
    let acc = '';
    for (const token of tokens) {
      acc += norm(token);
      const ttsNorm = t < ttsWords.length ? norm(ttsWords[t].text) : '';
      if (acc === ttsNorm && ttsNorm !== '') {
        frames.push(ttsFrames[t]);
        acc = '';
        t += 1;
      } else if (ttsNorm.startsWith(acc) && acc !== '') {
        // Mid-merge: this token shares the current TTS word's frame.
        frames.push(ttsFrames[Math.min(t, ttsFrames.length - 1)] ?? 0);
      } else {
        // Alignment fallback (should not happen): sequential mapping.
        frames.push(ttsFrames[Math.min(t, ttsFrames.length - 1)] ?? 0);
        acc = '';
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
