import type {FC} from 'react';
import {
  BracketsCurly,
  CheckCircle,
  FileCode,
  MagnifyingGlass,
  SealCheck,
} from '@phosphor-icons/react';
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

const ROOM_X = [24, 278, 532];
const ROOM_W = 226;
const ROOM_TOP = 64;
const ROOM_H = 144;
const BEAM_POS = [
  {left: 62, top: 42},
  {left: 126, top: 42},
  {left: 62, top: 94},
  {left: 126, top: 94},
];
const BEAM_SIZE = 38;

const FORMULA_ROWS = [
  {label: 'TESTS', value: 'SPOT-CHECK', word: 21},
  {label: 'PROOF', value: 'EVERY INPUT', word: 23},
  {label: 'CONTRACT', value: 'BLUEPRINT', word: 27},
];

/**
 * ANSWER — "The parser matched its grammar. The grammar was wrong. Imagine an
 * inspector checking every beam against the blueprint. Tests spot-check rooms.
 * Rattle proves every input meets the contract."
 *
 * Phase A: reprises the parser ↔ grammar pair; MATCH ✓ stays green while the
 * grammar panel cracks red on "wrong", and the mapping tag `grammar = blueprint`
 * pops. Phase B: a blueprint sheet (contract = blueprint) with 3 blue sample-
 * test rooms and 12 beam checks; the inspector scans every beam green on
 * "Rattle proves every input", then a green PROVED seal lands. Three compact
 * formula rows grow in one-by-one; no SFX inside the protected Answer window.
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cThe = cue('answer', 0); // "The"
  const cParser = cue('answer', 1); // "parser"
  const cMatched = cue('answer', 2); // "matched"
  const cWrong = cue('answer', 8); // "wrong"
  const cImagine = cue('answer', 9); // "Imagine"
  const cInspector = cue('answer', 11); // "inspector"
  const cChecking = cue('answer', 12); // "checking"
  const cBlueprint = cue('answer', 17); // "blueprint"
  const cTests = cue('answer', 18); // "Tests"
  const cRooms = cue('answer', 20); // "rooms"
  const cRattle = cue('answer', 21); // "Rattle"
  const cProves = cue('answer', 22); // "proves"
  const cEvery2 = cue('answer', 23); // "every"
  const cInput = cue('answer', 24); // "input"
  const cMeets = cue('answer', 25); // "meets"
  const cContract = cue('answer', 27); // "contract"

  const shellIn = enterAt(frame, cThe, 14);

  // Phase A
  const pairIn = enterAt(frame, cParser, 12);
  const matchPop = springPop(frame, fps, cMatched, 11, 240, 0.65);
  const redP = tween(frame, cWrong, 10, 0, 1);
  const wrongPop = springPop(frame, fps, cWrong, 11, 235, 0.6);
  const tagIn = enterAt(frame, cWrong + 6, 10);
  const phaseAOut = 1 - tween(frame, cImagine, 3, 0, 1);

  // Phase B
  const phaseBIn = enterAt(frame, cImagine, 6);
  const sheetIn = enterAt(frame, cImagine, 8);
  const inspectorPop = springPop(frame, fps, cInspector, 11, 240, 0.65);
  const testP = tween(frame, cTests, 10, 0, 1);
  const roomPulse = hit(frame, cTests + 2, 10, 0.6) + hit(frame, cRooms, 8, 0.6);
  const inspectP = easeProgress(frame, cChecking, 34);
  const inspectOpacity =
    tween(frame, cChecking, 6, 0, 1) * (1 - tween(frame, cBlueprint, 8, 0, 1));
  const scanP = easeProgress(frame, cProves, 20);
  const scanOpacity =
    tween(frame, cProves, 4, 0, 1) * (1 - tween(frame, cInput + 2, 6, 0, 1));
  const sealPop = springPop(frame, fps, cMeets, 10, 240, 0.6);
  const everyPulse = hit(frame, cEvery2, 8, 0.55);
  const formulaPulse = hit(frame, cContract, 9, 0.55);

  const buddyHop =
    -5 * hit(frame, cWrong + 2, 8, 0.55) - 6 * hit(frame, cMeets + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cMeets, 6, 8, 0.85);

  return (
    <Layout beatIndex={4}>
      <SceneCard
        title="the blueprint"
        reveal={[
          {at: cParser, bottom: 242},
          {at: cImagine, bottom: 78},
          {at: cInspector, bottom: 356},
          {at: cRattle, bottom: 422},
          {at: cEvery2, bottom: 486},
          {at: cContract, bottom: 550},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* ---------- PHASE A: parser matched grammar; grammar was wrong ---------- */}
        <div style={{position: 'absolute', inset: 0, opacity: phaseAOut}}>
          <div
            style={{
              position: 'absolute',
              left: 22,
              top: 20,
              width: 334,
              height: 166,
              boxSizing: 'border-box',
              borderRadius: 22,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.28)',
              padding: '14px 14px',
              ...riseStyle(pairIn, 18),
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', height: 36}}>
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 34,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: COLORS.ink,
                  lineHeight: 1,
                }}
              >
                parser
              </span>
              <span
                style={{
                  marginLeft: 'auto',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  height: 32,
                  padding: '0 9px',
                  borderRadius: 9,
                  backgroundColor: COLORS.passSoft,
                  border: '1.5px solid rgba(24,180,107,0.34)',
                  fontFamily: monoFontFamily,
                  fontSize: 21,
                  fontWeight: 700,
                  color: '#0E8A54',
                }}
              >
                <CheckCircle size={20} weight="fill" color={COLORS.pass} />
                proof
              </span>
            </div>
            <div
              style={{
                marginTop: 16,
                height: 82,
                borderRadius: 14,
                backgroundColor: '#FFFFFF',
                border: `1.5px solid ${COLORS.cardBorder}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
              }}
            >
              <FileCode size={44} weight="duotone" color={COLORS.accent} />
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 26,
                  fontWeight: 600,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                source → AST
              </span>
            </div>
          </div>

          {/* center MATCH link */}
          <div
            style={{
              position: 'absolute',
              left: 356,
              top: 48,
              width: 114,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 3,
              opacity: frame >= cMatched ? Math.min(1, matchPop * 2.4) : 0,
              transform: `scale(${0.78 + 0.22 * matchPop})`,
            }}
          >
            <CheckCircle size={40} weight="fill" color={COLORS.pass} />
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 22,
                fontWeight: 700,
                color: '#0E8A54',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              MATCH ✓
            </span>
          </div>

          {/* grammar panel — turns red on "wrong" */}
          <div
            style={{
              position: 'absolute',
              left: 470,
              top: 20,
              width: 334,
              height: 166,
              boxSizing: 'border-box',
              borderRadius: 22,
              backgroundColor: interpolateColors(redP, [0, 1], [
                COLORS.accentSoft,
                COLORS.errorSoft,
              ]),
              border: `2px solid ${interpolateColors(redP, [0, 1], [
                'rgba(47,91,255,0.28)',
                'rgba(239,68,68,0.48)',
              ])}`,
              padding: '14px 14px',
              ...riseStyle(pairIn, 18),
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', height: 36}}>
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 34,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: COLORS.ink,
                  lineHeight: 1,
                }}
              >
                grammar
              </span>
              <span
                style={{
                  marginLeft: 'auto',
                  display: 'inline-flex',
                  alignItems: 'center',
                  height: 32,
                  padding: '0 10px',
                  borderRadius: 9,
                  backgroundColor: frame >= cWrong ? COLORS.error : '#FFFFFF',
                  border: `1.5px solid ${
                    frame >= cWrong ? COLORS.error : 'rgba(47,91,255,0.28)'
                  }`,
                  fontFamily: monoFontFamily,
                  fontSize: 21,
                  fontWeight: 700,
                  color: frame >= cWrong ? '#FFFFFF' : COLORS.accent,
                  opacity: frame >= cWrong ? Math.min(1, wrongPop * 2.4) : 1,
                }}
              >
                {frame >= cWrong ? 'wrong' : 'spec'}
              </span>
            </div>
            <div
              style={{
                position: 'relative',
                marginTop: 16,
                height: 82,
                borderRadius: 14,
                backgroundColor: '#FFFFFF',
                border: `1.5px solid ${interpolateColors(redP, [0, 1], [
                  COLORS.cardBorder,
                  'rgba(239,68,68,0.42)',
                ])}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                overflow: 'hidden',
              }}
            >
              <BracketsCurly
                size={44}
                weight="duotone"
                color={interpolateColors(redP, [0, 1], [
                  COLORS.accent,
                  COLORS.error,
                ])}
              />
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 26,
                  fontWeight: 600,
                  color: interpolateColors(redP, [0, 1], [
                    COLORS.ink,
                    '#D92D2D',
                  ]),
                  whiteSpace: 'nowrap',
                }}
              >
                spec rules
              </span>
              {frame >= cWrong ? (
                <svg
                  width={120}
                  height={82}
                  viewBox="0 0 120 82"
                  fill="none"
                  style={{position: 'absolute', right: 0, top: 0}}
                >
                  <path
                    d="M108 2 L86 24 L98 36 L74 48 L84 62 L66 80"
                    stroke={COLORS.error}
                    strokeWidth={4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={redP}
                  />
                </svg>
              ) : null}
            </div>
          </div>

          {/* mapping tag */}
          <div
            style={{
              position: 'absolute',
              left: 22,
              top: 198,
              width: 782,
              height: 40,
              display: 'flex',
              justifyContent: 'center',
              ...riseStyle(tagIn, 10),
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                height: 40,
                padding: '0 16px',
                borderRadius: 12,
                backgroundColor: '#FFFFFF',
                border: `1.5px solid ${COLORS.cardBorder}`,
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 700,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              grammar
              <span style={{color: COLORS.accent}}>=</span>
              <span style={{color: COLORS.accent}}>the blueprint</span>
            </span>
          </div>
        </div>

        {/* ---------- PHASE B: blueprint, sample tests, every beam, formula ---------- */}
        <div style={{position: 'absolute', inset: 0, opacity: phaseBIn}}>
          {/* blueprint sheet */}
          <div
            style={{
              position: 'absolute',
              left: 22,
              top: 20,
              width: 782,
              height: 336,
              boxSizing: 'border-box',
              borderRadius: 24,
              backgroundColor: '#F4F7FF',
              border: '2.5px solid rgba(47,91,255,0.38)',
              overflow: 'hidden',
              transform: `translateY(${(1 - sheetIn) * 18}px)`,
            }}
          >
            {/* blueprint grid */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage:
                  'linear-gradient(rgba(47,91,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(47,91,255,0.08) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
                pointerEvents: 'none',
              }}
            />

            {/* header row */}
            <div
              style={{
                position: 'absolute',
                left: 18,
                top: 12,
                width: 746,
                height: 36,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 25,
                  fontWeight: 700,
                  letterSpacing: 0.6,
                  color: COLORS.accent,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                CONTRACT = BLUEPRINT
              </span>
              <span
                style={{
                  marginLeft: 'auto',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  height: 34,
                  padding: '0 11px',
                  borderRadius: 10,
                  backgroundColor: COLORS.accent,
                  color: '#FFFFFF',
                  fontFamily: monoFontFamily,
                  fontSize: 22,
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  opacity: frame >= cInspector ? Math.min(1, inspectorPop * 2.4) : 0,
                  transform: `scale(${0.82 + 0.18 * inspectorPop})`,
                }}
              >
                <MagnifyingGlass size={20} weight="bold" />
                inspector
              </span>
            </div>

            {/* three room boxes (sample tests) with 12 beam nodes */}
            {ROOM_X.map((rx, roomIdx) => {
              const roomGlow = 1 + 0.018 * roomPulse;
              return (
                <div
                  key={rx}
                  style={{
                    position: 'absolute',
                    left: rx,
                    top: ROOM_TOP,
                    width: ROOM_W,
                    height: ROOM_H,
                    boxSizing: 'border-box',
                    borderRadius: 16,
                    backgroundColor: interpolateColors(testP, [0, 1], [
                      'rgba(255,255,255,0.78)',
                      COLORS.accentSoft,
                    ]),
                    border: `2px solid ${interpolateColors(testP, [0, 1], [
                      'rgba(47,91,255,0.28)',
                      'rgba(47,91,255,0.62)',
                    ])}`,
                    transform: `scale(${roomGlow})`,
                    transformOrigin: 'center center',
                    opacity: sheetIn,
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      left: 10,
                      top: 7,
                      fontFamily: monoFontFamily,
                      fontSize: 21,
                      fontWeight: 700,
                      color: COLORS.secondary,
                      lineHeight: 1,
                    }}
                  >
                    room {roomIdx + 1}
                  </span>
                  {BEAM_POS.map((bp, beamIdx) => {
                    const gi = roomIdx * 4 + beamIdx;
                    const at = cProves + (20 * (gi + 0.5)) / 12;
                    const pop = springPop(frame, fps, at, 11, 235, 0.6);
                    const proven = frame >= at;
                    return (
                      <div
                        key={gi}
                        style={{
                          position: 'absolute',
                          left: bp.left,
                          top: bp.top,
                          width: BEAM_SIZE,
                          height: BEAM_SIZE,
                          borderRadius: 11,
                          backgroundColor: proven
                            ? COLORS.passSoft
                            : '#FFFFFF',
                          border: `2px solid ${
                            proven
                              ? COLORS.pass
                              : 'rgba(47,91,255,0.30)'
                          }`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {proven ? (
                          <span
                            style={{
                              display: 'flex',
                              opacity: Math.min(1, pop * 2.4),
                              transform: `scale(${0.55 + 0.45 * pop})`,
                            }}
                          >
                            <CheckCircle
                              size={26}
                              weight="fill"
                              color={COLORS.pass}
                            />
                          </span>
                        ) : (
                          <span
                            style={{
                              width: 20,
                              height: 4,
                              borderRadius: 2,
                              backgroundColor: 'rgba(47,91,255,0.38)',
                            }}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}

            {/* inspector inspection sweep on "checking every beam against the blueprint" */}
            {frame >= cChecking && frame <= cBlueprint + 8 ? (
              <div
                style={{
                  position: 'absolute',
                  left: 24 + 734 * inspectP,
                  top: 58,
                  width: 4,
                  height: 154,
                  borderRadius: 2,
                  backgroundColor: COLORS.accent,
                  opacity: 0.48 * inspectOpacity,
                  boxShadow: '0 0 16px rgba(47,91,255,0.45)',
                  transform: 'translateX(-2px)',
                  pointerEvents: 'none',
                }}
              />
            ) : null}

            {/* proof scan line */}
            {frame >= cProves ? (
              <div
                style={{
                  position: 'absolute',
                  left: 24 + 734 * scanP,
                  top: 58,
                  width: 4,
                  height: 154,
                  borderRadius: 2,
                  backgroundColor: COLORS.pass,
                  opacity: 0.7 * scanOpacity,
                  boxShadow: '0 0 18px rgba(24,180,107,0.55)',
                  transform: 'translateX(-2px)',
                  pointerEvents: 'none',
                }}
              />
            ) : null}

            {/* under-row tags */}
            <div
              style={{
                position: 'absolute',
                left: 18,
                top: 220,
                width: 746,
                height: 40,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  height: 38,
                  padding: '0 13px',
                  borderRadius: 10,
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid rgba(47,91,255,0.34)',
                  fontFamily: monoFontFamily,
                  fontSize: 22,
                  fontWeight: 700,
                  color: COLORS.accent,
                  whiteSpace: 'nowrap',
                  ...riseStyle(enterAt(frame, cTests, 10), 8),
                }}
              >
                sample tests: 3 rooms
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  height: 38,
                  padding: '0 13px',
                  borderRadius: 10,
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid rgba(13,15,20,0.16)',
                  fontFamily: monoFontFamily,
                  fontSize: 22,
                  fontWeight: 700,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                  opacity: frame >= cEvery2 ? 1 : 0,
                  transform: `scale(${1 + 0.05 * everyPulse})`,
                }}
              >
                every beam = every input
              </span>
            </div>

            {/* PROVED seal */}
            <div
              style={{
                position: 'absolute',
                left: 276,
                top: 268,
                width: 230,
                height: 56,
                borderRadius: 16,
                backgroundColor: COLORS.passSoft,
                border: `2.5px solid ${COLORS.pass}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                opacity: frame >= cMeets ? Math.min(1, sealPop * 2.4) : 0,
                transform: `scale(${0.84 + 0.16 * sealPop})`,
                boxShadow: '0 10px 22px rgba(24,180,107,0.16)',
              }}
            >
              <SealCheck size={30} weight="fill" color={COLORS.pass} />
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 29,
                  fontWeight: 700,
                  letterSpacing: '-0.01em',
                  color: '#0E8A54',
                  lineHeight: 1,
                }}
              >
                PROVED
              </span>
            </div>
          </div>

          {/* formula rows: 3 compact rows growing in one-by-one */}
          {FORMULA_ROWS.map((row, i) => {
            const at = cue('answer', row.word);
            const p = enterAt(frame, at, 12);
            const isTests = i === 0;
            const isProof = i === 1;
            const bg = isTests
              ? '#FAF9F5'
              : isProof
                ? COLORS.passSoft
                : COLORS.accentSoft;
            const border = isTests
              ? COLORS.cardBorder
              : isProof
                ? 'rgba(24,180,107,0.38)'
                : 'rgba(47,91,255,0.34)';
            const labelColor = isTests
              ? COLORS.secondary
              : isProof
                ? '#0E8A54'
                : COLORS.accent;
            return (
              <div
                key={row.label}
                style={{
                  position: 'absolute',
                  left: 22,
                  top: 366 + i * 64,
                  width: 782,
                  height: 56,
                  boxSizing: 'border-box',
                  borderRadius: 16,
                  backgroundColor: bg,
                  border: `2px solid ${border}`,
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 18px',
                  opacity: p,
                  transform: `translateY(${(1 - p) * 12}px) scale(${
                    1 + 0.03 * (i === 2 ? formulaPulse : 0)
                  })`,
                }}
              >
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 23,
                    fontWeight: 700,
                    letterSpacing: 1.2,
                    color: labelColor,
                    lineHeight: 1,
                  }}
                >
                  {row.label}
                </span>
                <span
                  style={{
                    margin: '0 14px',
                    fontFamily: monoFontFamily,
                    fontSize: 26,
                    fontWeight: 600,
                    color: COLORS.secondary,
                    lineHeight: 1,
                  }}
                >
                  =
                </span>
                <span
                  style={{
                    fontFamily: headingFontFamily,
                    fontSize: 29,
                    fontWeight: 700,
                    letterSpacing: '-0.01em',
                    color: COLORS.ink,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {row.value}
                </span>
              </div>
            );
          })}
        </div>
      </SceneCard>
    </Layout>
  );
};
