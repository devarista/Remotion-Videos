import type {FC} from 'react';
import {Warning} from '@phosphor-icons/react';
import {interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  countUp,
  easeProgress,
  enterAt,
  fmtInt,
  hit,
  riseStyle,
  springPop,
  tween,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * DELAY 1 — archetype: zoom-out-multiplier — The Zoom-Out (House Style v3.8,
 * roll 7/11). "Now multiply that by every powerful model. Every stronger
 * release hands attackers a new way in."
 * Window `zoom out`: one orange message dot multiplies into concentric waves
 * across a dot grid while the mono ×N ticker climbs. The outer ring crosses a
 * red `limit` line on "way in". Orange = unit hero; red = overflow past limit.
 */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cNow = cue('delay1', 0); // "Now"
  const cMultiply = cue('delay1', 1); // "multiply"
  const cThat = cue('delay1', 2); // "that"
  const cBy = cue('delay1', 3); // "by"
  const cEvery = cue('delay1', 4); // "every"
  const cPowerful = cue('delay1', 5); // "powerful"
  const cModel = cue('delay1', 6); // "model."
  const cEvery2 = cue('delay1', 7); // "Every"
  const cStronger = cue('delay1', 8); // "stronger"
  const cRelease = cue('delay1', 9); // "release"
  const cHands = cue('delay1', 10); // "hands"
  const cAttackers = cue('delay1', 11); // "attackers"
  const cNew = cue('delay1', 13); // "new"
  const cWay = cue('delay1', 14); // "way"
  const cIn = cue('delay1', 15); // "in."

  const shellIn = enterAt(frame, cNow, 14);
  const unitIn = enterAt(frame, cMultiply, 10);
  const unitPop = springPop(frame, fps, cMultiply, 11, 235, 0.65);
  const waveP = easeProgress(frame, cBy, 26);
  const ticker = countUp(frame, cEvery, 22, 64);
  const tickerPulse = hit(frame, cPowerful, 7, 0.55);
  const headersIn = enterAt(frame, cEvery2, 10);
  const releasesIn = enterAt(frame, cRelease, 12);
  const handsPulse = hit(frame, cHands, 7, 0.55);
  const attackersIn = enterAt(frame, cAttackers, 10);
  const attackersPop = springPop(frame, fps, cAttackers, 11, 235, 0.65);
  const limitTone = tween(frame, cNew, 8, 0, 1);
  const limitP = easeProgress(frame, cWay, 14);
  const limitPulse = hit(frame, cIn, 7, 0.55);

  const limitColor = interpolateColors(limitTone, [0, 1], [
    COLORS.cardBorder,
    COLORS.error,
  ]);

  const buddyHop =
    -5 * hit(frame, cWay + 1, 8, 0.55) - 5 * hit(frame, cIn + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cIn, 6, 8, 0.85);

  // dot grid positions (precomputed radii from center)
  const DOTS: Array<{x: number; y: number; d: number}> = [];
  for (let r = 0; r < 5; r++) {
    const ring = 1 + r * 2;
    for (let i = 0; i < ring * 6; i++) {
      const ang = (i / (ring * 6)) * Math.PI * 2 + r * 0.35;
      const rad = r * 62;
      DOTS.push({x: 391 + rad * Math.cos(ang), y: 300 + rad * Math.sin(ang) * 0.72, d: r});
    }
  }

  return (
    <Layout beatIndex={1}>
      <SceneCard
        title="zoom out"
        reveal={[{at: cNow, bottom: 640}]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* ticker row */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 16,
            width: 782,
            height: 92,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <span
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
            MULTIPLIER
          </span>
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 56,
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1,
              color: COLORS.rust,
              whiteSpace: 'nowrap',
              transform: `scale(${1 + 0.04 * tickerPulse})`,
              transformOrigin: 'left center',
              marginLeft: 'auto',
            }}
          >
            ×{fmtInt(ticker)}
          </span>
        </div>

        {/* dot field: one orange unit -> waves -> grid */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 122,
            width: 782,
            height: 470,
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            overflow: 'hidden',
          }}
        >
          {DOTS.map((dot, i) => {
            const born = cBy + Math.round(dot.d * 4 + (i % 5));
            const on = enterAt(frame, born, 8);
            const overLimit =
              dot.d >= 4 && frame >= cNew ? limitTone : 0;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: dot.x - 22,
                  top: dot.y - 122,
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  backgroundColor:
                    dot.d === 0
                      ? COLORS.rust
                      : interpolateColors(overLimit, [0, 1], [
                          `rgba(232,69,28,${0.35 + 0.1 * unitIn})`,
                          COLORS.error,
                        ]),
                  opacity: dot.d === 0 ? unitIn : on * waveP,
                  transform: `scale(${dot.d === 0 ? 0.9 + 0.1 * unitPop : 0.5 + 0.5 * on})`,
                  transformOrigin: 'center center',
                }}
              />
            );
          })}
          {/* red limit line across the field */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 180,
              height: 4,
              backgroundColor: limitColor,
              transformOrigin: 'left center',
              transform: `scaleX(${limitP})`,
              opacity: 0.25 + 0.75 * limitP,
            }}
          />
          <div
            style={{
              position: 'absolute',
              right: 16,
              top: 192,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              opacity: enterAt(frame, cNew, 8),
              transform: `scale(${0.92 + 0.08 * (1 - limitPulse)})`,
              transformOrigin: 'right center',
            }}
          >
            <Warning size={22} weight="fill" color={COLORS.error} />
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: '#D92D2D',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              limit
            </span>
          </div>
          {/* center unit halo */}
          <div
            style={{
              position: 'absolute',
              left: 391 - 22,
              top: 300 - 122 - 6,
              fontFamily: monoFontFamily,
              fontSize: 22,
              fontWeight: 700,
              color: COLORS.rust,
              lineHeight: 1,
              whiteSpace: 'nowrap',
              opacity: unitIn,
            }}
          >
            1 message
          </div>
        </div>

        {/* releases strip */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 606,
            width: 782,
            height: 84,
            boxSizing: 'border-box',
            borderRadius: 20,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${COLORS.cardBorder}`,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '0 18px',
            opacity: releasesIn,
            transform: `translateY(${(1 - releasesIn) * 10}px) scale(${1 + 0.02 * handsPulse})`,
            transformOrigin: 'left center',
          }}
        >
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 700,
              color: COLORS.accent,
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            every release
          </span>
          <span
            style={{
              marginLeft: 'auto',
              display: 'inline-flex',
              alignItems: 'center',
              height: 42,
              padding: '0 12px',
              borderRadius: 12,
              backgroundColor: COLORS.errorSoft,
              border: '1.5px solid rgba(239,68,68,0.40)',
              fontFamily: headingFontFamily,
              fontSize: 25,
              fontWeight: 700,
              color: '#D92D2D',
              lineHeight: 1,
              whiteSpace: 'nowrap',
              opacity: attackersIn,
              transform: `scale(${0.94 + 0.06 * attackersPop})`,
              transformOrigin: 'right center',
            }}
          >
            new way in
          </span>
        </div>

        {/* hidden header cue — "Every stronger release" */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 16,
            opacity: 0,
            pointerEvents: 'none',
          }}
        >
          {headersIn > 0 ? 'Every stronger release' : ''}
        </div>
      </SceneCard>
    </Layout>
  );
};
