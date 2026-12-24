import type {FC} from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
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
  cue,
  beats: BEATS,
  captionChunks: CAPTION_CHUNKS,
  captionOverrides: CAPTION_OVERRIDES,
  negativeWords: NEGATIVE_WORDS,
  totalFrames: DURATION_IN_FRAMES,
  audioSrc: 'videos/ai-pr-acceptance-bottleneck-2026-12-26/audio/mix_final.wav',
};

const LIME = '#C7FC48';
const NEGATIVE = '#FF5A3C';

const hash01 = (n: number): number => {
  const s = Math.sin(n) * 43758.5453;
  return s - Math.floor(s);
};

/**
 * Dust motes: 26 deterministic dots drifting inside a 480px band at the top
 * of the frame. Position/opacity are precomputed from sin-hash seeds so the
 * render is frame-stable. Each dot translates Y on a wrap cycle:
 * y = (offset + frame * speed) % 480, applied via transform (top: 0).
 */
const DUST_BAND_H = 480;
const DUST = Array.from({length: 26}, (_, i) => ({
  x: hash01(i * 12.9898 + 78.233) * 1080,
  size: 2 + Math.round(hash01(i * 7.13 + 3.1) * 3),
  speed: 0.35 + hash01(i * 26.651 + 13.7) * 0.9,
  offset: hash01(i * 39.425 + 5.5) * DUST_BAND_H,
  opacity: 0.2 + hash01(i * 17.3 + 9.2) * 0.35,
  color: i % 3 === 0 ? '#F5A623' : '#FFFFFF',
}));

/**
 * Top karaoke captions (no Green Box):
 * - Active split index = last i with cue(beatId, i) <= local frame. cue()
 *   indexes timeline.json words, and CAPTION_OVERRIDES keep split and
 *   timeline indices aligned (the delay2 override remaps visible text only),
 *   so this identity timing matches the shared CaptionTrack.
 * - Current chunk only, from CAPTION_CHUNKS[beatId]; renders nothing before
 *   the beat's first word (active < 0). A hidden word (override null) keeps
 *   the previous visible word active and renders no token.
 * - Past words #D8D8D8, future words #9AA3AD, active word lime bold 800
 *   scaled 1.12 with an underline sweep (enterAt on the active word's cue).
 * - Negative words (NEGATIVE_WORDS) render #FF5A3C when active or past
 *   (instead of lime/grey); the active negative word's underline is red too.
 * - Chunk settles in with enterAt opacity/translateY(6px) on chunk start.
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
  const underlineP = enterAt(frame, cue(beat.id, activeVisible), 8);

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 150,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: 880,
          textAlign: 'center',
          fontFamily: headingFontFamily,
          fontSize: 44,
          lineHeight: '52px',
          letterSpacing: 0,
          opacity: enter,
          transform: `translateY(${(1 - enter) * 6}px)`,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          columnGap: 14,
        }}
      >
        {Array.from({length: end - start + 1}, (_, k) => start + k).map(
          (i) => {
            const override = overrides[i];
            if (override === null) {
              return null;
            }
            const text = override ?? tokens[i];
            const isActive = i === activeVisible;
            const isPast = i < activeVisible;
            const isNegative = negatives.includes(i);
            const color =
              isNegative && (isActive || isPast)
                ? NEGATIVE
                : isActive
                  ? LIME
                  : isPast
                    ? '#D8D8D8'
                    : '#9AA3AD';
            return (
              <span
                key={i}
                style={{
                  display: 'inline-block',
                  position: 'relative',
                  color,
                  fontWeight: isActive ? 800 : 600,
                  transform: isActive ? 'scale(1.12)' : 'none',
                  transformOrigin: 'center center',
                }}
              >
                {text}
                {isActive ? (
                  <span
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      bottom: -8,
                      height: 4,
                      borderRadius: 2,
                      backgroundColor: isNegative ? NEGATIVE : LIME,
                      transform: `scaleX(${underlineP})`,
                      transformOrigin: 'left center',
                    }}
                  />
                ) : null}
              </span>
            );
          },
        )}
      </div>
    </div>
  );
};

/** Static near-black backdrop: glows, perspective grid floor, dust. */
const Backdrop: FC = () => {
  const frame = useCurrentFrame();

  return (
    <>
      {/* Amber glow, top-right (static). */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(900px 800px at 92% 0%, rgba(199,252,72,0.10), rgba(199,252,72,0) 65%)',
        }}
      />
      {/* Blue glow, bottom-left (static). */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(900px 820px at 0% 100%, rgba(26,33,43,0.55), rgba(26,33,43,0) 65%)',
        }}
      />
      {/* Perspective grid floor, creeping toward the viewer via transform. */}
      <div
        style={{
          position: 'absolute',
          bottom: -60,
          height: 620,
          width: '140%',
          left: '-20%',
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.13) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.13) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          transformOrigin: 'bottom center',
          transform: `perspective(620px) rotateX(63deg) translateY(${-(frame * 0.35 % 44)}px)`,
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 48%)',
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 48%)',
        }}
      />
      {/* Dust band at the top of the frame. */}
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
          const y = (dot.offset + frame * dot.speed) % DUST_BAND_H;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: dot.x,
                top: 0,
                width: dot.size,
                height: dot.size,
                borderRadius: '50%',
                backgroundColor: dot.color,
                opacity: dot.opacity,
                transform: `translateY(${y}px)`,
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
  const {durationInFrames} = useVideoConfig();
  const progress = Math.min(1, frame / Math.max(1, durationInFrames));

  return (
    <VideoSpecProvider spec={SPEC}>
      <AbsoluteFill style={{backgroundColor: '#06090F', overflow: 'hidden'}}>
        <Backdrop />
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
        {/* Progress hairline. */}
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
              background: 'linear-gradient(90deg, #9AA3AD, #C7FC48)',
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
