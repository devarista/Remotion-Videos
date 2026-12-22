import type {FC} from 'react';
import {
  FilePdf,
  Image,
  ListChecks,
  SpeakerHigh,
  Stack,
  TextT,
  VideoCamera,
} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {MeterBar, SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  countUp,
  easeProgress,
  enterAt,
  fmtNum,
  hit,
  riseStyle,
  springPop,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

const INPUTS = [
  {label: 'text', word: 9, icon: TextT},
  {label: 'image', word: 10, icon: Image},
  {label: 'audio', word: 11, icon: SpeakerHigh},
  {label: 'video', word: 12, icon: VideoCamera},
  {label: 'pdf', word: 14, icon: FilePdf},
] as const;

const ROWS = [
  {key: 'noul', sub: 'yes/no', value: 0.95, word: 21},
  {key: 'choice', sub: 'multiple-choice', value: 0.92, word: 22},
  {key: 'score', sub: 'rubric score', value: 0.84, word: 24},
] as const;

/**
 * ANSWER — "Picture an answer sheet: feed it 256K tokens of text, images,
 * audio, video, or PDFs. It writes no words, only calibrated yes/no,
 * multiple-choice, or rubric probabilities."
 * ONE analogy = the answer sheet. Window `decisions api`: the sheet header
 * lands on "Picture"; the five input tiles pop on their own words after
 * "feed it"; on "It writes no words" the three probability rows mount with a
 * green 0 OUTPUT TOKENS chip; bars fill and values roll on "calibrated"; each
 * row is named (noul / choice / score) on its spoken type; the formula strip
 * locks in on "probabilities". Blue = neutral probabilities; green = zero
 * output; orange = 256K hero stat; no red.
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cPicture = cue('answer', 0); // "Picture"
  const cFeed = cue('answer', 4); // "feed"
  const c256K = cue('answer', 6); // "256K"
  const cIt = cue('answer', 15); // "It"
  const cNo = cue('answer', 17); // "no"
  const cWords = cue('answer', 18); // "words,"
  const cCalibrated = cue('answer', 20); // "calibrated"
  const cYesNo = cue('answer', 21); // "yes/no,"
  const cChoice = cue('answer', 22); // "multiple-choice,"
  const cRubric = cue('answer', 24); // "rubric"
  const cProb = cue('answer', 25); // "probabilities."

  const shellIn = enterAt(frame, cPicture, 14);
  const headIn = enterAt(frame, cPicture, 12);
  const chipIn = enterAt(frame, cFeed, 11);
  const c256Pop = springPop(frame, fps, c256K, 11, 235, 0.65);
  const c256Pulse = hit(frame, c256K, 8, 0.55);
  const resultsIn = enterAt(frame, cIt, 12);
  const zeroChipIn = enterAt(frame, cNo, 10);
  const zeroChipPop = springPop(frame, fps, cWords, 11, 235, 0.65);
  const zeroPulse = hit(frame, cWords, 8, 0.55);
  const barsP = easeProgress(frame, cCalibrated, 26);
  const formulaIn = enterAt(frame, cProb, 12);
  const formulaPop = springPop(frame, fps, cProb, 11, 235, 0.65);

  const rowCues = [cYesNo, cChoice, cRubric];
  const rowPops = rowCues.map((c) => springPop(frame, fps, c, 11, 235, 0.65));

  const buddyHop =
    -5 * hit(frame, cCalibrated + 1, 8, 0.55) - 6 * hit(frame, cProb + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cProb, 6, 8, 0.85);

  return (
    <Layout beatIndex={4}>
      <SceneCard
        title="decisions api"
        reveal={[
          {at: cPicture, bottom: 104},
          {at: cFeed, bottom: 264},
          {at: cIt, bottom: 634},
          {at: cProb, bottom: 712},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — answer-sheet header */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 86,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            ...riseStyle(headIn, 14),
          }}
        >
          <div
            style={{
              width: 62,
              height: 62,
              borderRadius: 17,
              backgroundColor: COLORS.accent,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 8px 16px rgba(47,91,255,0.22)',
            }}
          >
            <ListChecks size={36} weight="fill" color="#FFFFFF" />
          </div>
          <div style={{fontFamily: headingFontFamily, fontSize: 42, fontWeight: 700, letterSpacing: '-0.03em', color: COLORS.ink, lineHeight: 1, whiteSpace: 'nowrap'}}>
            answer sheet
          </div>
          <div
            style={{
              marginLeft: 'auto',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '12px 20px',
              borderRadius: 999,
              backgroundColor: '#FFF1EB',
              border: '2px solid rgba(232,69,28,0.30)',
              ...riseStyle(c256Pop, 8),
              transform: `translateY(${(1 - c256Pop) * 8}px) scale(${
                0.88 + 0.12 * c256Pop + 0.04 * c256Pulse
              })`,
            }}
          >
            <Stack size={28} weight="fill" color={COLORS.rust} />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: COLORS.rust,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              256K tokens
            </span>
          </div>
        </div>

        {/* 2 — input tiles */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 118,
            width: 782,
            height: 146,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '15px 18px',
            display: 'flex',
            alignItems: 'center',
            gap: 13,
            ...riseStyle(chipIn, 14),
          }}
        >
          {INPUTS.map(({label, word, icon: Glyph}) => {
            const p = enterAt(frame, cue('answer', word), 11);
            return (
              <div
                key={label}
                style={{
                  width: 137,
                  height: 112,
                  boxSizing: 'border-box',
                  borderRadius: 20,
                  backgroundColor: '#FFFFFF',
                  border: '2px solid rgba(47,91,255,0.24)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  flexShrink: 0,
                  ...riseStyle(p, 14),
                }}
              >
                <Glyph size={44} weight="fill" color={COLORS.accent} />
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 24,
                    fontWeight: 700,
                    letterSpacing: 0.6,
                    color: COLORS.secondary,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        {/* 3 — probability rows */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 278,
            width: 782,
            height: 356,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '16px 20px',
            ...riseStyle(resultsIn, 16),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', height: 54, gap: 14}}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '11px 18px',
                borderRadius: 999,
                backgroundColor: COLORS.passSoft,
                border: '2px solid rgba(24,180,107,0.34)',
                ...riseStyle(zeroChipIn, 8),
                transform: `translateY(${(1 - zeroChipIn) * 8}px) scale(${
                  0.9 + 0.1 * zeroChipPop + 0.04 * zeroPulse
                })`,
              }}
            >
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: COLORS.pass,
                }}
              />
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 28,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: '#0E8A54',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                0 OUTPUT TOKENS
              </span>
            </div>
            <span
              style={{
                marginLeft: 'auto',
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1.0,
                color: COLORS.accent,
                lineHeight: 1,
                whiteSpace: 'nowrap',
                opacity: enterAt(frame, cCalibrated, 10),
              }}
            >
              CALIBRATED
            </span>
          </div>

          <div style={{marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10}}>
            {ROWS.map((row, i) => {
              const named = enterAt(frame, rowCues[i], 10);
              const pop = rowPops[i];
              const val = row.value * barsP;
              const barP =
                i === 2
                  ? Math.max(barsP, easeProgress(frame, cProb, 14))
                  : barsP;
              return (
                <div
                  key={row.key}
                  style={{
                    height: 74,
                    boxSizing: 'border-box',
                    borderRadius: 16,
                    backgroundColor:
                      pop > 0.01 && frame < rowCues[i] + 30
                        ? '#F4F7FF'
                        : '#FFFFFF',
                    border: `2px solid ${
                      pop > 0.01 ? 'rgba(47,91,255,0.45)' : COLORS.cardBorder
                    }`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: '0 16px',
                    transform: `scale(${1 + 0.018 * pop})`,
                    transformOrigin: 'center center',
                  }}
                >
                  <div style={{width: 232, flexShrink: 0, minWidth: 0}}>
                    <div
                      style={{
                        fontFamily: monoFontFamily,
                        fontSize: 28,
                        fontWeight: 700,
                        color: COLORS.ink,
                        lineHeight: 1,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {row.key}
                    </div>
                    <div
                      style={{
                        marginTop: 6,
                        fontFamily: headingFontFamily,
                        fontSize: 25,
                        fontWeight: 600,
                        color: COLORS.accent,
                        lineHeight: 1,
                        whiteSpace: 'nowrap',
                        opacity: named,
                        transform: `translateX(${(1 - named) * -8}px)`,
                      }}
                    >
                      {row.sub}
                    </div>
                  </div>
                  <div style={{flex: 1, minWidth: 0}}>
                    <MeterBar
                      value={barP * row.value}
                      color={COLORS.accent}
                      height={22}
                      track={COLORS.accentSoft}
                    />
                  </div>
                  <div
                    style={{
                      width: 88,
                      flexShrink: 0,
                      textAlign: 'right',
                      fontFamily: headingFontFamily,
                      fontSize: 34,
                      fontWeight: 700,
                      letterSpacing: '-0.02em',
                      color: COLORS.ink,
                      lineHeight: 1,
                      fontVariantNumeric: 'tabular-nums',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {fmtNum(val, 2)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4 — formula strip */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 648,
            width: 782,
            height: 64,
            boxSizing: 'border-box',
            borderRadius: 18,
            backgroundColor: '#EFF3FF',
            border: '2px solid rgba(47,91,255,0.26)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            fontFamily: monoFontFamily,
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: 0.4,
            whiteSpace: 'nowrap',
            ...riseStyle(formulaIn, 12),
            transform: `translateY(${(1 - formulaIn) * 12}px) scale(${
              0.96 + 0.04 * formulaPop
            })`,
          }}
        >
          <span style={{color: COLORS.ink}}>1 INPUT</span>
          <span style={{color: COLORS.accent}}>→</span>
          <span style={{color: COLORS.ink}}>≤1,000 QUESTIONS</span>
          <span style={{color: COLORS.accent}}>→</span>
          <span style={{color: '#0E8A54'}}>0 OUTPUT TOKENS</span>
        </div>
      </SceneCard>
    </Layout>
  );
};
