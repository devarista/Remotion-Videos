import type {FC} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  countUp,
  easeProgress,
  enterAt,
  fmtNum,
  riseStyle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {HeroPrCard} from './HeroPrCard';

const AMBER = '#D97706';

/**
 * HOOK — statement composition. THE hero PR card writes itself: it slides in
 * on "Minutes" and its diff lines stroke-draw by "write". The amber wait
 * clock starts sweeping and the 4.6x counter rolls on "4.6". The same card
 * travels into Delay 1's queue lane.
 */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cMinutes = cue('hook', 0);
  const cWrite = cue('hook', 2);
  const c46 = cue('hook', 4);
  const cWaiting = cue('hook', 7);

  const cardIn = enterAt(frame, cMinutes, 14);
  const diffP = easeProgress(frame, cMinutes + 4, Math.round(0.55 * fps));
  const clockIn = enterAt(frame, c46, 12);
  const waitVal = countUp(frame, c46, Math.round(0.6 * fps), 4.6);
  const handDeg = frame < c46 ? -55 : -55 + (frame - c46) * 1.15;

  return (
    <Layout beatIndex={0}>
      <SceneCard
        title="PR #4821 — JUST OPENED"
        reveal={[
          {at: cMinutes, bottom: 300},
          {at: c46, bottom: 580},
        ]}
      >
        {/* hero card writes itself */}
        <div
          style={{
            ...riseStyle(cardIn, 30),
            width: 596,
            height: 270,
          }}
        >
          <HeroPrCard diffProgress={diffP} owner="none" state="open" width={596} />
        </div>

        {/* wait clock + 4.6x */}
        <div
          style={{
            marginTop: 26,
            display: 'flex',
            alignItems: 'center',
            gap: 30,
            height: 232,
          }}
        >
          <div style={{...riseStyle(clockIn, 16), flexShrink: 0}}>
            <svg width={204} height={204} viewBox="0 0 220 220" aria-hidden>
              <circle
                cx={110}
                cy={110}
                r={98}
                fill="#FFFFFF"
                stroke={AMBER}
                strokeWidth={10}
              />
              {[0, 90, 180, 270].map((a) => (
                <line
                  key={a}
                  x1={110}
                  y1={24}
                  x2={110}
                  y2={44}
                  stroke={AMBER}
                  strokeWidth={7}
                  strokeLinecap="round"
                  transform={`rotate(${a} 110 110)`}
                />
              ))}
              <line
                x1={110}
                y1={110}
                x2={110}
                y2={42}
                stroke={COLORS.error}
                strokeWidth={9}
                strokeLinecap="round"
                transform={`rotate(${handDeg} 110 110)`}
              />
              <circle cx={110} cy={110} r={11} fill={AMBER} />
            </svg>
          </div>
          <div>
            <div
              style={{
                ...riseStyle(clockIn, 16),
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 104,
                lineHeight: '104px',
                color: COLORS.error,
                fontVariantNumeric: 'tabular-nums',
                whiteSpace: 'nowrap',
              }}
            >
              {fmtNum(waitVal, 1)}×
            </div>
            <div
              style={{
                ...riseStyle(enterAt(frame, cWaiting, 12), 14),
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 26,
                letterSpacing: 2,
                color: COLORS.ink,
                marginTop: 6,
                whiteSpace: 'nowrap',
              }}
            >
              LONGER WAITING THAN A HUMAN PR
            </div>
          </div>
        </div>
        <div style={{display: 'none'}}>{cWrite}</div>
      </SceneCard>
    </Layout>
  );
};
