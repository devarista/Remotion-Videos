import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  countUp,
  easeProgress,
  enterAt,
  riseStyle,
} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
import {cue} from '../cues';
import {PhysicalPrCard} from './PhysicalPrCard';

const LIME = '#FF8A3D';
const AMBER = '#C9855B';

/**
 * HOOK — v3 example style. The metallic PR card floats center-frame while
 * its diff draws on; the giant lime wait counter and amber clock land on
 * "4.6×", and the spaced callout leader-lines in on "waiting". A slow
 * camera push-in with a rack-focus blur-in runs under the whole beat.
 */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();

  const beatDuration = BEATS[0].durationInFrames;
  const cCard = cue('hook', 0);
  const c46 = cue('hook', 4);
  const cWaiting = cue('hook', 7);

  const cameraScale = 1.02 + 0.05 * easeProgress(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const cardIn = enterAt(frame, cCard, 14);
  const bobY = Math.sin(frame / 16) * 6;
  const diffP = easeProgress(frame, cCard + 4, 16);

  const numIn = enterAt(frame, c46, 10);
  const numScale = 1.25 - 0.25 * enterAt(frame, c46, 10);
  const waitVal = countUp(frame, c46, 18, 4.6);
  const handDeg = -55 + (frame - c46) * 1.15;

  const calloutIn = enterAt(frame, cWaiting, 10);
  const leaderIn = enterAt(frame, cWaiting, 14);

  return (
    <AbsoluteFill style={{backgroundColor: 'transparent'}}>
      {/* camera wrapper: slow push-in + rack-focus blur-in over the beat */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 1450,
          transform: `scale(${cameraScale})`,
          transformOrigin: 'center 40%',
          filter: `blur(${cameraBlur}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: 590,
            boxSizing: 'border-box',
          }}
        >
          {/* hero card: bob on the outer wrapper, enter on the inner wrapper */}
          <div
            style={{
              width: 700,
              height: 315,
              transform: `translateY(${bobY}px)`,
            }}
          >
            <div
              style={{
                ...riseStyle(cardIn, 30),
                width: 700,
                height: 315,
                perspective: '1400px',
              }}
            >
              <PhysicalPrCard
                diffProgress={diffP}
                owner="none"
                state="open"
                width={700}
                tiltX={5}
                tiltY={-6}
              />
            </div>
          </div>

          {/* callout: spaced label + drawn leader line + endpoint dot */}
          <div
            style={{
              marginTop: 44,
              width: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              opacity: calloutIn,
            }}
          >
            <span
              style={{
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 24,
                letterSpacing: 4,
                color: '#EDEDED',
                whiteSpace: 'nowrap',
              }}
            >
              WAIT — 4.6× LONGER
            </span>
            <span
              style={{
                display: 'block',
                width: 180,
                height: 2,
                flexShrink: 0,
                backgroundColor: 'rgba(255,255,255,0.7)',
                transform: `scaleX(${leaderIn})`,
                transformOrigin: 'left center',
              }}
            />
            <span
              style={{
                display: 'block',
                width: 10,
                height: 10,
                borderRadius: '50%',
                backgroundColor: '#FFFFFF',
                flexShrink: 0,
              }}
            />
          </div>

          {/* wait counter row: amber clock + giant lime number, left-aligned */}
          <div
            style={{
              marginTop: 28,
              width: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 30,
              opacity: numIn,
            }}
          >
            <svg
              width={150}
              height={150}
              viewBox="0 0 150 150"
              style={{flexShrink: 0}}
            >
              <circle
                cx={75}
                cy={75}
                r={68}
                fill="none"
                stroke={AMBER}
                strokeWidth={7}
              />
              <g transform={`rotate(${handDeg} 75 75)`}>
                <line
                  x1={75}
                  y1={75}
                  x2={75}
                  y2={32}
                  stroke={AMBER}
                  strokeWidth={7}
                  strokeLinecap="round"
                />
              </g>
              <circle cx={75} cy={75} r={7} fill={AMBER} />
            </svg>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 150,
                lineHeight: '150px',
                color: LIME,
                fontVariantNumeric: 'tabular-nums',
                transform: `scale(${numScale})`,
                transformOrigin: 'left center',
                whiteSpace: 'nowrap',
              }}
            >
              {waitVal.toFixed(1)}×
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
