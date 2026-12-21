import type {FC} from 'react';
import {Warning, Shield} from '@phosphor-icons/react';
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

  // Radial node-expansion field: 1 centre spawns breach nodes along 8 rays.
  // Field box is 782×470 at top 122, so local centre is (391, 235).
  const CENTER = {x: 391, y: 235};
  const RAYS = Array.from({length: 8}, (_, i) => (i * Math.PI) / 4 + 0.2);
  const NODES: Array<{x: number; y: number; dist: number; ray: number; idx: number}> = [];
  RAYS.forEach((ang, ray) => {
    for (let k = 1; k <= 4; k++) {
      const dist = k * 52;
      const x = CENTER.x + Math.cos(ang) * dist;
      const y = CENTER.y + Math.sin(ang) * dist * 0.78;
      if (x > 40 && x < 742 && y > 36 && y < 434) {
        NODES.push({x, y, dist, ray, idx: k});
      }
    }
  });
  const RING_R = 210;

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
              opacity: unitIn,
            }}
          >
            EXPLOIT PATHS ×{fmtInt(ticker)}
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

        {/* radial field: vectors + breach nodes -> dashed LIMIT ring */}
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
          <svg
            width={782}
            height={470}
            viewBox="0 0 782 470"
            fill="none"
            style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}
          >
            {/* dashed outer LIMIT ring */}
            <ellipse
              cx={CENTER.x}
              cy={CENTER.y}
              rx={RING_R}
              ry={RING_R * 0.78}
              stroke={limitColor}
              strokeWidth={4}
              strokeDasharray="12 10"
              opacity={0.25 + 0.75 * limitP}
            />
            {/* dashed vectors spawning outward */}
            {RAYS.map((ang, ray) => {
              const p = easeProgress(frame, cBy + ray * 2, 18);
              const tipX = CENTER.x + Math.cos(ang) * RING_R;
              const tipY = CENTER.y + Math.sin(ang) * RING_R * 0.78;
              return (
                <line
                  key={ray}
                  x1={CENTER.x}
                  y1={CENTER.y}
                  x2={CENTER.x + (tipX - CENTER.x) * p}
                  y2={CENTER.y + (tipY - CENTER.y) * p}
                  stroke="#ef4444"
                  strokeWidth={3}
                  strokeDasharray="8 7"
                  strokeLinecap="round"
                  opacity={0.35 + 0.65 * p}
                />
              );
            })}
          </svg>
          {/* breach nodes */}
          {NODES.map((n, i) => {
            const born = cBy + Math.round(n.dist / 13) + (n.ray % 4);
            const on = enterAt(frame, born, 8);
            const breach = n.dist >= 156 && frame >= cNew ? limitTone : 0;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: n.x - 18,
                  top: n.y - 18,
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: interpolateColors(breach, [0, 1], [
                    '#f59e0b',
                    '#ef4444',
                  ]),
                  border: `2px solid ${breach > 0.5 ? '#ef4444' : '#b45309'}`,
                  opacity: on * (0.25 + 0.75 * waveP),
                  transform: `scale(${0.55 + 0.45 * on})`,
                  transformOrigin: 'center center',
                }}
              />
            );
          })}
          {/* centre unit */}
          <div
            style={{
              position: 'absolute',
              left: CENTER.x - 26,
              top: CENTER.y - 26,
              width: 52,
              height: 52,
              borderRadius: 26,
              backgroundColor: '#ef4444',
              border: '3px solid #b91c1c',
              opacity: unitIn,
              transform: `scale(${0.9 + 0.1 * unitPop})`,
              transformOrigin: 'center center',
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
                letterSpacing: 1.4,
                color: '#D92D2D',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              LIMIT
            </span>
            <Shield size={20} weight="fill" color={COLORS.accent} />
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
