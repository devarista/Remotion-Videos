import type {FC} from 'react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  countUp,
  easeProgress,
  enterAt,
  fmtInt,
  fmtNum,
  hit,
  riseStyle,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * DELAY 2 — "Android's C and C++ code ran near 1,000 memory-safety bugs per
 * million lines. Its five million lines of Rust come in at 0.2."
 * Spectacle beat: window `density per million lines`; header enters on
 * "Android's"; the C/C++ row enters on "C" and its ink bar fills on "ran";
 * the Rust row enters on "Its", the ~5M-lines chip pops on "five", and the
 * orange 0.2 sliver + ring + counted value land on "0.2". No red (factual
 * comparison, not a wrong statement).
 */
export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();

  const cAndroid = cue('delay2', 0);
  const cC = cue('delay2', 1);
  const cRan = cue('delay2', 5);
  const c1000 = cue('delay2', 7);
  const cIts = cue('delay2', 13);
  const cFive = cue('delay2', 14);
  const cRust = cue('delay2', 18);
  const cCome = cue('delay2', 19);
  const c02 = cue('delay2', 22);

  const shellIn = enterAt(frame, cAndroid, 14);
  const headIn = enterAt(frame, cAndroid, 11);
  const cRowIn = enterAt(frame, cC, 12);
  const cBar = easeProgress(frame, cRan, 24);
  const cCount = countUp(frame, c1000, 20, 1000);
  const cCountIn = enterAt(frame, c1000, 8);
  const rustRowIn = enterAt(frame, cIts, 12);
  const chipIn = enterAt(frame, cFive, 11);
  const sliverP = easeProgress(frame, cCome, 14);
  const lensIn = enterAt(frame, c02, 10);
  const rustCountIn = enterAt(frame, c02, 8);
  const rustCount = countUp(frame, c02, 16, 0.2);
  const rustPop = hit(frame, c02 + 1, 8, 0.55);
  const crabWiggle = wiggle(frame, cRust, 7, 8, 0.85);

  const buddyHop = -6 * hit(frame, c02 + 1, 8, 0.55) - 5 * hit(frame, cRan + 1, 8, 0.55);

  return (
    <Layout beatIndex={2}>
      <SceneCard
        title="density per million lines"
        reveal={[
          {at: cAndroid, bottom: 72},
          {at: cC, bottom: 254},
          {at: cIts, bottom: 534},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
      >
        {/* 1 — header strip */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 54,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            ...riseStyle(headIn, 12),
          }}
        >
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
            MEMORY-SAFETY BUGS PER MILLION LINES
          </div>
          <div
            style={{
              padding: '9px 16px',
              borderRadius: 999,
              backgroundColor: COLORS.accentSoft,
              border: '1.5px solid rgba(47,91,255,0.30)',
              fontFamily: headingFontFamily,
              fontSize: 23,
              fontWeight: 700,
              lineHeight: 1,
              color: COLORS.accent,
              whiteSpace: 'nowrap',
            }}
          >
            lower is better
          </div>
        </div>

        {/* 2 — C / C++ row */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 86,
            width: 782,
            height: 168,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '18px 22px 18px',
            overflow: 'hidden',
            ...riseStyle(cRowIn, 16),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <DevIcon name="c" size={52} />
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 34,
                fontWeight: 700,
                letterSpacing: '-0.025em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              existing code
            </div>
            <div
              style={{
                marginLeft: 'auto',
                display: 'flex',
                alignItems: 'baseline',
                gap: 8,
                opacity: cCountIn,
                transform: `translateY(${(1 - cCountIn) * 10}px)`,
              }}
            >
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 64,
                  fontWeight: 700,
                  letterSpacing: '-0.045em',
                  lineHeight: 0.9,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                ~{fmtInt(cCount)}
              </span>
            </div>
          </div>
          <div
            style={{
              marginTop: 20,
              width: '100%',
              height: 30,
              borderRadius: 999,
              backgroundColor: '#ECE9E1',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 999,
                backgroundColor: COLORS.ink,
                transformOrigin: 'left center',
                transform: `scaleX(${cBar})`,
              }}
            />
          </div>
          <div
            style={{
              marginTop: 10,
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: monoFontFamily,
              fontSize: 22,
              fontWeight: 600,
              lineHeight: 1,
              color: COLORS.secondary,
              opacity: cBar,
            }}
          >
            <span>HISTORICAL DENSITY</span>
            <span>per MLOC</span>
          </div>
        </div>

        {/* 3 — Rust row (orange hero) */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 272,
            width: 782,
            height: 262,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FFF7F3',
            border: '2px solid rgba(232,69,28,0.30)',
            padding: '20px 22px 18px',
            overflow: 'hidden',
            ...riseStyle(rustRowIn, 16),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <DevIcon name="rust" size={54} />
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 36,
                fontWeight: 700,
                letterSpacing: '-0.025em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              new code
            </div>
            <div
              style={{
                ...riseStyle(chipIn, 8),
                padding: '9px 15px',
                borderRadius: 999,
                backgroundColor: '#FFE8DC',
                border: '1.5px solid rgba(232,69,28,0.30)',
                fontFamily: headingFontFamily,
                fontSize: 24,
                fontWeight: 700,
                lineHeight: 1,
                color: COLORS.rust,
                whiteSpace: 'nowrap',
                transformOrigin: 'left center',
              }}
            >
              ~5M lines
            </div>
            <div
              style={{
                marginLeft: 'auto',
                display: 'flex',
                alignItems: 'baseline',
                gap: 10,
                opacity: rustCountIn,
                transform: `translateY(${(1 - rustCountIn) * 12}px) scale(${
                  1 + 0.05 * rustPop
                })`,
                transformOrigin: 'right center',
              }}
            >
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 78,
                  fontWeight: 700,
                  letterSpacing: '-0.05em',
                  lineHeight: 0.9,
                  color: COLORS.rust,
                  whiteSpace: 'nowrap',
                }}
              >
                {fmtNum(rustCount, 1)}
              </span>
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 24,
                  fontWeight: 600,
                  color: COLORS.secondary,
                  whiteSpace: 'nowrap',
                }}
              >
                per MLOC
              </span>
            </div>
          </div>

          {/* true-scale track with tiny orange sliver + focus ring */}
          <div style={{position: 'relative', marginTop: 26}}>
            <div
              style={{
                width: '100%',
                height: 30,
                borderRadius: 999,
                backgroundColor: '#F3E7E0',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: 14,
                  height: '100%',
                  borderRadius: 999,
                  backgroundColor: COLORS.rust,
                  transformOrigin: 'left center',
                  transform: `scaleX(${sliverP})`,
                  boxShadow: '0 0 12px rgba(232,69,28,0.35)',
                }}
              />
            </div>
            <div
              style={{
                position: 'absolute',
                left: -8,
                top: -8,
                width: 46,
                height: 46,
                borderRadius: 23,
                border: `2.5px solid rgba(232,69,28,${0.55 * lensIn})`,
                backgroundColor: `rgba(232,69,28,${0.08 * lensIn})`,
                transform: `scale(${0.8 + 0.2 * lensIn})`,
                pointerEvents: 'none',
              }}
            />
          </div>
          <div
            style={{
              marginTop: 12,
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: monoFontFamily,
              fontSize: 22,
              fontWeight: 600,
              lineHeight: 1,
              color: COLORS.secondary,
              ...riseStyle(lensIn, 6),
            }}
          >
            <span>TRUE SCALE · FIRST-PARTY CODE</span>
            <span style={{color: COLORS.rust}}>0.2 per million</span>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
