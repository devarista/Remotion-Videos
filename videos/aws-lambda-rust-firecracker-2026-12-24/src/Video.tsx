import type {FC} from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {BEATS, COLORS, DURATION_IN_FRAMES} from './constants';
import {CAPTION_CHUNKS, CAPTION_OVERRIDES, NEGATIVE_WORDS} from './captions';
import {cue} from './cues';
import {MANIM_CLIPS} from './manim';
import {VideoSpecProvider} from '../../../src/shared/video';
import type {VideoSpec} from '../../../src/shared/video';
import {AnswerScene} from './scenes/AnswerScene';
import {ClosingScene} from './scenes/ClosingScene';
import {Delay1Scene} from './scenes/Delay1Scene';
import {Delay2Scene} from './scenes/Delay2Scene';
import {HookScene} from './scenes/HookScene';
import {PayoffScene} from './scenes/PayoffScene';
import {RehookScene} from './scenes/RehookScene';

const SCENE_COMPONENTS = [
  HookScene,
  Delay1Scene,
  Delay2Scene,
  RehookScene,
  AnswerScene,
  PayoffScene,
  ClosingScene,
];

/** Per-video runtime data handed to shared components (Layout, CaptionTrack). */
const SPEC: VideoSpec = {
  beats: BEATS,
  totalFrames: DURATION_IN_FRAMES,
  captionChunks: CAPTION_CHUNKS,
  captionOverrides: CAPTION_OVERRIDES,
  negativeWords: NEGATIVE_WORDS,
  cue,
  audioSrc: 'videos/aws-lambda-rust-firecracker-2026-12-24/audio/mix_final.wav',
  // Manim chart clips (scripts/manim_render.py ${'aws-lambda-rust-firecracker-2026-12-24'}); safe to leave
  // empty until the first render — ManimClip only resolves ids present here.
  manimClips: MANIM_CLIPS,
};

export const Video: FC = () => {
  const frame = useCurrentFrame();

  // Fine graph-paper grid (44px, deterministic drift, cream paper).
  const gridX = (frame * 0.22) % 44;
  const gridY = (frame * 0.11) % 44;

  return (
    <VideoSpecProvider spec={SPEC}>
      <AbsoluteFill style={{backgroundColor: COLORS.canvas, overflow: 'hidden'}}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(${COLORS.grid} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.grid} 1px, transparent 1px)`,
            backgroundSize: '44px 44px',
            backgroundPosition: `${gridX}px ${gridY}px`,
          }}
        />
        {BEATS.map((beat, i) => {
          const Component = SCENE_COMPONENTS[i];
          return (
            <Sequence
              key={beat.id}
              from={beat.startFrame}
              durationInFrames={beat.durationInFrames}
            >
              <Component />
            </Sequence>
          );
        })}
        {/* Mastered VO + SFX bed (-14 LUFS / -1 dBTP); written by mix_audio.py <slug>. */}
        <Audio src={staticFile(SPEC.audioSrc)} />
      </AbsoluteFill>
    </VideoSpecProvider>
  );
};
