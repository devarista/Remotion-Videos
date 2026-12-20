import type {FC} from 'react';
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
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {OpenBookGlyph, WeightsGlyph} from '../illustrations';

/**
 * ANSWER — "RAG is an open-book exam. The model reads the right page first.
 * Fine-tuning is studying a week early. It builds a habit, not a lookup.
 * RAG is facts; fine-tuning is form."
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cRAG = cue('answer', 0);
  const cExam = cue('answer', 4);
  const cReads = cue('answer', 7);
  const cFirst = cue('answer', 11);
  const firstPulse = hit(frame, cFirst, 6, 0.55);
  const cFineTune = cue('answer', 12);
  const cEarly = cue('answer', 17);
  const cBuilds = cue('answer', 18);
  const cLookup = cue('answer', 24);
  const cRAG2 = cue('answer', 25);
  const cFacts = cue('answer', 27);
  const cForm = cue('answer', 30);

  const shellIn = enterAt(frame, cRAG, 14);

  const ragTileIn = enterAt(frame, cRAG, 12);
  const ragLabelIn = enterAt(frame, cExam, 10);
  const ragSubIn = enterAt(frame, cFirst, 10);
  const readP = easeProgress(frame, cReads, 16);

  const guardIn = enterAt(frame, cFineTune, 12);
  const guardPop = springPop(frame, fps, cFineTune, 12, 220, 0.6);
  const guardLabelIn = enterAt(frame, cEarly, 10);
  const loopP = easeProgress(frame, cBuilds, 18);
  const lookupPop = springPop(frame, fps, cLookup, 12, 230, 0.6);

  const formulaIn = enterAt(frame, cRAG2, 12);
  const factsP = enterAt(frame, cFacts, 12);
  const factsPop = hit(frame, cFacts, 6, 0.55);
  const formP = enterAt(frame, cForm, 12);
  const formPop = hit(frame, cForm, 6, 0.55);

  const buddyHop =
    -4 * hit(frame, cReads + 2, 8, 0.55) -
    4 * hit(frame, cFacts + 2, 8, 0.55) -
    6 * hit(frame, cForm + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cFineTune, 5, 8, 0.85) + wiggle(frame, cForm, 6, 8, 0.85);

  const pillBase: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '18px 26px',
    borderRadius: 18,
    border: '2px solid',
    fontFamily: headingFontFamily,
    fontSize: 31,
    fontWeight: 700,
    letterSpacing: '-0.01em',
    lineHeight: 1,
    whiteSpace: 'nowrap',
  };

  return (
    <Layout beatIndex={4}>
      <SceneCard
        title="the exam model"
        reveal={[
          {at: cRAG, bottom: 330},
          {at: cRAG2, bottom: 570},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Two tiles: RAG open-book exam / fine-tuning studying a week early */}
        <div style={{position: 'absolute', left: 20, top: 20, width: 786, height: 300}}>
          {/* RAG tile */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 384,
              height: 300,
              borderRadius: 26,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.24)',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              paddingTop: 8,
              ...riseStyle(ragTileIn, 22),
            }}
          >
            <OpenBookGlyph width={180} height={162} highlight={readP} arrowPulse={firstPulse} />
            <div style={{marginTop: 4, textAlign: 'center', ...riseStyle(ragLabelIn, 10)}}>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 34,
                  fontWeight: 700,
                  color: COLORS.ink,
                  lineHeight: 1.05,
                }}
              >
                RAG
              </div>
              <div
                style={{
                  marginTop: 2,
                  fontFamily: headingFontFamily,
                  fontSize: 28,
                  fontWeight: 700,
                  color: COLORS.accent,
                  lineHeight: 1.1,
                }}
              >
                open-book exam
              </div>
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                color: COLORS.secondary,
                lineHeight: 1.1,
                ...riseStyle(ragSubIn, 8),
              }}
            >
              right page first
            </div>
          </div>

          {/* Fine-tuning tile */}
          <div
            style={{
              position: 'absolute',
              left: 402,
              top: 0,
              width: 384,
              height: 300,
              borderRadius: 26,
              backgroundColor: '#F8F6F0',
              border: `2px solid ${COLORS.cardBorder}`,
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              paddingTop: 8,
              opacity: guardIn,
              transform: `translateY(${(1 - guardIn) * 22}px) scale(${
                0.94 + 0.06 * guardPop
              })`,
            }}
          >
            <WeightsGlyph width={180} height={162} loop={loopP} />
            <div
              style={{
                marginTop: 4,
                textAlign: 'center',
                opacity: guardLabelIn,
                transform: `translateY(${(1 - guardLabelIn) * 10}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 34,
                  fontWeight: 700,
                  color: COLORS.ink,
                  lineHeight: 1.05,
                }}
              >
                Fine-tuning
              </div>
              <div
                style={{
                  marginTop: 2,
                  fontFamily: headingFontFamily,
                  fontSize: 28,
                  fontWeight: 700,
                  color: '#4B5563',
                  lineHeight: 1.1,
                }}
              >
                studying a week early
              </div>
            </div>
            {frame >= cLookup ? (
              <span
                style={{
                  marginTop: 8,
                  display: 'inline-flex',
                  alignItems: 'center',
                  height: 38,
                  padding: '0 14px',
                  borderRadius: 999,
                  backgroundColor: '#FFFFFF',
                  border: '2px solid rgba(13,15,20,0.2)',
                  color: COLORS.ink,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  opacity: Math.min(1, lookupPop * 2.4),
                  transform: `scale(${0.8 + 0.2 * lookupPop})`,
                }}
              >
                not a lookup
              </span>
            ) : null}
          </div>
        </div>

        {/* Formula strip */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 446,
            width: 786,
            height: 120,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            ...riseStyle(formulaIn, 16),
          }}
        >
          <span
            style={{
              ...pillBase,
              backgroundColor: interpolateColors(factsP, [0, 1], ['#F4F2EC', COLORS.accentSoft]),
              borderColor: interpolateColors(factsP, [0, 1], [
                'rgba(13,15,20,0.12)',
                'rgba(47,91,255,0.45)',
              ]),
              color: interpolateColors(factsP, [0, 1], [COLORS.secondary, COLORS.accent]),
              transform: `scale(${1 + 0.05 * factsPop})`,
            }}
          >
            RAG = FACTS
          </span>
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 44,
              fontWeight: 700,
              color: COLORS.secondary,
              opacity: 0.6,
            }}
          >
            ·
          </span>
          <span
            style={{
              ...pillBase,
              backgroundColor: interpolateColors(formP, [0, 1], ['#F4F2EC', COLORS.ink]),
              borderColor: interpolateColors(formP, [0, 1], ['rgba(13,15,20,0.12)', COLORS.ink]),
              color: interpolateColors(formP, [0, 1], [COLORS.secondary, '#FFFFFF']),
              transform: `scale(${1 + 0.05 * formPop})`,
            }}
          >
            FINE-TUNING = FORM
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
