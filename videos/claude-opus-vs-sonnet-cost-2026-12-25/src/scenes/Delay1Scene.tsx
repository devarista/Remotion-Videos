import type {FC} from 'react';
import {Question} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  easeProgress,
  enterAt,
  hit,
  riseStyle,
  springPop,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * DELAY 1 — archetype: flip-the-risk (The What-If Flip, House Style v3.8,
 * roll 10/11). "What happens when the model everyone treats as the smart
 * option is the one that wastes your money?"
 * Two-layer stack: the trusted premium layer (blue) flips on "smart", cracks
 * in red on "wastes", and the bottom layer (your budget) takes the load on
 * "money" with a red ? tag. No WrongStamp.
 */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cWhat = cue('delay1', 0);
  const cSmart = cue('delay1', 9);
  const cWastes = cue('delay1', 15);
  const cMoney = cue('delay1', 17);

  const shellIn = enterAt(frame, cWhat, 14);
  const topIn = enterAt(frame, cWhat, 12);
  const topPop = springPop(frame, fps, cWhat, 12, 220, 0.6);
  // Flip: the trusted layer tilts and shifts on "smart option".
  const flip = easeProgress(frame, cSmart, 16);
  const crackP = easeProgress(frame, cWastes, 14);
  const crackPulse = hit(frame, cWastes, 7, 0.55);
  const qPop = springPop(frame, fps, cWastes, 11, 240, 0.6);
  const bottomIn = enterAt(frame, cWastes, 12);
  const bottomPop = springPop(frame, fps, cMoney, 12, 230, 0.6);
  const leakPop = springPop(frame, fps, cMoney, 12, 230, 0.6);

  const shake =
    frame >= cWastes
      ? Math.sin((frame - cWastes) * 2.6) * Math.exp(-(frame - cWastes) / 5) * 3.5
      : 0;

  const buddyHop =
    -5 * hit(frame, cWastes + 2, 8, 0.55) - 6 * hit(frame, cMoney + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cWastes, 7, 8, 0.85);

  return (
    <Layout beatIndex={1}>
      <SceneCard
        title="what if?"
        reveal={[
          {at: cWhat, bottom: 196},
          {at: cWastes, bottom: 392},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        <div style={{position: 'absolute', left: 63, top: 20, width: 660, height: 356}}>
          {/* TOP LAYER — the trusted premium pick */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 660,
              height: 168,
              borderRadius: 24,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.30)',
              boxSizing: 'border-box',
              padding: '22px 28px',
              opacity: topIn,
              transform: `translateY(${(1 - topIn) * 20}px) translateX(${shake + flip * 14}px) rotate(${flip * -2.5}deg) scale(${0.95 + 0.05 * topPop})`,
              transformOrigin: 'center center',
            }}
          >
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: 2.2,
                color: COLORS.accent,
              }}
            >
              THE TRUSTED LAYER
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: headingFontFamily,
                fontSize: 52,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1.05,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              the smart option
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                color: COLORS.secondary,
              }}
            >
              everyone picks this one
            </div>

            {/* Red crack drawn across the trusted layer on "wastes" */}
            <svg
              width={660}
              height={168}
              viewBox="0 0 660 168"
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                overflow: 'visible',
                opacity: crackP,
                transform: `scaleX(${0.3 + 0.7 * crackP})`,
                transformOrigin: 'left center',
                pointerEvents: 'none',
              }}
            >
              <polyline
                points="70,14 190,62 300,44 420,96 540,74 612,128"
                fill="none"
                stroke={COLORS.error}
                strokeWidth={7}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{filter: `drop-shadow(0 0 ${6 * crackPulse + 2}px rgba(239,68,68,0.55))`}}
              />
              <polyline
                points="300,44 340,104 322,150"
                fill="none"
                stroke={COLORS.error}
                strokeWidth={5}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={0.75}
              />
            </svg>

            {/* Red ? tag on the crack */}
            {frame >= cWastes ? (
              <span
                style={{
                  position: 'absolute',
                  right: 24,
                  top: 18,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  height: 54,
                  padding: '0 20px',
                  borderRadius: 999,
                  backgroundColor: COLORS.error,
                  color: '#FFFFFF',
                  fontFamily: headingFontFamily,
                  fontSize: 34,
                  fontWeight: 700,
                  lineHeight: 1,
                  opacity: Math.min(1, qPop * 2.4),
                  transform: `scale(${0.7 + 0.3 * qPop})`,
                  boxShadow: '0 8px 20px rgba(239,68,68,0.35)',
                }}
              >
                <Question size={30} weight="bold" color="#FFFFFF" />
                ?
              </span>
            ) : null}
          </div>

          {/* BOTTOM LAYER — your budget takes the load */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 188,
              width: 660,
              height: 170,
              borderRadius: 24,
              backgroundColor: '#F8F6F0',
              border: '2px solid rgba(13,15,20,0.20)',
              boxSizing: 'border-box',
              padding: '20px 28px',
              opacity: bottomIn,
              transform: `translateY(${(1 - bottomIn) * 18 + flip * 6}px) scale(${0.95 + 0.05 * bottomPop})`,
            }}
          >
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: 2.2,
                color: COLORS.ink,
              }}
            >
              YOUR BUDGET
            </div>
            <div
              style={{
                marginTop: 10,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
              }}
            >
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 52,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.05,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                takes the full load
              </span>
              {frame >= cMoney ? (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    height: 52,
                    padding: '0 20px',
                    borderRadius: 999,
                    backgroundColor: COLORS.errorSoft,
                    border: '2px solid rgba(239,68,68,0.45)',
                    color: '#D92D2D',
                    fontFamily: headingFontFamily,
                    fontSize: 32,
                    fontWeight: 700,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                    opacity: Math.min(1, leakPop * 2.4),
                    transform: `scale(${0.75 + 0.25 * leakPop})`,
                  }}
                >
                  $ wasted
                </span>
              ) : null}
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                color: COLORS.secondary,
              }}
            >
              every call, every token
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
