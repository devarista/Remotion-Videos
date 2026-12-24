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
import timeline from './timeline.json';
import {VideoSpecProvider} from '../../../src/shared/video';
import type {VideoSpec} from '../../../src/shared/video';
import {easeProgress, enterAt} from '../../../src/shared/motion';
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
  audioSrc: 'videos/linux-7-4-rust-binder-2026-12-26/audio/mix_final.wav',
};

const LIME = '#FF8A3D';
const NEGATIVE = '#EA868E';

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
  color: i % 3 === 0 ? '#C9855B' : '#FFFFFF',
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
 * - Past words #D8D8D8, future words #A3A3A3, active word lime bold 800
 *   scaled 1.12 with an underline sweep (enterAt on the active word's cue).
 * - Negative words (NEGATIVE_WORDS) render #EA868E when active or past
 *   (instead of lime/grey); the active negative word's underline is red too.
 * - Chunk settles in with enterAt opacity/translateY(6px) on chunk start.
 */
const normToken = (s: string): string => s.toLowerCase().replace(/[^a-z0-9]/g, '');

/**
 * Maps each NARRATION token index to its TTS word index in timeline.words.
 * edge-tts merges some words into one timeline token (e.g. "17 years",
 * "since 2009") and cue(beat, i) indexes TTS tokens directly — without this
 * map the captions on those beats slip a word early ("why" highlighted on
 * "replace", etc). Greedy char-count alignment; 1:1 everywhere else.
 */
const narrationToTts = (beatId: string, tokens: string[]): number[] => {
  const tts = timeline.words.filter((w) => w.segment === beatId);
  const map: number[] = [];
  let j = 0;
  let consumed = 0;
  for (let i = 0; i < tokens.length; i++) {
    if (j >= tts.length) {
      map.push(Math.max(0, tts.length - 1));
      continue;
    }
    map.push(j);
    consumed += normToken(tokens[i]).length;
    if (consumed >= normToken(tts[j].text).length) {
      j++;
      consumed = 0;
    }
  }
  return map;
};

const BeatCaptions: FC<{beatIndex: number}> = ({beatIndex}) => {
  const frame = useCurrentFrame();
  const beat = BEATS[beatIndex];
  const tokens = beat.narration.split(/\s+/);
  const chunks = CAPTION_CHUNKS[beat.id];
  const overrides = CAPTION_OVERRIDES[beat.id] ?? {};
  const negatives: readonly number[] = NEGATIVE_WORDS[beat.id] ?? [];
  const ttsMap = narrationToTts(beat.id, tokens);
  const nCue = (i: number): number =>
    cue(beat.id, ttsMap[Math.min(Math.max(i, 0), ttsMap.length - 1)] ?? i);

  let active = -1;
  for (let i = 0; i < tokens.length; i++) {
    if (nCue(i) <= frame) {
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
  const chunkStartFrame = nCue(start);
  const enter = enterAt(frame, chunkStartFrame, 9);

  // A hidden word (override null) keeps the previous visible word active.
  let activeVisible = active;
  while (activeVisible >= start && overrides[activeVisible] === null) {
    activeVisible--;
  }
  const underlineP = enterAt(frame, nCue(activeVisible), 8);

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
          columnGap: 0,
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
                    : '#A3A3A3';
            return (
              // Outer token box keeps 12px of clearance per side so the active
              // word's 1.1x scale + 800 weight can never touch its neighbours
              // (the old 14px columnGap gave ~"thousandsof" collisions).
              <span
                key={i}
                style={{
                  display: 'inline-block',
                  position: 'relative',
                  whiteSpace: 'nowrap',
                  padding: '0 12px',
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    color,
                    fontWeight: isActive ? 800 : 600,
                    transform: isActive ? 'scale(1.1)' : 'none',
                    transformOrigin: 'center center',
                  }}
                >
                  {text}
                </span>
                {isActive ? (
                  <span
                    style={{
                      position: 'absolute',
                      left: 12,
                      right: 12,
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
            'radial-gradient(900px 800px at 92% 0%, rgba(255,138,61,0.10), rgba(255,138,61,0) 65%)',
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

/**
 * CRT television power on/off (1s at each end, overlay only — timeline,
 * narration, and audio sync are untouched):
 * - ON (frames 0–29): black void with a bright horizontal line that expands
 *   vertically to full picture (two black bars retreat from center), with a
 *   rolling scan band + flicker; picture fully revealed by ~frame 22.
 * - OFF (final 30 frames): picture collapses into the center line (black
 *   bars close in), line flashes and dies; last frames are pure black.
 */
const TvPowerFx: FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const total = durationInFrames;
  const onP = easeProgress(frame, 2, 20); // 0 -> picture open
  const offStart = total - 30;
  const offP = easeProgress(frame, total - 24, 18); // 0 -> picture closed
  const inOn = frame < 30;
  const inOff = frame >= offStart;
  if (!inOn && !inOff) {
    return null;
  }
  const insetPct = inOn ? (1 - onP) * 50 : offP * 50;
  const flicker = 0.85 + 0.15 * Math.sin(frame * 2.1);
  const lineOpacity = inOn
    ? Math.max(0, 1 - frame / 18) * flicker
    : Math.max(0, Math.min(1, (offP - 0.55) / 0.3)) * flicker * (frame < total - 2 ? 1 : 0);
  const rollY = inOn ? -160 + (frame / 26) * 2240 : 0;
  return (
    <div style={{position: 'absolute', inset: 0, zIndex: 70, pointerEvents: 'none'}}>
      {/* black bars closing/receding from center */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: `${insetPct}%`, backgroundColor: '#000000'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${insetPct}%`, backgroundColor: '#000000'}} />
      {/* CRT collapse line flash */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: '50%',
          height: 4,
          marginTop: -2,
          backgroundColor: '#FFF6E8',
          boxShadow: '0 0 24px 6px rgba(255,246,232,0.75)',
          opacity: lineOpacity,
        }}
      />
      {/* rolling scan band (power-on only) */}
      {inOn ? (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 0,
            height: 170,
            background:
              'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.16) 50%, rgba(255,255,255,0) 100%)',
            transform: `translateY(${rollY}px)`,
            opacity: 1 - onP * 0.5,
          }}
        />
      ) : null}
      {/* scanlines while the set is settling */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(0,0,0,0.20) 0 2px, rgba(0,0,0,0) 2px 5px)',
          opacity: inOn ? 0.5 * (1 - onP) + 0.1 : 0.35,
        }}
      />
    </div>
  );
};

export const Video: FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progress = Math.min(1, frame / Math.max(1, durationInFrames));

  return (
    <VideoSpecProvider spec={SPEC}>
      <AbsoluteFill style={{backgroundColor: '#121212', overflow: 'hidden'}}>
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
              background: 'linear-gradient(90deg, #A3A3A3, #FF8A3D)',
              transform: `scaleX(${progress})`,
              transformOrigin: 'left center',
            }}
          />
        </div>
        <TvPowerFx />
        {/* Mastered VO + SFX bed (-14 LUFS / -1 dBTP); written by mix_audio.py <slug>. */}
        <Audio src={staticFile(SPEC.audioSrc)} />
      </AbsoluteFill>
    </VideoSpecProvider>
  );
};
