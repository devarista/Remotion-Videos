import type {FC} from 'react';
import {Check, Flask, Timer} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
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
 * DELAY 2 — "In a 2024 study, models learned new facts slowly through
 * fine-tuning, and learning them made hallucinations climb. RAG beat
 * fine-tuning."
 */
export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cIn = cue('delay2', 0);
  const cModels = cue('delay2', 4);
  const cSlowly = cue('delay2', 8);
  const cLearning = cue('delay2', 12);
  const cHallucinations = cue('delay2', 15);
  const cClimb = cue('delay2', 16);
  const cRAG = cue('delay2', 17);
  const cBeat = cue('delay2', 18);

  const shellIn = enterAt(frame, cIn, 14);
  const headerIn = enterAt(frame, cIn, 12);
  const findingsIn = enterAt(frame, cModels, 12);
  const slowPop = springPop(frame, fps, cSlowly, 12, 230, 0.6);
  const slowMonoIn = enterAt(frame, cModels + 6, 10);
  const climbLabelIn = enterAt(frame, cHallucinations, 10);
  const climbLabelPop = springPop(frame, fps, cHallucinations, 12, 230, 0.6);
  const chartP = easeProgress(frame, cHallucinations, 24);
  const peakPop = springPop(frame, fps, cClimb, 10, 240, 0.6);
  const ragIn = enterAt(frame, cRAG, 12);
  const beatPop = springPop(frame, fps, cBeat, 11, 240, 0.6);
  const beatGlow = hit(frame, cBeat, 7, 0.55);

  const buddyHop =
    -4 * hit(frame, cSlowly + 2, 8, 0.55) -
    5 * hit(frame, cClimb + 2, 8, 0.55) -
    6 * hit(frame, cBeat + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cClimb, 5, 8, 0.85);

  return (
    <Layout beatIndex={2}>
      <SceneCard
        title="the 2024 study"
        reveal={[
          {at: cIn, bottom: 112},
          {at: cModels, bottom: 440},
          {at: cRAG, bottom: 540},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Study header */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 16,
            width: 782,
            height: 84,
            borderRadius: 20,
            backgroundColor: '#F8F6F0',
            border: `2px solid ${COLORS.cardBorder}`,
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '0 18px',
            ...riseStyle(headerIn, 18),
          }}
        >
          <IconBadge icon={Flask} tone="softAccent" size={48} />
          <div>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 30,
                fontWeight: 700,
                color: COLORS.ink,
                lineHeight: 1.05,
              }}
            >
              Gekhman et al. · EMNLP 2024
            </div>
            <div
              style={{
                marginTop: 2,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                color: COLORS.secondary,
                lineHeight: 1.1,
              }}
            >
              new-knowledge study · closed-book QA
            </div>
          </div>
        </div>

        {/* Findings card */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 124,
            width: 782,
            height: 304,
            borderRadius: 24,
            backgroundColor: '#F8F6F0',
            border: `2px solid ${COLORS.cardBorder}`,
            boxSizing: 'border-box',
            padding: '16px 22px',
            ...riseStyle(findingsIn, 20),
          }}
        >
          {/* finding 1: new facts learned slowly */}
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 32,
              fontWeight: 700,
              color: COLORS.ink,
              lineHeight: 1.05,
            }}
          >
            new facts through fine-tuning
          </div>
          <div
            style={{
              marginTop: 10,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              height: 46,
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                height: 46,
                padding: '0 16px',
                borderRadius: 999,
                backgroundColor: COLORS.accentSoft,
                border: '2px solid rgba(47,91,255,0.3)',
                color: COLORS.accent,
                fontFamily: headingFontFamily,
                fontSize: 28,
                fontWeight: 700,
                lineHeight: 1,
                whiteSpace: 'nowrap',
                opacity: frame >= cSlowly ? Math.min(1, slowPop * 2.4) : 0,
                transform: `scale(${0.8 + 0.2 * slowPop})`,
                transformOrigin: 'left center',
              }}
            >
              <Timer size={26} weight="bold" color={COLORS.accent} />
              learned much slower
            </span>
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
                ...riseStyle(slowMonoIn, 8),
              }}
            >
              than facts already known
            </span>
          </div>

          {/* finding 2: hallucination curve */}
          <div
            style={{
              marginTop: 14,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              height: 166,
            }}
          >
            <div style={{width: 252, flexShrink: 0}}>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 36,
                  fontWeight: 700,
                  lineHeight: 1.06,
                  letterSpacing: '-0.015em',
                  color: '#D92D2D',
                  opacity: climbLabelIn,
                  transform: `translateY(${(1 - climbLabelIn) * 10}px) scale(${
                    0.86 + 0.14 * climbLabelPop
                  })`,
                  transformOrigin: 'left center',
                }}
              >
                hallucinations
                <br />
                climb
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 600,
                  color: COLORS.secondary,
                  opacity: climbLabelIn,
                }}
              >
                as new facts get learned
              </div>
            </div>

            <svg
              width={472}
              height={164}
              viewBox="0 0 472 164"
              fill="none"
              style={{display: 'block', overflow: 'visible'}}
              aria-hidden="true"
            >
              <defs>
                <clipPath id="d2-chart-clip">
                  <rect x="0" y="0" width={chartP * 472} height="164" />
                </clipPath>
              </defs>
              <line x1="20" y1="144" x2="452" y2="144" stroke="#D9D5CC" strokeWidth="4" strokeLinecap="round" />
              <line x1="20" y1="16" x2="20" y2="144" stroke="#D9D5CC" strokeWidth="4" strokeLinecap="round" />
              <g clipPath="url(#d2-chart-clip)">
                <polygon
                  points="28,136 96,128 162,110 228,90 296,62 360,36 432,22 432,144 28,144"
                  fill="rgba(239,68,68,0.10)"
                />
                <polyline
                  points="28,136 96,128 162,110 228,90 296,62 360,36 432,22"
                  fill="none"
                  stroke={COLORS.error}
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
              {chartP > 0.9 ? (
                <circle
                  cx="432"
                  cy="22"
                  r={9 * (0.7 + 0.3 * peakPop)}
                  fill={COLORS.error}
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  opacity={Math.min(1, peakPop * 2.2)}
                />
              ) : null}
            </svg>
          </div>
        </div>

        {/* Result row: RAG beat fine-tuning */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 452,
            width: 782,
            height: 76,
            borderRadius: 22,
            backgroundColor: '#F4FBF7',
            border: '2px solid rgba(24,180,107,0.3)',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '0 18px',
            ...riseStyle(ragIn, 18),
          }}
        >
          <IconBadge icon={Check} tone="pass" size={44} radius={22} />
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 34,
              fontWeight: 700,
              color: COLORS.ink,
              lineHeight: 1,
            }}
          >
            RAG
          </span>
          {frame >= cBeat ? (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: 48,
                padding: '0 18px',
                borderRadius: 999,
                backgroundColor: '#FFFFFF',
                border: '2px solid rgba(24,180,107,0.45)',
                color: '#0E8A54',
                fontFamily: headingFontFamily,
                fontSize: 30,
                fontWeight: 700,
                lineHeight: 1,
                whiteSpace: 'nowrap',
                opacity: Math.min(1, beatPop * 2.4),
                transform: `scale(${0.8 + 0.2 * beatPop})`,
                transformOrigin: 'left center',
                boxShadow: `0 0 ${12 * beatGlow}px rgba(24,180,107,${0.3 * beatGlow})`,
              }}
            >
              beat fine-tuning
            </span>
          ) : null}
          <span
            style={{
              marginLeft: 'auto',
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 600,
              color: COLORS.secondary,
              whiteSpace: 'nowrap',
            }}
          >
            new-knowledge tests
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
