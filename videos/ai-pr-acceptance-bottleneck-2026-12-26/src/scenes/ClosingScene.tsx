import type {FC} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {BEATS} from '../constants';
import {
  headingFontFamily,
  monoFontFamily,
} from '../../../../src/shared/fonts';
import {
  easeProgress,
  enterAt,
  riseStyle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {PhysicalPrCard} from './PhysicalPrCard';

const LIME = '#FF8A3D';
const AMBER = '#C9855B';
const CARD_W = 560;
const CARD_H = Math.round((252 * CARD_W) / 560);

const CLAMP = {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
} as const;

/**
 * CLOSING — the merged physical card exits right in its own lane while the
 * amber queue keeps creeping underneath it; the debate question lands on
 * "bottleneck". Camera: scale push-in over the beat + 10f blur-in.
 * Whole content resolves opacity 1 -> 0.35 over the final 15 frames.
 */
export const ClosingScene: FC = () => {
  const frame = useCurrentFrame();

  const cWhat = cue('closing', 0);
  const cQueue = cue('closing', 6);
  const cBottleneck = cue('closing', 9);

  const beatDur = BEATS[6].durationInFrames;
  const camScale = interpolate(frame, [0, beatDur], [1.02, 1.07], CLAMP);
  const blur = interpolate(frame, [0, 10], [9, 0], CLAMP);

  const promptIn = enterAt(frame, cWhat, 12);
  const questionIn = enterAt(frame, cBottleneck, 14);
  const queueIn = enterAt(frame, cQueue, 10);
  const creep = Math.min(18, Math.max(0, (frame - cQueue) * 0.16));
  const exitP = easeProgress(frame, cBottleneck + 4, 20);
  // After the card scales away, the pill eases down to sit above the queue line.
  const pillDrop = easeProgress(frame, cBottleneck, 22) * 246;

  const resolveStart = Math.max(0, beatDur - 15);
  const resolve = interpolate(frame, [resolveStart, beatDur], [1, 0.35], CLAMP);

  return (
    <AbsoluteFill style={{backgroundColor: 'transparent'}}>
      {/* camera wrapper: slow push-in + rack-focus blur-in */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${camScale})`,
          transformOrigin: 'center center',
          filter: blur > 0.05 ? `blur(${blur}px)` : undefined,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 102,
            right: 102,
            top: 600,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={{opacity: resolve}}>
            <div style={{transform: `translateY(${pillDrop}px)`}}>
            <div style={{...riseStyle(promptIn, 18), textAlign: 'center'}}>
              <span
                style={{
                  display: 'inline-block',
                  fontFamily: monoFontFamily,
                  fontWeight: 700,
                  fontSize: 26,
                  letterSpacing: 3,
                  color: LIME,
                  backgroundColor: 'rgba(255,138,61,0.08)',
                  border: '1.5px solid rgba(255,138,61,0.4)',
                  borderRadius: 999,
                  padding: '10px 24px',
                  whiteSpace: 'nowrap',
                }}
              >
                WHAT DO YOU THINK?
              </span>
            </div>
            </div>

            {/* merged card exits right; queue text creeps beneath it */}
            <div
              style={{
                marginTop: 24,
                position: 'relative',
                height: 272,
                overflow: 'hidden',
                width: '100%',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: 8,
                  width: CARD_W,
                  height: CARD_H,
                  transform: `translateX(-50%) scale(${Math.max(0, 1 - exitP)})`,
                  transformOrigin: 'center center',
                  opacity: 1,
                }}
              >
                <PhysicalPrCard
                  diffProgress={1}
                  owner="attached"
                  state="merged"
                  width={CARD_W}
                />
              </div>
              {/* queue text lives below the lane (moved out — no overlap) */}
            </div>

            <div
              style={{
                marginTop: 16,
                display: 'flex',
                justifyContent: 'center',
                textAlign: 'center',
                gap: 12,
                opacity: queueIn,
                transform: `translateX(${-creep}px)`,
                fontFamily: monoFontFamily,
                fontSize: 20,
                color: AMBER,
                fontWeight: 700,
                letterSpacing: 2,
                whiteSpace: 'nowrap',
              }}
            >
              QUEUE → PR #4822 WAITING · PR #4823 WAITING
            </div>

            <div
              style={{
                ...riseStyle(questionIn, 22),
                textAlign: 'center',
                marginLeft: 'auto',
                marginRight: 'auto',
                marginTop: 20,
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 56,
                lineHeight: '68px',
                color: '#EDEDED',
                maxWidth: 760,
              }}
            >
              Is the queue now the bottleneck,{' '}
              <span style={{color: AMBER}}>or is review?</span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
