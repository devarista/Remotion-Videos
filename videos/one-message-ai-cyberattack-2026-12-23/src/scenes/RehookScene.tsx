import type {FC} from 'react';
import {Receipt, TrendUp} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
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
 * REHOOK — "Left unchecked, that turns into a permanent tax on every business."
 * Dark ink card (story-structure hinge): unchecked lever flips red on "unchecked";
 * PERMANENT TAX slams in rust on "permanent tax"; a rising red bill tape
 * (spend counter) ticks up on "every business".
 */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cLeft = cue('rehook', 0); // "Left"
  const cUnchecked = cue('rehook', 1); // "unchecked,"
  const cThat = cue('rehook', 2); // "that"
  const cTurns = cue('rehook', 3); // "turns"
  const cInto = cue('rehook', 4); // "into"
  const cA = cue('rehook', 5); // "a"
  const cPermanent = cue('rehook', 6); // "permanent"
  const cTax = cue('rehook', 7); // "tax"
  const cOn = cue('rehook', 8); // "on"
  const cEvery = cue('rehook', 9); // "every"
  const cBusiness = cue('rehook', 10); // "business."

  const shellIn = enterAt(frame, cLeft, 14);
  const leverIn = enterAt(frame, cTurns, 12);
  const uncheckedTone = tween(frame, cUnchecked, 10, 0, 1);
  const leverTilt = easeProgress(frame, cUnchecked, 22);
  const taxIn = enterAt(frame, cInto, 12);
  const taxPop = springPop(frame, fps, cPermanent, 11, 235, 0.65);
  const taxPulse = hit(frame, cTax, 8, 0.55);
  const tapeIn = enterAt(frame, cOn, 10);
  const spend = countUp(frame, cEvery, 22, 100);
  const spendPulse = hit(frame, cBusiness, 8, 0.55);

  const buddyHop =
    -6 * hit(frame, cTax + 1, 8, 0.55) - 5 * hit(frame, cBusiness + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cTax, 6, 8, 0.85);

  const leverBg = `rgba(239,68,68,${0.12 + 0.22 * uncheckedTone})`;

  return (
    <Layout beatIndex={3}>
      <SceneCard
        title="left unchecked"
        reveal={[{at: cLeft, bottom: 566}]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
        contentStyle={{backgroundColor: COLORS.ink}}
      >
        {/* rising staircase — climbing tax per release, behind the hero */}
        <svg
          width={782}
          height={320}
          viewBox="0 0 782 320"
          fill="none"
          style={{position: 'absolute', left: 0, top: 148, overflow: 'visible'}}
        >
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const p = easeProgress(frame, cInto + i * 4, 14);
            const w = 92;
            const h = 34 + i * 46;
            const x = 30 + i * 122;
            const y = 320 - h;
            return (
              <g key={i} opacity={0.25 + 0.75 * p}>
                <rect
                  x={x}
                  y={y + (1 - p) * 14}
                  width={w}
                  height={h * p}
                  rx={10}
                  fill="#ef4444"
                  opacity={0.14 + 0.1 * i}
                />
                <rect
                  x={x}
                  y={y + (1 - p) * 14}
                  width={w}
                  height={8}
                  rx={4}
                  fill="#ef4444"
                  opacity={0.5 + 0.5 * p}
                />
              </g>
            );
          })}
          {/* rising trend line */}
          <polyline
            points={Array.from({length: 6}, (_, i) => {
              const x = 30 + i * 122 + 46;
              const y = 320 - (34 + i * 46) - 14;
              return `${x},${y}`;
            }).join(' ')}
            stroke="#ef4444"
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            opacity={enterAt(frame, cEvery, 10)}
          />
        </svg>
        {/* unchecked lever */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 112,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: leverBg,
            border: `2px solid rgba(239,68,68,${0.3 + 0.3 * uncheckedTone})`,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '0 22px',
            opacity: leverIn,
            transform: `translateY(${(1 - leverIn) * 12}px)`,
          }}
        >
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 1.4,
              color: '#FF8A8A',
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            LEFT
          </span>
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 44,
              fontWeight: 700,
              letterSpacing: '-0.025em',
              color: '#FFFFFF',
              lineHeight: 1,
              whiteSpace: 'nowrap',
              transform: `rotate(${-4 * leverTilt}deg)`,
              transformOrigin: 'left center',
            }}
          >
            unchecked
          </span>
          <span
            style={{
              marginLeft: 'auto',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              height: 44,
              padding: '0 14px',
              borderRadius: 999,
              backgroundColor: COLORS.error,
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 700,
              color: '#FFFFFF',
              lineHeight: 1,
              whiteSpace: 'nowrap',
              opacity: uncheckedTone,
              transform: `scale(${0.9 + 0.1 * uncheckedTone})`,
              transformOrigin: 'right center',
            }}
          >
            ESCALATES
            <TrendUp size={20} weight="bold" color="#FFFFFF" />
          </span>
        </div>

        {/* PERMANENT TAX hero */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 148,
            width: 782,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 6,
            opacity: taxIn,
            transform: `translateY(${(1 - taxIn) * 14}px) scale(${
              (0.96 + 0.04 * taxPop) * (1 + 0.02 * taxPulse)
            })`,
            transformOrigin: 'center center',
          }}
        >
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 40,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: '#AEB6C4',
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            a permanent tax
          </div>
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 128,
              fontWeight: 700,
              letterSpacing: '-0.045em',
              lineHeight: 0.95,
              color: COLORS.rustBright,
              whiteSpace: 'nowrap',
            }}
          >
            PERMANENT
          </div>
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 128,
              fontWeight: 700,
              letterSpacing: '-0.045em',
              lineHeight: 0.95,
              color: COLORS.rustBright,
              whiteSpace: 'nowrap',
            }}
          >
            TAX
          </div>
        </div>

        {/* rising bill tape */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 452,
            width: 782,
            height: 96,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: '#FFFFFF',
            border: '2px solid #E6E2D8',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '0 20px',
            opacity: tapeIn,
            transform: `translateY(${(1 - tapeIn) * 12}px)`,
          }}
        >
          <span
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              backgroundColor: COLORS.errorSoft,
              border: '1.5px solid rgba(239,68,68,0.34)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Receipt size={32} weight="fill" color={COLORS.error} />
          </span>
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 36,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: COLORS.ink,
              lineHeight: 1,
              whiteSpace: 'nowrap',
              transform: `scale(${1 + 0.03 * spendPulse})`,
              transformOrigin: 'left center',
            }}
          >
            every business pays
          </span>
          <span
            style={{
              marginLeft: 'auto',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              gap: 6,
            }}
          >
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontFamily: monoFontFamily,
                fontSize: 26,
                fontWeight: 700,
                color: '#D92D2D',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              <svg width={44} height={28} viewBox="0 0 44 28" fill="none" style={{overflow: 'visible'}}>
                <path
                  d="M4 24 L16 16 L24 19 L36 6"
                  stroke="#ef4444"
                  strokeWidth={4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  style={{
                    strokeDasharray: 44,
                    strokeDashoffset: 44 * (1 - spend / 100),
                  }}
                />
                <path d="M30 4 L38 5 L37 13" stroke="#ef4444" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
              spend climbs
            </span>
            <span
              style={{
                display: 'block',
                width: 180,
                height: 14,
                borderRadius: 7,
                backgroundColor: '#F0EDE6',
                overflow: 'hidden',
              }}
            >
              <span
                style={{
                  display: 'block',
                  width: '100%',
                  height: '100%',
                  borderRadius: 7,
                  backgroundColor: COLORS.error,
                  transformOrigin: 'left center',
                  transform: `scaleX(${spend / 100})`,
                }}
              />
            </span>
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 26,
                fontWeight: 700,
                color: '#D92D2D',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              every release
            </span>
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
