import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  countUp,
  easeProgress,
  enterAt,
  fmtNum,
  riseStyle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {GlassPrCard} from './GlassPrCard';

const AMBER = '#FFB224';
const RED = '#FF5A5A';
const MUTED = '#8FA3C8';

const TICKS = Array.from({length: 12}, (_, i) => {
  const a = (i * Math.PI) / 6;
  const inner = 82;
  const outer = 96;
  return {
    x1: 110 + Math.sin(a) * inner,
    y1: 110 - Math.cos(a) * inner,
    x2: 110 + Math.sin(a) * outer,
    y2: 110 - Math.cos(a) * outer,
  };
});

/**
 * HOOK — new dark cinematic format. The glass
 * PR card settles in and its diff lines draw on "Minutes ... write"; the
 * giant red 4.6x lands on its cue beside a continuously sweeping amber
 * clock hand, with the mono label following on "waiting".
 */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cMinutes = cue('hook', 0);
  const c46 = cue('hook', 4);
  const cWaiting = cue('hook', 7);

  const cardIn = enterAt(frame, cMinutes, 14);
  const diffP = easeProgress(frame, cMinutes, Math.round(0.53 * fps));
  const tiltY = Math.sin(frame / 18) * 2.5;

  const numIn = enterAt(frame, c46, 12);
  const numScale = 1.25 - 0.25 * numIn;
  const waitVal = countUp(frame, c46, Math.round(0.6 * fps), 4.6);
  const handDeg = frame < c46 ? -55 : -55 + (frame - c46) * 1.15;

  const labelIn = enterAt(frame, cWaiting, 12);

  return (
    <AbsoluteFill style={{backgroundColor: 'transparent'}}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 1450,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* hero glass card — 640x288 wrapper for the 560x252 base box */}
        <div
          style={{
            ...riseStyle(cardIn, 30),
            width: 640,
            height: 288,
            perspective: '1400px',
          }}
        >
          <GlassPrCard
            diffProgress={diffP}
            owner="none"
            state="open"
            width={640}
            tiltY={tiltY}
          />
        </div>

        {/* clock + giant number row */}
        <div
          style={{
            marginTop: 72,
            display: 'flex',
            alignItems: 'center',
            gap: 44,
          }}
        >
          <div style={{...riseStyle(numIn, 16), width: 220, height: 220}}>
            <svg width="220" height="220" viewBox="0 0 220 220">
              <circle
                cx="110"
                cy="110"
                r="102"
                fill="rgba(255,178,36,0.06)"
                stroke={AMBER}
                strokeWidth="9"
              />
              {TICKS.map((t, i) => (
                <line
                  key={i}
                  x1={t.x1}
                  y1={t.y1}
                  x2={t.x2}
                  y2={t.y2}
                  stroke={AMBER}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              ))}
              <line
                x1="110"
                y1="110"
                x2="110"
                y2="42"
                stroke={RED}
                strokeWidth="9"
                strokeLinecap="round"
                transform={`rotate(${handDeg} 110 110)`}
              />
              <circle cx="110" cy="110" r="10" fill={AMBER} />
            </svg>
          </div>

          <div>
            <div
              style={{
                ...riseStyle(numIn, 16),
                transform: `translateY(${(1 - numIn) * 16}px) scale(${numScale})`,
                transformOrigin: 'left center',
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 156,
                lineHeight: '156px',
                color: RED,
                fontVariantNumeric: 'tabular-nums',
                whiteSpace: 'nowrap',
              }}
            >
              {`${fmtNum(waitVal, 1)}×`}
            </div>
            <div
              style={{
                ...riseStyle(labelIn, 14),
                marginTop: 10,
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 27,
                letterSpacing: 4,
                color: MUTED,
                whiteSpace: 'nowrap',
              }}
            >
              TIMES LONGER WAITING
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
