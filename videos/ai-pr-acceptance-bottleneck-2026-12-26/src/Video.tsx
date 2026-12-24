import type {FC} from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {BEATS, DURATION_IN_FRAMES} from './constants';
import {CAPTION_CHUNKS, CAPTION_OVERRIDES, NEGATIVE_WORDS} from './captions';
import {cue} from './cues';
import {VideoSpecProvider} from '../../../src/shared/video';
import type {VideoSpec} from '../../../src/shared/video';
import {enterAt} from '../../../src/shared/motion';
import {headingFontFamily} from '../../../src/shared/fonts';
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

/** Per-video runtime data handed to scene components via useVideoSpec(). */
const SPEC: VideoSpec = {
  beats: BEATS,
  totalFrames: DURATION_IN_FRAMES,
  captionChunks: CAPTION_CHUNKS,
  captionOverrides: CAPTION_OVERRIDES,
  negativeWords: NEGATIVE_WORDS,
  cue,
  audioSrc: 'videos/ai-pr-acceptance-bottleneck-2026-12-26/audio/mix_final.wav',
};

/** Deterministic pseudo-random fraction in [0, 1) from a seed (sin hash). */
const frac = (n: number): number => n - Math.floor(n);
const hash01 = (seed: number): number =>
  frac(Math.abs(Math.sin(seed) * 43758.5453));

/**
 * Dust motes: 26 deterministic dots drifting up inside a 480px band at the
 * top of the frame. Position/opacity are precomputed from sin-hash seeds so
 * every render (and every viewer) sees the identical field; per-frame work
 * is a single modular rise + compositor transform only.
 */
const DUST_BAND_H = 480;
const DUST = Array.from({length: 26}, (_, i) => ({
  x: hash01(i * 12.9898 + 78.233) * 1080,
  size: 3 + Math.round(hash01(i * 7.13 + 3.1) * 2),
  speed: 0.35 + hash01(i * 26.651 + 13.7) * 0.9,
  offset: hash01(i * 39.425 + 5.5) * DUST_BAND_H,
  opacity: 0.25 + hash01(i * 17.3 + 9.2) * 0.35,
  amber: i % 3 === 0,
}));

/**
 * Dark-cinematic caption mapping (bottom overlay, no Green Box):
 * - Active split index = last i with cue(beatId, i) <= local frame. cue()
 *   indexes timeline.json words, and CAPTION_OVERRIDES keep split and
 *   timeline indices aligned (each override at split index i carries the
 *   text spoken by timeline token i — e.g. delay2 split 11 shows "30 days",
 *   split 12 shows "AI"), so identity mapping is correct and matches the
 *   shared CaptionTrack timing. The hidden delay2 tail (override null at
 *   split 23) walks back to the last visible word, as in CaptionTrack.
 * - The current chunk is the CAPTION_CHUNKS range containing the active
 *   split index; it mounts with an enterAt settle on its first word's cue.
 * - Negative words (NEGATIVE_WORDS) render #FF6B6B; the active one gets a
 *   red glow underline. Past words dim, future words stay bright.
 */
