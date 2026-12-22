import type {FC} from 'react';
import {OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {BeatId} from '../theme';
import type {ManimClipsManifest} from '../video';
import {useVideoSpec} from '../video';
import {SceneCard} from './SceneKit';
import {enterAt} from '../motion';

interface ManimClipProps {
  /** Clip id declared in videos/<slug>/manim/spec.json. */
  clipId: string;
  /** Beat this clip tells (drives the window title + reveal cue). */
  beat: BeatId;
  /** Scene-local frame where the window + clip start (usually cue(beat, word)). */
  startFrame?: number;
  /** macOS window title (defaults to the clip id). */
  title?: string;
  /** Vertical room for the chart inside the window (inner px). */
  height?: number;
  /** Manifest + duration lookup override (defaults to the video's spec clips). */
  manifest?: ManimClipsManifest;
  /**
   * When true, render the video bare (no nested SceneCard) so the clip can
   * sit inside a scene's own card/block. Defaults key off `frameless` —
   * pass `frameless` to embed without double chrome/clipping.
   */
  frameless?: boolean;
}

/**
 * Embeds a pre-rendered Manim chart clip (scripts/manim_render.py) inside
 * the House Style macOS window card. The clip starts at `startFrame`
 * (pass cue(beat, wordIndex) from the voiceover timeline) and loops its
 * final hold frame if `startFrame` + clip frames overruns the beat.
 *
 * Clips are transparent 1080x1920 MP4s published to
 * public/videos/<slug>/manim/<clipId>.mp4. Black text on transparent
 * renders as ink on the white card — no alpha compositing surprise.
 */
export const ManimClip: FC<ManimClipProps> = ({
  clipId,
  beat,
  startFrame = 0,
  title,
  height = 520,
  manifest,
  frameless = false,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const spec = useVideoSpec();
  const entry = manifest?.clips[clipId] ?? spec.manimClips?.clips[clipId];
  if (!entry) {
    throw new Error(
      `ManimClip: clip "${clipId}" is not in manim/clips.json. Run \`python scripts/manim_render.py ${manifest?.slug ?? '<slug>'}\` after approval.`,
    );
  }
  const play = enterAt(frame, startFrame, 14);
  const clipFrames = Math.round(entry.durationSec * fps);
  const local = Math.max(0, frame - startFrame);
  const videoFrame = Math.min(local, clipFrames - 1);
  if (frameless) {
    return (
      <div style={{width: '100%', height, position: 'relative', opacity: play}}>
        <OffthreadVideo
          src={staticFile(entry.src)}
          startFrom={videoFrame}
          style={{width: '100%', height: '100%', objectFit: 'contain'}}
        />
      </div>
    );
  }
  return (
    <SceneCard
      title={title ?? clipId}
      reveal={[{at: startFrame, bottom: height + 56}]}
      style={{opacity: play}}
      contentStyle={{padding: 18}}
    >
      <div
        style={{
          width: '100%',
          height,
          position: 'relative',
        }}
      >
        <OffthreadVideo
          src={staticFile(entry.src)}
          startFrom={videoFrame}
          style={{width: '100%', height: '100%', objectFit: 'contain'}}
        />
        <span style={{position: 'absolute', width: 1, height: 1, opacity: 0, overflow: 'hidden'}} aria-hidden />
      </div>
    </SceneCard>
  );
};
