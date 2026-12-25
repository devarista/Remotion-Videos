import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {monoFontFamily} from '../../../../src/shared/fonts';
import {easeProgress, enterAt} from '../../../../src/shared/motion';
import {BEATS, COLORS} from '../constants';
import {cue} from '../cues';
import {HERO_GEOMETRY, HeroBinarySlab} from './HeroBinarySlab';

/**
 * CLOSING — loop-resolve. Bookend echo of frame 0: the fat 195 MB ghost
 * (opacity .22) behind the slim ember slab, ringed at word 4. Copper
 * provenance lines land, then the SWAP TODAY / WAIT FOR TESTS ticks with
 * an underline sweep; the last 15 frames resolve opacity toward .35.
 */
export const ClosingScene: FC = () => {
  const frame = useCurrentFrame();
  const beatDuration = BEATS[6].durationInFrames;
  const cameraScale = 1.02 + 0.05 * easeProgress(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const c0 = cue('closing', 0);
  const c4 = cue('closing', 4);
  const c9 = cue('closing', 9);
  const c20 = cue('closing', 20);
  const c27 = cue('closing', 27);
  const c33 = cue('closing', 33);

  const promptIn = enterAt(frame, c0, 10);
  const ringP = easeProgress(frame, c4, Math.max(6, cue('closing', 8) - c4));
  const testsIn = enterAt(frame, c9, 12);
  const shiftIn = enterAt(frame, c20, 12);
  const swapIn = enterAt(frame, c27, 10);
  const waitIn = enterAt(frame, c33, 10);
  const sweep1 = easeProgress(frame, c27, 14);
  const sweep2 = easeProgress(frame, c33, 14);
  const resolve = 1 - 0.65 * easeProgress(frame, beatDuration - 15, 15);

  const fat = HERO_GEOMETRY.fat;
  const slim = HERO_GEOMETRY.slim;

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${cameraScale})`,
          filter: `blur(${cameraBlur}px)`,
          opacity: resolve,
        }}
      >
        {/* Fat ghost — frame-0 bookend. */}
        <div style={{position: 'absolute', left: fat.x, top: fat.y, opacity: 0.22}}>
          <HeroBinarySlab
            state="fat"
            width={fat.w}
            label="pandoc"
            sizeChip="195 MB"
            tone="coral"
            lineProgress={0.8}
            showCursor={false}
          />
        </div>

        {/* Prompt line. */}
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 700,
            fontFamily: monoFontFamily,
            fontSize: 24,
            fontWeight: 700,
            color: COLORS.accent,
            opacity: promptIn,
          }}
        >
          {'> weavon — is the small one real?'}
        </div>

        {/* Slim hero slab + ember ring stroke (word 4). */}
        <div style={{position: 'absolute', left: slim.x, top: slim.y}}>
          <HeroBinarySlab
            state="resolve"
            width={slim.w}
            label="weavon"
            sizeChip="9.3 MB"
            tone="ember"
            compact
            lineProgress={enterAt(frame, c0, 16)}
          />
          <svg
            width={slim.w + 48}
            height={190}
            viewBox={`0 0 ${slim.w + 48} 190`}
            style={{position: 'absolute', left: -24, top: -26, overflow: 'visible'}}
          >
            <rect
              x={4}
              y={4}
              width={slim.w + 40}
              height={182}
              rx={26}
              fill="none"
              stroke={COLORS.accent}
              strokeWidth={3}
              pathLength={100}
              strokeDasharray={100}
              strokeDashoffset={100 * (1 - ringP)}
            />
          </svg>
        </div>

        {/* Copper provenance lines. */}
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 1320,
            width: 690,
            fontFamily: monoFontFamily,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 2,
            color: COLORS.copper,
            opacity: testsIn,
          }}
        >
          {"TEAM'S OWN TESTS · ONE MAC"}
        </div>
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 1360,
            fontFamily: monoFontFamily,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 2,
            color: COLORS.copper,
            opacity: shiftIn,
          }}
        >
          NUMBERS SHIFTED
        </div>

        {/* Verdict ticks with underline sweep. */}
        <div style={{position: 'absolute', left: 140, top: 1410, display: 'flex', gap: 28}}>
          {(
            [
              {text: 'SWAP TODAY', p: swapIn, sweep: sweep1},
              {text: 'WAIT FOR TESTS', p: waitIn, sweep: sweep2},
            ] as const
          ).map((t) => (
            <div key={t.text} style={{opacity: t.p}}>
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  color: COLORS.accent,
                }}
              >
                {'✓ '}
                {t.text}
              </span>
              <div
                style={{
                  height: 3,
                  marginTop: 6,
                  backgroundColor: COLORS.accent,
                  transform: `scaleX(${t.sweep})`,
                  transformOrigin: 'left center',
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
