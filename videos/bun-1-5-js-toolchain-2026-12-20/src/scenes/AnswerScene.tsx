import type {FC} from 'react';
import type {Icon} from '@phosphor-icons/react';
import {
  ArrowRight,
  ChefHat,
  CookingPot,
  Timer,
} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {MeterBar, ToneBadge} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  countUp,
  easeProgress,
  enterAt,
  hit,
  riseStyle,
  springPop,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

const TILE_W = 382;
const TILE_H = 286;

interface BarSpec {
  label: string;
  target: number;
  color: string;
  hero: boolean;
}

const BARS: BarSpec[] = [
  {label: 'compiled', target: 22, color: COLORS.rust, hero: true},
  {label: 'Bun JIT', target: 78, color: COLORS.ink, hero: false},
  {label: 'Node 26', target: 112, color: COLORS.secondary, hero: false},
];
const BAR_MAX = 112;

const TileHeader: FC<{
  badge: Icon;
  tone: 'blue' | 'orange';
  kicker: string;
  title: string;
}> = ({badge, tone, kicker, title}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
    <ToneBadge icon={badge} tone={tone} size={46} />
    <div>
      <div
        style={{
          fontFamily: monoFontFamily,
          fontSize: 25,
          fontWeight: 700,
          lineHeight: 1,
          color: tone === 'orange' ? COLORS.rust : COLORS.accent,
        }}
      >
        {kicker}
      </div>
      <div
        style={{
          marginTop: 3,
          fontFamily: headingFontFamily,
          fontSize: 31,
          fontWeight: 700,
          letterSpacing: '-0.015em',
          lineHeight: 1,
          color: COLORS.ink,
        }}
      >
        {title}
      </div>
    </div>
  </div>
);

