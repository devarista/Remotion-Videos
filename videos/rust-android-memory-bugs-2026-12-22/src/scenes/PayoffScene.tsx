import type {FC} from 'react';
import {Repeat} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard, ToneBadge} from '../../../../src/shared/components/SceneKit';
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
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {CaveatGlyph} from '../illustrations';

/**
 * PAYOFF — "Memory-safety bugs fell below 20% of Android's total in 2025.
 * Rust changes roll back 4x less. The catch: the 0.2 rests on one pre-release
 * near-miss, CVE-2025-48530."
 * Window `android memory safety · 2025`: share card with `under 20%` + ring
 * fills on "20%"; rollback card enters on "Rust" with the 4x counter landing
 * on "4x"; red-bordered caveat card (sample size 1, CVE-2025-48530 chip)
 * enters on "The", CVE chip pops on "CVE-2025-48530". Orange = hero metrics,
 * green = improvement, red = caveat only.
 */
export const PayoffScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cMemory = cue('payoff', 0);
  const cBelow = cue('payoff', 3);
  const c20 = cue('payoff', 4);
  const cRust = cue('payoff', 10);
  const cRoll = cue('payoff', 12);
  const c4x = cue('payoff', 14);
  const cThe = cue('payoff', 16);
  const cCatch = cue('payoff', 17);
  const cCve = cue('payoff', 25);

  const shellIn = enterAt(frame, cMemory, 14);
  const cardAIn = enterAt(frame, cMemory, 13);
  const ringP = easeProgress(frame, c20, 24);
  const ringIn = enterAt(frame, c20, 12);
  const cardBIn = enterAt(frame, cRust, 12);
  const rollBadgeIn = enterAt(frame, cRoll, 10);
  const val2In = enterAt(frame, c4x, 8);
  const count4x = countUp(frame, c4x, 18, 4);
  const cardCIn = enterAt(frame, cThe, 12);
  const catchIn = enterAt(frame, cCatch, 10);
  const cvePop = springPop(frame, fps, cCve, 11, 235, 0.65);
  const cvePulse = hit(frame, cCve + 1, 8, 0.55);

  const buddyHop =
    -6 * hit(frame, c20 + 2, 8, 0.55) -
    6 * hit(frame, c4x + 1, 8, 0.55) -
    5 * hit(frame, cCve + 1, 8, 0.55);

  const R = 50;
  const CIRC = 2 * Math.PI * R;
  const arc = ringP * 0.2; // "below 20%" shown as a 20% share arc

  return (
    <Layout beatIndex={5}>
      <SceneCard
        title="android memory safety · 2025"
        reveal={[
          {at: cMemory, bottom: 208},
          {at: cRust, bottom: 356},
          {at: cThe, bottom: 572},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
      >
        {/* 1 — memory-safety share card */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 190,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '18px 24px',
            display: 'flex',
            alignItems: 'center',
            gap: 22,
            overflow: 'hidden',
            ...riseStyle(cardAIn, 16),
          }}
        >
          <div style={{minWidth: 0, flex: 1}}>
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1.0,
                lineHeight: 1,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              MEMORY-SAFETY BUGS · 2025
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: headingFontFamily,
                fontSize: 74,
                fontWeight: 700,
                letterSpacing: '-0.045em',
                lineHeight: 0.95,
                color: COLORS.rust,
                whiteSpace: 'nowrap',
              }}
            >
              under 20%
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: headingFontFamily,
                fontSize: 27,
                fontWeight: 600,
                lineHeight: 1.05,
                color: COLORS.secondary,
                ...riseStyle(enterAt(frame, cBelow, 10), 8),
              }}
            >
              of Android's total vulnerabilities
            </div>
          </div>
          <div
            style={{
              position: 'relative',
              width: 132,
              height: 132,
              flexShrink: 0,
              opacity: ringIn,
              transform: `scale(${0.92 + 0.08 * ringIn})`,
            }}
          >
            <svg width={132} height={132} viewBox="0 0 132 132" style={{display: 'block'}}>
              <circle cx="66" cy="66" r={R} fill="none" stroke="#ECE9E1" strokeWidth="14" />
              <circle
                cx="66"
                cy="66"
                r={R}
                fill="none"
                stroke={COLORS.rust}
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={`${CIRC * arc} ${CIRC}`}
                transform="rotate(-90 66 66)"
              />
            </svg>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: monoFontFamily,
                fontSize: 21,
                fontWeight: 600,
                lineHeight: 1.1,
                color: COLORS.secondary,
                textAlign: 'center',
              }}
            >
              of total
            </div>
          </div>
        </div>

        {/* 2 — rollback metric card */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 224,
            width: 782,
            height: 132,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            overflow: 'hidden',
            ...riseStyle(cardBIn, 16),
          }}
        >
          <div style={{opacity: rollBadgeIn, display: 'flex'}}>
            <ToneBadge icon={Repeat} tone="green" size={64} />
          </div>
          <div style={{minWidth: 0, flex: 1}}>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 34,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              lower rollback rate
            </div>
            <div
              style={{
                marginTop: 7,
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 600,
                lineHeight: 1,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              medium and large Rust changes
            </div>
          </div>
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 84,
              fontWeight: 700,
              letterSpacing: '-0.05em',
              lineHeight: 1,
              color: COLORS.rust,
              whiteSpace: 'nowrap',
              opacity: val2In,
              transform: `translateY(${(1 - val2In) * 12}px)`,
            }}
          >
            {fmtInt(count4x)}x
          </div>
        </div>

        {/* 3 — caveat card (red = caution) */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 372,
            width: 782,
            height: 200,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: COLORS.errorSoft,
            border: '2px solid rgba(239,68,68,0.40)',
            padding: '18px 22px',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            overflow: 'hidden',
            ...riseStyle(cardCIn, 16),
          }}
        >
          <div
            style={{
              opacity: catchIn,
              transform: `scale(${0.85 + 0.15 * catchIn})`,
              transformOrigin: 'center center',
              display: 'flex',
              flexShrink: 0,
            }}
          >
            <CaveatGlyph size={84} />
          </div>
          <div style={{minWidth: 0, flex: 1}}>
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1.0,
                lineHeight: 1,
                color: COLORS.error,
                whiteSpace: 'nowrap',
              }}
            >
              THE CATCH · SAMPLE SIZE: 1
            </div>
            <div
              style={{
                marginTop: 12,
                display: 'flex',
                alignItems: 'baseline',
                gap: 10,
                ...riseStyle(catchIn, 8),
              }}
            >
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 46,
                  fontWeight: 700,
                  letterSpacing: '-0.04em',
                  lineHeight: 1,
                  color: COLORS.rust,
                  whiteSpace: 'nowrap',
                }}
              >
                0.2
              </span>
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 29,
                  fontWeight: 600,
                  lineHeight: 1.05,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                rests on one pre-release near-miss
              </span>
            </div>
            <div
              style={{
                marginTop: 12,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '8px 14px',
                  borderRadius: 999,
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid rgba(239,68,68,0.40)',
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  lineHeight: 1,
                  color: COLORS.error,
                  whiteSpace: 'nowrap',
                  opacity: enterAt(frame, cCve, 8),
                  transform: `scale(${0.82 + 0.18 * cvePop + 0.04 * cvePulse})`,
                  transformOrigin: 'left center',
                }}
              >
                CVE-2025-48530
              </span>
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 25,
                  fontWeight: 600,
                  color: COLORS.secondary,
                  whiteSpace: 'nowrap',
                  opacity: enterAt(frame, cCve + 3, 8),
                }}
              >
                CrabbyAVIF · caught pre-release
              </span>
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
