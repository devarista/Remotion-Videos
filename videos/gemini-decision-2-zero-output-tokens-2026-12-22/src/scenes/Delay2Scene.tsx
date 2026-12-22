import type {FC} from 'react';
import {Brain, ChatCircleDots, CursorText} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {MeterBar, SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  easeProgress,
  enterAt,
  hit,
  range,
  riseStyle,
  springPop,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

const TYPED = 'Yes, here is the full answer...';

/**
 * DELAY 2 — "A normal model answers yes or no by writing a sentence.
 * Reasoning models bill thinking tokens too."
 * Window `the old way`: the contract question bubble lands on "A"; the answer
 * bubble starts on "answers", says "Yes," on "yes", then types the rest of
 * the sentence from "writing" while a red OUTPUT TOKENS meter climbs. On
 * "Reasoning" a red-billed thinking-token row mounts; the BILLED pill pops on
 * "bill" and its meter fills on "thinking". Red = the paid cost only.
 */
export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cA = cue('delay2', 0); // "A"
  const cAnswers = cue('delay2', 3); // "answers"
  const cYes = cue('delay2', 4); // "yes"
  const cWriting = cue('delay2', 8); // "writing"
  const cSentence = cue('delay2', 10); // "sentence."
  const cReasoning = cue('delay2', 11); // "Reasoning"
  const cBill = cue('delay2', 13); // "bill"
  const cThinking = cue('delay2', 14); // "thinking"
  const cToo = cue('delay2', 16); // "too."

  const shellIn = enterAt(frame, cA, 14);
  const promptIn = enterAt(frame, cA, 12);
  const answerIn = enterAt(frame, cAnswers, 12);
  const yesIn = enterAt(frame, cYes, 10);
  const typeT = range(frame, cWriting, cSentence + 8, 0, 1);
  const typedCount = Math.floor(typeT * TYPED.length);
  const cursorOn = frame >= cYes && Math.floor((frame - cYes) / 8) % 2 === 0;
  const outMeter = easeProgress(frame, cWriting, 30);
  const reasonIn = enterAt(frame, cReasoning, 12);
  const billPop = springPop(frame, fps, cBill, 11, 235, 0.65);
  const billPulse = hit(frame, cBill, 8, 0.55);
  const thinkMeter = easeProgress(frame, cThinking, 26);
  const tooPulse = hit(frame, cToo, 8, 0.55);

  const buddyHop =
    -5 * hit(frame, cBill + 1, 8, 0.55) - 5 * hit(frame, cToo + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cBill, 6, 8, 0.85);

  return (
    <Layout beatIndex={2}>
      <SceneCard
        title="the old way"
        reveal={[
          {at: cA, bottom: 114},
          {at: cAnswers, bottom: 396},
          {at: cReasoning, bottom: 606},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — the prompt */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 96,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            ...riseStyle(promptIn, 14),
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.24)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <ChatCircleDots size={38} weight="fill" color={COLORS.accent} />
          </div>
          <div
            style={{
              flex: 1,
              height: 86,
              boxSizing: 'border-box',
              borderRadius: 24,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.30)',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '0 22px',
            }}
          >
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1.2,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
              }}
            >
              ASK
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
              }}
            >
              Is this contract signed?
            </span>
          </div>
        </div>

        {/* 2 — the written answer + red output-token meter */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 128,
            width: 782,
            height: 268,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '20px 22px',
            ...riseStyle(answerIn, 16),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                backgroundColor: '#FFFFFF',
                border: `2px solid ${COLORS.cardBorder}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <CursorText size={28} weight="bold" color={COLORS.ink} />
            </div>
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1.2,
                color: COLORS.secondary,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              ANSWER · WRITTEN WORD BY WORD
            </span>
          </div>
          <div
            style={{
              marginTop: 12,
              height: 74,
              display: 'flex',
              alignItems: 'center',
              padding: '0 20px',
              borderRadius: 18,
              backgroundColor: '#FFFFFF',
              border: `2px solid ${COLORS.cardBorder}`,
              ...riseStyle(yesIn, 10),
            }}
          >
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 36,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              Yes,
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 36,
                fontWeight: 600,
                letterSpacing: '-0.02em',
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
                marginLeft: 14,
              }}
            >
              {TYPED.slice(5, 5 + typedCount)}
            </span>
            <span
              style={{
                display: 'inline-block',
                width: 4,
                height: 42,
                marginLeft: 4,
                borderRadius: 2,
                backgroundColor: COLORS.ink,
                opacity: cursorOn ? 1 : 0,
              }}
            />
          </div>
          <div style={{marginTop: 16, display: 'flex', alignItems: 'center', gap: 14}}>
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1.0,
                color: COLORS.error,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              OUTPUT TOKENS · BILLED
            </span>
            <span
              style={{
                marginLeft: 'auto',
                fontFamily: headingFontFamily,
                fontSize: 30,
                fontWeight: 700,
                color: COLORS.error,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              {Math.round(outMeter * 100)}%
            </span>
          </div>
          <div style={{marginTop: 10}}>
            <MeterBar value={outMeter} color={COLORS.error} height={16} track={COLORS.errorSoft} />
          </div>
        </div>

        {/* 3 — reasoning models bill thinking tokens too */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 410,
            width: 782,
            height: 196,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: COLORS.errorSoft,
            border: '2px solid rgba(239,68,68,0.34)',
            padding: '20px 22px',
            ...riseStyle(reasonIn, 16),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 16,
                backgroundColor: COLORS.error,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Brain size={34} weight="fill" color="#FFFFFF" />
            </div>
            <div style={{minWidth: 0}}>
              <div
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: 1.2,
                  color: COLORS.error,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                REASONING MODELS
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: headingFontFamily,
                  fontSize: 34,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: COLORS.ink,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                thinking tokens
              </div>
            </div>
            <div
              style={{
                marginLeft: 'auto',
                padding: '10px 20px',
                borderRadius: 999,
                backgroundColor: COLORS.error,
                color: '#FFFFFF',
                fontFamily: monoFontFamily,
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: 1.2,
                lineHeight: 1,
                ...riseStyle(billPop, 8),
                transform: `translateY(${(1 - billPop) * 8}px) scale(${
                  0.88 + 0.12 * billPop + 0.05 * billPulse
                })`,
              }}
            >
              BILLED
            </div>
          </div>
          <div style={{marginTop: 18}}>
            <MeterBar
              value={thinkMeter}
              color={COLORS.error}
              height={16}
              track="rgba(239,68,68,0.16)"
            />
          </div>
          <div
            style={{
              marginTop: 12,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 600,
              color: COLORS.error,
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            <span>variable thinking bill</span>
            <span
              style={{
                display: 'inline-block',
                transform: `scale(${1 + 0.06 * tooPulse})`,
                transformOrigin: 'right center',
              }}
            >
              + every answer
            </span>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
