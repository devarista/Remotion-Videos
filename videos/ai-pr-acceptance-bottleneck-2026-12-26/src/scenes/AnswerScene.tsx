import type {FC} from 'react';
import {User} from '@phosphor-icons/react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  easeProgress,
  enterAt,
  riseStyle,
  springPop,
} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
import {cue} from '../cues';
import {PhysicalPrCard} from './PhysicalPrCard';

const LIME = '#C7FC48';
const INK = '#E8EAE8';

const CARD_W = 520;
const CARD_H = (252 * CARD_W) / 560;

/** Two heartbeats, then a flat segment. viewBox 640x70. */
const ECG_POINTS =
  '0,35 70,35 88,35 100,14 112,56 124,35 190,35 208,35 220,10 232,60 244,35 320,35 640,35';

/**
 * ANSWER (v3 reference style) — on "reached" the metallic card slides
 * +90px through the glass gate strip toward the reviewer avatar, which
 * pops in. An ECG dot starts travelling under the card, the review bar
 * races on "faster", and the verdict panel rises on "looked".
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const beatDur = BEATS[4].durationInFrames;

  const cOnce = cue('answer', 0);
  const cReached = cue('answer', 4);
  const cFaster = cue('answer', 10);
  const cLooked = cue('answer', 21);

  // camera: slow push-in over the whole beat + rack-focus blur-in
  const camP = easeProgress(frame, 0, beatDur);
  const blurIn = enterAt(frame, 0, 10);

  const headIn = enterAt(frame, cOnce, 12);
  const passP = easeProgress(frame, cReached, 24);
  const avatarPop = springPop(frame, fps, cReached, 12, 230, 0.55);
  const reviewP = easeProgress(frame, cFaster, 15);
  const reviewLabelIn = enterAt(frame, cFaster, 10);
  const verdictIn = enterAt(frame, cLooked, 14);

  const ecgP = easeProgress(frame, cOnce, 40);
  // travelling dot: starts at "reached", runs the line's mid-height
  const dotOn = frame >= cReached;
  const dotX = 20 + Math.min(600, Math.max(0, frame - cReached) * 8);
  const dotPulse = 0.65 + 0.35 * Math.sin(frame / 6);

  return (
    <AbsoluteFill style={{backgroundColor: 'transparent'}}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 1450,
          transform: `scale(${1.02 + 0.05 * camP})`,
          transformOrigin: 'center 42%',
          filter: `blur(${10 * (1 - blurIn)}px)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 380,
            left: 0,
            width: 1080,
            height: 1070,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-start',
            boxSizing: 'border-box',
            padding: '230px 100px 0',
          }}
        >
          {/* headline */}
          <div
            style={{
              alignSelf: 'stretch',
              maxWidth: 800,
              opacity: headIn,
              transform: `translateY(${(1 - headIn) * 18}px)`,
              fontFamily: headingFontFamily,
              fontWeight: 700,
              fontSize: 44,
              lineHeight: '54px',
              color: INK,
            }}
          >
            Once reached, review runs{' '}
            <span style={{color: LIME}}>faster</span>
          </div>

          {/* stage: card zone + reviewer avatar */}
          <div
            style={{
              marginTop: 40,
              width: 880,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            {/* card travels through the gate strip inside this zone */}
            <div
              style={{
                position: 'relative',
                width: 640,
                height: CARD_H,
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  width: CARD_W,
                  height: CARD_H,
                  transform: `translateX(${90 * passP}px)`,
                }}
              >
                <div
                  style={{
                    width: CARD_W,
                    height: CARD_H,
                    perspective: 1000,
                  }}
                >
                  <PhysicalPrCard
                    diffProgress={easeProgress(frame, cOnce, 20)}
                    owner="none"
                    state="open"
                    width={CARD_W}
                    tiltY={Math.sin(frame / 22) * 1.5}
                  />
                </div>
              </div>
              {/* glass gate — card passes through, bars fade as it clears */}
              <div
                style={{
                  position: 'absolute',
                  left: CARD_W + 20,
                  top: 0,
                  width: 70,
                  height: CARD_H,
                  opacity: 1 - 0.85 * passP,
                  borderLeft: '2px solid rgba(255,255,255,0.14)',
                  backgroundImage:
                    'repeating-linear-gradient(90deg, rgba(255,255,255,0.14) 0 10px, rgba(255,255,255,0.04) 10px 22px)',
                }}
              />
            </div>

            {/* reviewer avatar */}
            <div
              style={{
                opacity: Math.min(1, avatarPop * 2),
                transform: `scale(${Math.max(0.001, avatarPop)})`,
                transformOrigin: 'center center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: 110,
                  height: 110,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#1A212B',
                  border: '1.5px solid rgba(255,255,255,0.25)',
                  boxShadow:
                    'inset 0 1px 0 rgba(232,234,232,0.25), 0 18px 40px rgba(0,0,0,0.45)',
                }}
              >
                <User size={52} weight="regular" color="#E8EAE8" />
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: monoFontFamily,
                  fontWeight: 700,
                  fontSize: 20,
                  letterSpacing: 3,
                  color: '#9AA3AD',
                }}
              >
                REVIEWER
              </div>
            </div>
          </div>

          {/* ECG under the card — drawn line + travelling lime dot */}
          <div style={{alignSelf: 'stretch', marginTop: 28}}>
            <svg width="640" height="70" viewBox="0 0 640 70" style={{display: 'block'}}>
              <polyline
                points={ECG_POINTS}
                fill="none"
                stroke="rgba(199,252,72,0.18)"
                strokeWidth="4"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <polyline
                points={ECG_POINTS}
                fill="none"
                stroke={LIME}
                strokeWidth="4"
                strokeLinejoin="round"
                strokeLinecap="round"
                pathLength={1000}
                strokeDasharray={1000}
                strokeDashoffset={1000 * (1 - ecgP)}
              />
              {dotOn ? (
                <>
                  <circle
                    cx={dotX}
                    cy={35}
                    r={13}
                    fill="rgba(199,252,72,0.28)"
                    opacity={dotPulse}
                  />
                  <circle cx={dotX} cy={35} r={6} fill={LIME} opacity={dotPulse} />
                </>
              ) : null}
            </svg>
          </div>

          {/* review speed segment */}
          <div style={{alignSelf: 'stretch', marginTop: 26}}>
            <div
              style={{
                opacity: reviewLabelIn,
                transform: `translateY(${(1 - reviewLabelIn) * 12}px)`,
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: 3,
                color: LIME,
              }}
            >
              REVIEW — FAST
            </div>
            <div
              style={{
                marginTop: 12,
                width: 420,
                height: 16,
                borderRadius: 999,
                backgroundColor: '#1A212B',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 999,
                  backgroundColor: LIME,
                  transform: `scaleX(${reviewP})`,
                  transformOrigin: 'left center',
                }}
              />
            </div>
          </div>

          {/* verdict */}
          <div
            style={{
              ...riseStyle(verdictIn, 18),
              alignSelf: 'stretch',
              marginTop: 38,
              maxWidth: 820,
              backgroundColor: 'rgba(18,24,31,0.85)',
              border: '1px solid rgba(255,255,255,0.14)',
              borderLeft: `4px solid ${LIME}`,
              borderRadius: 16,
              padding: '22px 26px',
              boxSizing: 'border-box',
              fontFamily: headingFontFamily,
              fontWeight: 700,
              fontSize: 34,
              lineHeight: '44px',
              color: INK,
            }}
          >
            Almost all the delay happened{' '}
            <span style={{color: LIME}}>before anyone looked</span>.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