const BeatCaptions: FC<{beatIndex: number}> = ({beatIndex}) => {
  const frame = useCurrentFrame();
  const beat = BEATS[beatIndex];
  const tokens = beat.narration.split(/\s+/);
  const chunks = CAPTION_CHUNKS[beat.id];
  const overrides = CAPTION_OVERRIDES[beat.id] ?? {};
  const negatives: readonly number[] = NEGATIVE_WORDS[beat.id] ?? [];

  let active = -1;
  for (let i = 0; i < tokens.length; i++) {
    if (cue(beat.id, i) <= frame) {
      active = i;
    }
  }
  if (active < 0) {
    return null;
  }

  let chunkIndex = chunks.findIndex(([a, b]) => active >= a && active <= b);
  if (chunkIndex < 0) {
    chunkIndex = 0;
    for (let c = 0; c < chunks.length; c++) {
      if (chunks[c][0] <= active) {
        chunkIndex = c;
      }
    }
  }
  const [start, end] = chunks[chunkIndex];
  const chunkStartFrame = cue(beat.id, start);
  const enter = enterAt(frame, chunkStartFrame, 9);

  // A hidden word (override null) keeps the previous visible word active.
  let activeVisible = active;
  while (activeVisible >= start && overrides[activeVisible] === null) {
    activeVisible--;
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 90,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: 880,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'baseline',
          columnGap: 18,
          rowGap: 8,
          fontFamily: headingFontFamily,
          fontSize: 44,
          letterSpacing: 0,
          lineHeight: 1.15,
          textAlign: 'center',
          opacity: enter,
          transform: `translateY(${(1 - enter) * 14}px)`,
        }}
      >
        {Array.from({length: end - start + 1}, (_, k) => start + k).map(
          (gi) => {
            const ov = overrides[gi];
            if (ov === null) {
              return null;
            }
            const text = ov ?? tokens[gi];
            const isActive = gi === activeVisible;
            const isPast = gi < active;
            const isNegative = negatives.includes(gi);
            const color = isNegative
              ? isPast && !isActive
                ? 'rgba(255,107,107,0.6)'
                : '#FF6B6B'
              : isActive
                ? '#FFFFFF'
                : isPast
                  ? 'rgba(255,255,255,0.38)'
                  : 'rgba(255,255,255,0.75)';
            return (
              <span
                key={`${chunkIndex}-${gi}`}
                style={{
                  display: 'inline-block',
                  color,
                  fontWeight: isActive ? 700 : 600,
                  transform: isActive ? 'scale(1.14)' : 'none',
                  transformOrigin: 'center center',
                  borderBottom:
                    isActive && isNegative
                      ? '3px solid #FF6B6B'
                      : '3px solid transparent',
                  textShadow:
                    isActive && isNegative
                      ? '0 0 18px rgba(255,107,107,0.55)'
                      : '0 2px 12px rgba(0,0,0,0.45)',
                }}
              >
                {text}
              </span>
            );
          },
        )}
      </div>
    </div>
  );
};

/** Static dark-cinematic backdrop: glows, perspective grid floor, dust. */
const Backdrop: FC<{frame: number}> = ({frame}) => {
  const gridShift = (frame * 0.3) % 44;
  return (
    <>
      {/* Amber glow, top-right (static). */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(900px 800px at 92% 0%, rgba(255,166,66,0.16), rgba(255,166,66,0) 65%)',
        }}
      />
      {/* Blue glow, bottom-left (static). */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(900px 820px at 0% 100%, rgba(59,108,255,0.18), rgba(59,108,255,0) 65%)',
        }}
      />
      {/* Perspective grid floor creeping toward the viewer (bottom third). */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '60%',
          width: 1600,
          height: 760,
          marginLeft: -800,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          transform: `translateY(${-gridShift}px) perspective(600px) rotateX(62deg) scale(2.2)`,
          transformOrigin: '50% 100%',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 38%)',
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 38%)',
        }}
      />
      {/* Rising dust motes (top band, overflow hidden). */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          height: DUST_BAND_H,
          overflow: 'hidden',
        }}
      >
        {DUST.map((dot, i) => {
          const travelled =
            (frame * dot.speed + dot.offset) % DUST_BAND_H;
          const y = DUST_BAND_H - travelled;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: dot.size,
                height: dot.size,
                borderRadius: '50%',
                backgroundColor: dot.amber ? '#FFB35C' : '#FFFFFF',
                opacity: dot.opacity,
                transform: `translate3d(${dot.x}px, ${y}px, 0)`,
              }}
            />
          );
        })}
      </div>
    </>
  );
};

export const Video: FC = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(
    frame,
    [0, DURATION_IN_FRAMES],
    [0, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  return (
    <VideoSpecProvider spec={SPEC}>
      <AbsoluteFill style={{backgroundColor: '#070B16', overflow: 'hidden'}}>
        <Backdrop frame={frame} />
        {BEATS.map((beat, i) => {
          const Component = SCENE_COMPONENTS[i];
          return (
            <Sequence
              key={beat.id}
              from={beat.startFrame}
              durationInFrames={beat.durationInFrames}
            >
              <Component />
              <BeatCaptions beatIndex={i} />
            </Sequence>
          );
        })}
        {/* 3px progress hairline at the very top (blue -> amber). */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 0,
            height: 3,
            zIndex: 60,
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              background: 'linear-gradient(90deg, #5B8CFF, #FFB35C)',
              transform: `scaleX(${progress})`,
              transformOrigin: 'left center',
            }}
          />
        </div>
        {/* Mastered VO + SFX bed (-14 LUFS / -1 dBTP); written by mix_audio.py <slug>. */}
        <Audio src={staticFile(SPEC.audioSrc)} />
      </AbsoluteFill>
    </VideoSpecProvider>
  );
};