/**
 * ANSWER — "JIT cooks each order from scratch. bun compile is meal prep: types
 * do the chopping, so Express answers in 22 milliseconds, not 78. JIT cooks to
 * order; AOT preps ahead." Bespoke kitchen tiles (stove + ticket vs prepped
 * trays labelled by types), Express startup bars (compiled 22 ms in orange vs
 * JIT 78 ms / Node 26 112 ms) and the repeatable formula strip.
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cJit = cue('answer', 0); // "JIT"
  const cOrder = cue('answer', 3); // "order"
  const cCompile = cue('answer', 6); // "bun"
  const cTypes = cue('answer', 11); // "types"
  const cChop = cue('answer', 14); // "chopping"
  const cBars = cue('answer', 15); // "so"
  const cExpress = cue('answer', 16); // "Express"
  const c22 = cue('answer', 19); // "22"
  const cFormula = cue('answer', 23); // "JIT"
  const cAot = cue('answer', 27); // "AOT"

  const shellIn = enterAt(frame, cJit, 14);
  const tileLIn = enterAt(frame, cJit, 14);
  const tileRIn = enterAt(frame, cCompile, 14);
  const ticketIn = enterAt(frame, cOrder, 12);
  const barsIn = enterAt(frame, cBars, 10);
  const formulaIn = enterAt(frame, cFormula, 10);
  const leftPop = springPop(frame, fps, cFormula, 11, 240, 0.65);
  const rightPop = springPop(frame, fps, cAot, 11, 240, 0.65);

  // Kitchen motion (gated so nothing moves before its cue).
  const jitT = frame >= cJit ? frame - cJit : 0;
  const flameScale = 0.92 + 0.12 * Math.sin(jitT * 0.55);
  const flameOpacity = frame >= cJit ? 0.82 + 0.18 * Math.sin(jitT * 0.45) : 0;
  const steamCycle = frame >= cJit ? (jitT * 0.45) % 18 : 0;
  const steamOpacity =
    frame >= cJit ? 0.58 * Math.sin((steamCycle / 18) * Math.PI) : 0;
  const dotT = frame >= cOrder ? (frame - cOrder) / 5 : 0;
  const chopT = frame >= cChop ? frame - cChop : 0;
  const knifeY = frame >= cChop ? Math.abs(Math.sin(chopT * 0.75)) * 14 : 0;

  const buddyHop =
    -5 * hit(frame, c22 + 2, 8, 0.55) -
    5 * hit(frame, cFormula + 2, 8, 0.55) -
    4 * hit(frame, cAot + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cAot, 6, 8, 0.85);

  return (
    <Layout beatIndex={4}>
      <SceneCard
        title="kitchen · JIT vs bun compile"
        reveal={[
          {at: cJit, bottom: 318},
          {at: cBars, bottom: 506},
          {at: cFormula, bottom: 618},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Left tile — JIT cooks to order */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 22,
            width: TILE_W,
            height: TILE_H,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.26)',
            padding: '16px 18px',
            ...riseStyle(tileLIn, 22),
          }}
        >
          <TileHeader
            badge={CookingPot}
            tone="blue"
            kicker="JIT"
            title="cook to order"
          />
          <svg
            width={342}
            height={184}
            viewBox="0 0 342 184"
            style={{display: 'block', marginTop: 10, overflow: 'visible'}}
          >
            {/* counter */}
            <line
              x1="8"
              y1="158"
              x2="334"
              y2="158"
              stroke={COLORS.accent}
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.3"
            />
            {/* steam */}
            <g
              opacity={steamOpacity}
              transform={`translate(0 ${-steamCycle})`}
            >
              {[82, 109, 136].map((x) => (
                <path
                  key={x}
                  d={`M ${x} 68 q 7 -9 0 -18 q -7 -9 0 -18`}
                  fill="none"
                  stroke={COLORS.accent}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              ))}
            </g>
            {/* pot */}
            <rect x="32" y="84" width="16" height="10" rx="5" fill={COLORS.accent} opacity="0.5" />
            <rect x="168" y="84" width="16" height="10" rx="5" fill={COLORS.accent} opacity="0.5" />
            <rect
              x="46"
              y="72"
              width="124"
              height="42"
              rx="10"
              fill="#FFFFFF"
              stroke={COLORS.accent}
              strokeWidth="3.5"
            />
            <rect
              x="58"
              y="58"
              width="100"
              height="14"
              rx="7"
              fill="#FFFFFF"
              stroke={COLORS.accent}
              strokeWidth="3.5"
            />
            {/* flames */}
            <g
              opacity={flameOpacity}
              transform={`translate(0 118) scale(1 ${flameScale}) translate(0 -118)`}
            >
              {[78, 108, 138].map((x) => (
                <path
                  key={x}
                  d={`M ${x} 118 C ${x - 9} 108 ${x + 4} 102 ${x} 90 C ${x + 12} 99 ${x + 9} 110 ${x} 118 Z`}
                  fill={COLORS.rustBright}
                />
              ))}
            </g>
            {/* stove */}
            <rect
              x="22"
              y="118"
              width="172"
              height="40"
              rx="12"
              fill="#FFFFFF"
              stroke={COLORS.accent}
              strokeWidth="3.5"
            />
            {[42, 58, 74].map((x) => (
              <circle key={x} cx={x} cy={138} r="4.5" fill={COLORS.accent} opacity="0.55" />
            ))}
            <circle cx="160" cy="138" r="6" fill={COLORS.accent} opacity="0.3" />
            <circle cx="178" cy="138" r="6" fill={COLORS.accent} opacity="0.3" />
            {/* order ticket */}
            <g
              opacity={ticketIn}
              transform={`translate(${226 + (1 - ticketIn) * 40} 24)`}
            >
              <rect
                x="0"
                y="0"
                width="92"
                height="112"
                rx="12"
                fill="#FFFFFF"
                stroke={COLORS.accent}
                strokeWidth="3"
              />
              <rect x="14" y="12" width="40" height="8" rx="4" fill={COLORS.accent} opacity="0.55" />
              <text
                x="46"
                y="54"
                textAnchor="middle"
                fontFamily={headingFontFamily}
                fontWeight={700}
                fontSize="26"
                fill={COLORS.accent}
              >
                #1
              </text>
              <rect x="14" y="68" width="64" height="8" rx="4" fill={COLORS.accent} opacity="0.3" />
              <rect x="14" y="84" width="46" height="8" rx="4" fill={COLORS.accent} opacity="0.3" />
            </g>
            {/* waiting dots under the ticket */}
            {[256, 272, 288].map((cx, k) => (
              <circle
                key={cx}
                cx={cx}
                cy={150}
                r="5"
                fill={COLORS.accent}
                opacity={
                  frame >= cOrder
                    ? 0.3 + 0.7 * Math.max(0, Math.sin(dotT - k * 1.1))
                    : 0
                }
              />
            ))}
          </svg>
        </div>

        {/* Right tile — bun compile meal prep */}
        <div
          style={{
            position: 'absolute',
            left: 422,
            top: 22,
            width: TILE_W,
            height: TILE_H,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FFF6F1',
            border: '2px solid rgba(232,69,28,0.26)',
            padding: '16px 18px',
            ...riseStyle(tileRIn, 22),
          }}
        >
          <TileHeader
            badge={ChefHat}
            tone="orange"
            kicker="bun compile"
            title="meal prep"
          />
          <div style={{position: 'relative', width: 342, height: 184, marginTop: 10}}>
            <svg
              width={342}
              height={184}
              viewBox="0 0 342 184"
              style={{display: 'block', overflow: 'visible'}}
            >
              {/* counter */}
              <line
                x1="8"
                y1="156"
                x2="334"
                y2="156"
                stroke={COLORS.rust}
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.3"
              />
              {/* prepped trays */}
              {[17, 124, 231].map((x) => (
                <g key={x}>
                  <rect
                    x={x}
                    y="98"
                    width="94"
                    height="42"
                    rx="10"
                    fill="#FFFFFF"
                    stroke={COLORS.rust}
                    strokeWidth="3"
                  />
                  {[0, 1, 2, 3].map((k) => (
                    <rect
                      key={k}
                      x={x + 12 + (k % 2) * 17}
                      y={108 + Math.floor(k / 2) * 12}
                      width="10"
                      height="10"
                      rx="2.5"
                      fill={COLORS.rustBright}
                      opacity="0.55"
                    />
                  ))}
                  <circle cx={x + 68} cy="116" r="6" fill={COLORS.rust} opacity="0.4" />
                  <circle cx={x + 78} cy="128" r="5" fill={COLORS.rust} opacity="0.3" />
                </g>
              ))}
              {/* chopping knife */}
              <g
                transform={`translate(150 ${6 + knifeY}) rotate(16 26 12)`}
              >
                <path
                  d="M0 4 L46 0 L46 22 L0 24 Z"
                  fill="#FFFFFF"
                  stroke={COLORS.rust}
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <rect x="46" y="4" width="24" height="14" rx="6" fill={COLORS.rust} />
              </g>
            </svg>
            {/* type labels over each tray */}
            {[19, 126, 233].map((left, i) => {
              const cLabel = cTypes + i * 6;
              const pop = springPop(frame, fps, cLabel, 12, 230, 0.6);
              return (
                <span
                  key={left}
                  style={{
                    position: 'absolute',
                    left,
                    top: 54,
                    width: 90,
                    height: 32,
                    boxSizing: 'border-box',
                    borderRadius: 999,
                    backgroundColor: '#FFFFFF',
                    border: '2px solid rgba(232,69,28,0.3)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: monoFontFamily,
                    fontSize: 24,
                    fontWeight: 700,
                    lineHeight: 1,
                    color: COLORS.rust,
                    opacity: frame >= cLabel ? Math.min(1, pop * 2.4) : 0,
                    transform: `scale(${0.75 + 0.25 * pop})`,
                  }}
                >
                  types
                </span>
              );
            })}
          </div>
        </div>

        {/* Express startup bars */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 330,
            width: 782,
            height: 166,
            ...riseStyle(barsIn, 16),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
            <Timer size={24} weight="bold" color={COLORS.secondary} />
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                lineHeight: 1,
                color: COLORS.secondary,
              }}
            >
              Express startup · time to first response
            </span>
          </div>
          <div
            style={{
              marginTop: 10,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            {BARS.map((bar, i) => {
              const start = cExpress + i * 6;
              const grow = easeProgress(frame, start, 24);
              const value = countUp(frame, start, 24, bar.target);
              const rowIn = enterAt(frame, start, 8);
              const heroPop = bar.hero ? hit(frame, c22, 6, 0.6) : 0;
              return (
                <div
                  key={bar.label}
                  style={{
                    height: 36,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    opacity: frame >= start ? rowIn : 0,
                    transform: `translateY(${(1 - rowIn) * 8}px)`,
                  }}
                >
                  <span
                    style={{
                      width: 124,
                      flex: '0 0 auto',
                      fontFamily: monoFontFamily,
                      fontSize: 25,
                      fontWeight: 700,
                      lineHeight: 1,
                      color: COLORS.ink,
                    }}
                  >
                    {bar.label}
                  </span>
                  <div style={{flex: 1}}>
                    <MeterBar
                      value={grow * (bar.target / BAR_MAX)}
                      color={bar.color}
                      height={16}
                      track="#F0EDE6"
                    />
                  </div>
                  <span
                    style={{
                      width: 104,
                      flex: '0 0 auto',
                      textAlign: 'right',
                      fontFamily: headingFontFamily,
                      fontSize: bar.hero ? 32 : 28,
                      fontWeight: 700,
                      lineHeight: 1,
                      color: bar.hero ? COLORS.rust : COLORS.ink,
                      transform: `scale(${1 + 0.12 * heroPop})`,
                      transformOrigin: 'right center',
                    }}
                  >
                    {Math.round(value)} ms
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Formula strip */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 516,
            width: 782,
            height: 92,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            ...riseStyle(formulaIn, 16),
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              height: 72,
              padding: '0 24px',
              borderRadius: 20,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.30)',
              color: COLORS.accent,
              fontFamily: headingFontFamily,
              fontSize: 31,
              fontWeight: 700,
              lineHeight: 1,
              whiteSpace: 'nowrap',
              transform: `scale(${0.88 + 0.12 * leftPop})`,
            }}
          >
            JIT cooks to order
          </span>
          <ArrowRight size={28} weight="bold" color={COLORS.secondary} />
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              height: 72,
              padding: '0 24px',
              borderRadius: 20,
              backgroundColor: '#FFF1EB',
              border: '2px solid rgba(232,69,28,0.30)',
              color: COLORS.rust,
              fontFamily: headingFontFamily,
              fontSize: 31,
              fontWeight: 700,
              lineHeight: 1,
              whiteSpace: 'nowrap',
              opacity: frame >= cAot ? Math.min(1, rightPop * 2.4) : 0,
              transform: `scale(${0.88 + 0.12 * rightPop})`,
            }}
          >
            AOT preps ahead
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
