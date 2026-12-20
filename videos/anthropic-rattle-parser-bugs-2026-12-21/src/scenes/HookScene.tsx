import type {FC} from 'react';
import {Bug, CheckCircle, Question, SealCheck} from '@phosphor-icons/react';
import {interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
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
import {RattleBadge} from '../illustrations';

/**
 * HOOK — "Before you trust math proofs, see how Anthropic's new language
 * broke in 2 days. Why?"
 * Stacked reveal: proof tile ("math proofs") → Rattle code-reader tile
 * ("Anthropic's new language") that cracks red on "broke" with 3 bug chips →
 * orange 2 DAYS stat → blue WHY? strip. The proof seal stays intact.
 */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cBefore = cue('hook', 0); // "Before"
  const cMath = cue('hook', 3); // "math"
  const cAnthropic = cue('hook', 7); // "Anthropic's"
  const cBroke = cue('hook', 10); // "broke"
  const cTwoDays = cue('hook', 12); // "2 days"
  const cWhy = cue('hook', 14); // "Why?"

  const shellIn = enterAt(frame, cBefore, 14);
  const proofIn = enterAt(frame, cMath, 12);
  const rattleIn = enterAt(frame, cAnthropic, 12);
  const crackP = easeProgress(frame, cBroke, 10);
  const brokeP = tween(frame, cBroke, 8, 0, 1);
  const daysIn = enterAt(frame, cTwoDays, 12);
  const daysPop = springPop(frame, fps, cTwoDays, 11, 235, 0.65);
  const whyIn = enterAt(frame, cWhy, 10);
  const whyPop = springPop(frame, fps, cWhy + 1, 11, 235, 0.65);

  const bugPops = [0, 4, 8].map((d) => springPop(frame, fps, cBroke + d, 11, 235, 0.6));

  const buddyHop =
    -5 * hit(frame, cBroke + 2, 8, 0.55) - 6 * hit(frame, cWhy + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cWhy, 6, 8, 0.85);

  return (
    <Layout beatIndex={0}>
      <SceneCard
        title="rattle — new language"
        reveal={[
          {at: cMath, bottom: 124},
          {at: cAnthropic, bottom: 330},
          {at: cTwoDays, bottom: 424},
          {at: cWhy, bottom: 522},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — math proof tile (stays intact) */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 106,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.30)',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '0 18px',
            ...riseStyle(proofIn, 16),
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 36,
              backgroundColor: '#FFFFFF',
              border: `3px solid ${COLORS.accent}`,
              boxShadow: 'inset 0 0 0 4px #FFFFFF, inset 0 0 0 5.5px rgba(47,91,255,0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <SealCheck size={38} weight="fill" color={COLORS.accent} />
          </div>
          <div style={{minWidth: 0}}>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 36,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1.05,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              A math proof
            </div>
            <div
              style={{
                marginTop: 5,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                lineHeight: 1,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
              }}
            >
              BEFORE YOU TRUST IT
            </div>
          </div>
          <div
            style={{
              marginLeft: 'auto',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              height: 46,
              padding: '0 16px',
              borderRadius: 14,
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(47,91,255,0.32)',
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 0.4,
              color: COLORS.accent,
              whiteSpace: 'nowrap',
            }}
          >
            <CheckCircle size={25} weight="fill" color={COLORS.accent} />
            PROOF HOLDS
          </div>
        </div>

        {/* 2 — Rattle code reader tile; cracks red on "broke" */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 140,
            width: 782,
            height: 190,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: interpolateColors(brokeP, [0, 1], [
              '#FAF9F5',
              COLORS.errorSoft,
            ]),
            border: `2px solid ${interpolateColors(brokeP, [0, 1], [
              COLORS.cardBorder,
              'rgba(239,68,68,0.48)',
            ])}`,
            ...riseStyle(rattleIn, 18),
          }}
        >
          {/* identity */}
          <div
            style={{
              position: 'absolute',
              left: 16,
              top: 14,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <RattleBadge size={66} />
            <div>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 40,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  color: COLORS.ink,
                }}
              >
                Rattle
              </div>
              <div
                style={{
                  marginTop: 6,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  lineHeight: 1,
                  color: COLORS.secondary,
                  whiteSpace: 'nowrap',
                }}
              >
                code reader
                <span
                  style={{
                    padding: '4px 8px',
                    borderRadius: 7,
                    backgroundColor: COLORS.accentSoft,
                    color: COLORS.accent,
                    fontSize: 24,
                  }}
                >
                  parser
                </span>
              </div>
            </div>
          </div>

          {/* code mock on the right, crossed by the red crack */}
          <div
            style={{
              position: 'absolute',
              right: 16,
              top: 14,
              width: 316,
              height: 162,
              boxSizing: 'border-box',
              borderRadius: 18,
              backgroundColor: '#0D0F14',
              border: `2px solid ${interpolateColors(brokeP, [0, 1], [
                '#262A35',
                COLORS.error,
              ])}`,
              padding: '14px 16px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                lineHeight: 1.42,
                color: '#D7DCE6',
                whiteSpace: 'pre',
              }}
            >
              {'fn main() {\n  run(code);\n}'}
            </div>
            {frame >= cBroke ? (
              <svg
                width="316"
                height="162"
                viewBox="0 0 316 162"
                fill="none"
                style={{position: 'absolute', inset: 0, overflow: 'visible'}}
                aria-hidden="true"
              >
                <path
                  d="M304 8 L244 42 L268 72 L188 88 L206 118 L120 126 L132 154"
                  stroke={COLORS.error}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - crackP}
                />
              </svg>
            ) : null}
          </div>

          {/* 3 red bug chips pop on "broke" */}
          <div
            style={{
              position: 'absolute',
              left: 16,
              bottom: 12,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            {bugPops.map((pop, i) => (
              <span
                key={i}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: COLORS.error,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: frame >= cBroke + [0, 4, 8][i] ? Math.min(1, pop * 2.4) : 0,
                  transform: `scale(${0.5 + 0.5 * pop})`,
                  boxShadow: '0 6px 12px rgba(239,68,68,0.22)',
                }}
              >
                <Bug size={22} weight="fill" color="#FFFFFF" />
              </span>
            ))}
            <span
              style={{
                marginLeft: 6,
                fontFamily: headingFontFamily,
                fontSize: 31,
                fontWeight: 700,
                letterSpacing: '-0.015em',
                color: '#D92D2D',
                whiteSpace: 'nowrap',
                opacity: frame >= cBroke ? 1 : 0,
              }}
            >
              3 bugs
            </span>
          </div>
        </div>

        {/* 3 — orange 2 DAYS stat */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 346,
            width: 782,
            height: 78,
            boxSizing: 'border-box',
            borderRadius: 20,
            backgroundColor: '#FFF1EB',
            border: '2px solid rgba(232,69,28,0.32)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 22px',
            opacity: daysIn,
            transform: `translateY(${(1 - daysIn) * 14}px) scale(${
              0.97 + 0.03 * daysPop
            })`,
            transformOrigin: 'center center',
          }}
        >
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 52,
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1,
              color: COLORS.rust,
              whiteSpace: 'nowrap',
            }}
          >
            2 days
          </span>
          <span
            style={{
              marginLeft: 'auto',
              fontFamily: headingFontFamily,
              fontSize: 29,
              fontWeight: 600,
              letterSpacing: '-0.01em',
              color: COLORS.ink,
              whiteSpace: 'nowrap',
            }}
          >
            to find{' '}
            <span style={{fontWeight: 700, color: '#D92D2D'}}>3 bugs</span>
          </span>
        </div>

        {/* 4 — blue WHY? strip */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 440,
            width: 782,
            height: 82,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.32)',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '0 20px',
            ...riseStyle(whyIn, 14),
          }}
        >
          <span
            style={{
              width: 46,
              height: 46,
              borderRadius: 23,
              backgroundColor: COLORS.accent,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              transform: `scale(${0.82 + 0.18 * whyPop})`,
            }}
          >
            <Question size={27} weight="bold" color="#FFFFFF" />
          </span>
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 46,
              fontWeight: 700,
              letterSpacing: '-0.025em',
              lineHeight: 1,
              color: COLORS.accent,
              whiteSpace: 'nowrap',
              transform: `scale(${0.94 + 0.06 * whyPop})`,
              transformOrigin: 'left center',
            }}
          >
            Why?
          </span>
          <span
            style={{
              marginLeft: 'auto',
              fontFamily: headingFontFamily,
              fontSize: 28,
              fontWeight: 600,
              letterSpacing: '-0.01em',
              color: COLORS.ink,
              whiteSpace: 'nowrap',
            }}
          >
            the math proof still holds
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
