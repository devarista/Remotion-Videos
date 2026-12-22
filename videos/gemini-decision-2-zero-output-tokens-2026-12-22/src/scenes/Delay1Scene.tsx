import type {FC} from 'react';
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
  tween,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * DELAY 1 — consensus-gap archetype ("The Missing Condition").
 * Window `everyone says`: three identical blue `cut AI costs` speech bubbles
 * stack on "Everyone" / "shorter" / "cached inputs." On "Nobody mentions" the
 * bubbles dim to grey and a blue dashed slot opens with a big `?` and the
 * tag `the missing condition`. On "pay" the missing clause `pay per generated
 * word` lands with a red underline. Blue = advice + slot, red = gap only.
 */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cEveryone = cue('delay1', 0); // "Everyone"
  const cShorter = cue('delay1', 6); // "shorter"
  const cCached = cue('delay1', 9); // "cached"
  const cNobody = cue('delay1', 11); // "Nobody"
  const cPay = cue('delay1', 15); // "pay"

  const shellIn = enterAt(frame, cEveryone, 14);
  const bubble1 = enterAt(frame, cEveryone, 12);
  const bubble2 = enterAt(frame, cShorter, 12);
  const bubble3 = enterAt(frame, cCached, 12);
  const dimP = tween(frame, cNobody, 12, 0, 1);
  const slotIn = enterAt(frame, cNobody, 12);
  const slotPop = springPop(frame, fps, cNobody, 11, 235, 0.65);
  const clauseIn = enterAt(frame, cPay, 11);
  const clausePop = springPop(frame, fps, cPay, 11, 235, 0.65);
  const underline = easeProgress(frame, cPay, 20);
  const clausePulse = hit(frame, cPay, 8, 0.55);
  const idleDrift = 2 * Math.sin(Math.max(0, frame - cCached) * 0.08);
  const qBob = 2.2 * Math.sin(Math.max(0, frame - cNobody) * 0.09);

  const buddyHop =
    -5 * hit(frame, cNobody + 1, 8, 0.55) - 6 * hit(frame, cPay + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cPay, 6, 8, 0.85);

  const bubbles = [
    {at: cEveryone, p: bubble1},
    {at: cShorter, p: bubble2},
    {at: cCached, p: bubble3},
  ];

  return (
    <Layout beatIndex={1}>
      <SceneCard
        title="everyone says"
        reveal={[
          {at: cEveryone, bottom: 104},
          {at: cShorter, bottom: 202},
          {at: cCached, bottom: 300},
          {at: cNobody, bottom: 492},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — three identical advice bubbles */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 282,
            filter: `grayscale(${dimP}) opacity(${1 - 0.48 * dimP})`,
            transform: `translateY(${idleDrift}px)`,
          }}
        >
          {bubbles.map((b, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 0,
                top: i * 98,
                width: 660,
                height: 86,
                boxSizing: 'border-box',
                borderRadius: 24,
                backgroundColor: COLORS.accentSoft,
                border: '2px solid rgba(47,91,255,0.30)',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '0 26px',
                ...riseStyle(b.p, 16),
              }}
            >
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 7,
                  backgroundColor: COLORS.accent,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 40,
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                  lineHeight: 1,
                  color: COLORS.accent,
                  whiteSpace: 'nowrap',
                }}
              >
                cut AI costs
              </span>
              <span
                style={{
                  marginLeft: 'auto',
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 600,
                  color: COLORS.accent,
                  opacity: 0.75,
                  whiteSpace: 'nowrap',
                }}
              >
                shorter prompts
              </span>
              {/* speech-bubble tail */}
              <span
                style={{
                  position: 'absolute',
                  left: 42,
                  bottom: -13,
                  width: 24,
                  height: 24,
                  backgroundColor: COLORS.accentSoft,
                  borderRight: '2px solid rgba(47,91,255,0.30)',
                  borderBottom: '2px solid rgba(47,91,255,0.30)',
                  transform: 'rotate(45deg) skew(8deg, 8deg)',
                  borderBottomRightRadius: 5,
                }}
              />
            </div>
          ))}
        </div>

        {/* 2 — blue dashed gap slot + red missing clause */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 320,
            width: 782,
            height: 172,
            boxSizing: 'border-box',
            borderRadius: 26,
            backgroundColor: 'rgba(239,243,255,0.72)',
            border: '3px dashed rgba(47,91,255,0.58)',
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            padding: '0 28px',
            ...riseStyle(slotIn, 16),
            transform: `translateY(${(1 - slotIn) * 16}px) scale(${
              0.96 + 0.04 * slotPop
            })`,
            transformOrigin: 'center center',
          }}
        >
          <div
            style={{
              width: 112,
              height: 112,
              flexShrink: 0,
              borderRadius: 56,
              backgroundColor: '#FFFFFF',
              border: '2.5px solid rgba(47,91,255,0.34)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 18px rgba(47,91,255,0.10)',
              transform: `translateY(${qBob}px)`,
            }}
          >
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 68,
                fontWeight: 700,
                lineHeight: 1,
                color: COLORS.accent,
                display: 'inline-block',
                transform: `scale(${0.92 + 0.08 * slotPop + 0.04 * clausePulse})`,
              }}
            >
              ?
            </span>
          </div>
          <div style={{minWidth: 0, flex: 1}}>
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1.4,
                color: COLORS.accent,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              THE MISSING CONDITION
            </div>
            <div
              style={{
                position: 'relative',
                display: 'inline-block',
                marginTop: 14,
                ...riseStyle(clauseIn, 12),
                transform: `translateY(${(1 - clauseIn) * 12}px) scale(${
                  0.95 + 0.05 * clausePop
                })`,
                transformOrigin: 'left center',
              }}
            >
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 46,
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.05,
                  color: COLORS.error,
                  whiteSpace: 'nowrap',
                }}
              >
                pay per generated word
              </span>
              <span
                style={{
                  position: 'absolute',
                  left: -2,
                  right: -2,
                  bottom: -14,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: COLORS.error,
                  transformOrigin: 'left center',
                  transform: `scaleX(${underline})`,
                }}
              />
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
