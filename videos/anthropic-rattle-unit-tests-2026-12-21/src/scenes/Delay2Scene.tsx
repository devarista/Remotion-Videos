import type {FC} from 'react';
import {
  ArrowRight,
  CheckCircle,
  Info,
  SealCheck,
  ShieldCheck,
} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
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
  tween,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * DELAY 2 — "Anthropic's Rattle adds requires and ensures contracts to
 * functions, then proves the compiled x86-64 code meets them. Its verified
 * zlib decompresses whole files about 1.5 times faster than libdeflate in
 * preliminary benchmarks."
 *
 * Two phases in one content-hugging SceneCard (single static reveal list):
 * Phase A: date/AnTT kicker, requires/ensures contract card, MIR → x86-64
 * proof chain with green PROVED seal + "model tested, not proved" caveat.
 * Phase B: verified zlib benchmark — orange ~1.5× hero stat, zlib vs
 * libdeflate bars, preliminary benchmark chip and method note.
 */
export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const c0 = cue('delay2', 0); // "Anthropic's"
  const cRattle = cue('delay2', 1); // "Rattle"
  const cRequires = cue('delay2', 3); // "requires"
  const cEnsures = cue('delay2', 5); // "ensures"
  const cContracts = cue('delay2', 6); // "contracts"
  const cProves = cue('delay2', 10); // "proves"
  const cCompiled = cue('delay2', 12); // "compiled"
  const cX86 = cue('delay2', 13); // "x86-64"
  const cCode = cue('delay2', 14); // "code"
  const cMeets = cue('delay2', 15); // "meets"
  const cThem = cue('delay2', 16); // "them"
  const cIts = cue('delay2', 17); // "Its"
  const cZlib = cue('delay2', 19); // "zlib"
  const cDecomp = cue('delay2', 20); // "decompresses"
  const cWhole = cue('delay2', 21); // "whole"
  const cFiles = cue('delay2', 22); // "files"
  const cAbout = cue('delay2', 23); // "about"
  const c15 = cue('delay2', 24); // "1.5"
  const cLib = cue('delay2', 28); // "libdeflate"
  const cPrelim = cue('delay2', 30); // "preliminary"

  const shellIn = enterAt(frame, c0, 14);
  const kickerIn = enterAt(frame, cRattle, 12);
  const contractIn = enterAt(frame, cRequires, 12);
  const proofIn = enterAt(frame, cProves, 12);
  const provesPop = springPop(frame, fps, cMeets, 10, 240, 0.6);
  const caveatIn = enterAt(frame, cThem, 10);

  const phaseAOut = 1 - tween(frame, cIts, 8, 0, 1);
  const phaseBIn = enterAt(frame, cIts + 2, 10);
  const phaseBHeaderIn = enterAt(frame, cIts + 2, 10);
  const chartIn = enterAt(frame, cZlib, 12);
  const row1In = enterAt(frame, cDecomp, 10);
  const noteIn = enterAt(frame, cWhole, 10);
  const row2In = enterAt(frame, cLib, 12);

  const reqGlow = tween(frame, cRequires, 8, 0, 1);
  const ensGlow = tween(frame, cEnsures, 8, 0, 1);
  const chainP = easeProgress(frame, cCompiled, 20);
  const x86Hot = hit(frame, cX86, 10, 0.55) + hit(frame, cCode, 8, 0.55);
  const anttPop = springPop(frame, fps, cContracts, 11, 240, 0.65);
  const zlibP = easeProgress(frame, cWhole, 28);
  const libP = easeProgress(frame, cLib, 18);
  const heroN = countUp(frame, c15, 22, 1.5);
  const prelimPulse = hit(frame, cPrelim, 8, 0.6);

  const buddyHop =
    -5 * hit(frame, cMeets + 2, 8, 0.55) - 6 * hit(frame, c15 + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, c15, 6, 8, 0.85);

  return (
    <Layout beatIndex={2}>
      <SceneCard
        title="Rattle"
        reveal={[
          {at: cRattle, bottom: 66},
          {at: cRequires, bottom: 250},
          {at: cProves, bottom: 434},
          {at: cIts, bottom: 96},
          {at: cZlib, bottom: 344},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* ---------- PHASE A: contracts → proof chain ---------- */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: phaseAOut,
          }}
        >
          {/* kicker row */}
          <div
            style={{
              position: 'absolute',
              left: 22,
              top: 20,
              width: 782,
              height: 46,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              ...riseStyle(kickerIn, 12),
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: 42,
                padding: '0 16px',
                borderRadius: 10,
                backgroundColor: COLORS.accentSoft,
                border: '2px solid rgba(47,91,255,0.28)',
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 0.6,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
              }}
            >
              ANTHROPIC · DEC 17, 2026
            </span>
            <span
              style={{
                marginLeft: 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                height: 42,
                padding: '0 16px',
                borderRadius: 10,
                backgroundColor: '#FFFFFF',
                border: '2px solid rgba(47,91,255,0.28)',
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
                opacity: frame >= cContracts ? Math.min(1, anttPop * 2.4) : 0,
                transform: `scale(${0.86 + 0.14 * anttPop})`,
              }}
            >
              contracts in AnTT
            </span>
          </div>

          {/* contract code card */}
          <div
            style={{
              position: 'absolute',
              left: 22,
              top: 80,
              width: 782,
              height: 170,
              boxSizing: 'border-box',
              borderRadius: 22,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.28)',
              padding: '14px 22px',
              ...riseStyle(contractIn, 18),
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 600,
                  color: COLORS.secondary,
                  lineHeight: 1,
                }}
              >
                fn at(&amp;self, index: usize) -&gt; &amp;T
              </span>
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 23,
                  fontWeight: 700,
                  letterSpacing: 1.4,
                  color: COLORS.accent,
                  lineHeight: 1,
                }}
              >
                CONTRACT
              </span>
            </div>
            <div
              style={{
                marginTop: 18,
                padding: '8px 12px',
                borderRadius: 12,
                backgroundColor: `rgba(255,255,255,${0.35 + 0.55 * reqGlow})`,
                border: '1.5px solid rgba(47,91,255,0.16)',
                fontFamily: monoFontFamily,
                fontSize: 27,
                fontWeight: 600,
                lineHeight: 1.2,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{color: COLORS.accent, fontWeight: 700}}>
                requires
              </span>{' '}
              {'{ index < length self.now }'}
            </div>
            <div
              style={{
                marginTop: 8,
                padding: '8px 12px',
                borderRadius: 12,
                backgroundColor: `rgba(255,255,255,${0.35 + 0.55 * ensGlow})`,
                border: '1.5px solid rgba(47,91,255,0.16)',
                fontFamily: monoFontFamily,
                fontSize: 27,
                fontWeight: 600,
                lineHeight: 1.2,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{color: COLORS.accent, fontWeight: 700}}>
                ensures
              </span>{' '}
              {'{ result is in bounds }'}
            </div>
          </div>

          {/* proof chain: MIR → x86-64 → PROVED + model caveat */}
          <div
            style={{
              position: 'absolute',
              left: 22,
              top: 270,
              width: 782,
              height: 164,
              ...riseStyle(proofIn, 18),
            }}
          >
            <div
              style={{
                position: 'relative',
                width: 782,
                height: 104,
                boxSizing: 'border-box',
                borderRadius: 22,
                backgroundColor: '#FAF9F5',
                border: `2px solid ${COLORS.cardBorder}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 18px',
              }}
            >
              {/* MIR node */}
              <div
                style={{
                  width: 150,
                  height: 72,
                  borderRadius: 16,
                  backgroundColor: COLORS.accentSoft,
                  border: '2px solid rgba(47,91,255,0.34)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 3,
                }}
              >
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 30,
                    fontWeight: 700,
                    color: COLORS.accent,
                    lineHeight: 1,
                  }}
                >
                  MIR
                </span>
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 22,
                    fontWeight: 600,
                    color: COLORS.secondary,
                    lineHeight: 1,
                  }}
                >
                  contracts
                </span>
              </div>

              {/* arrow 1 */}
              <div
                style={{
                  position: 'relative',
                  width: 74,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    width: 74,
                    height: 4,
                    borderRadius: 2,
                    backgroundColor: COLORS.grid,
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    width: 74,
                    height: 4,
                    borderRadius: 2,
                    backgroundColor: COLORS.pass,
                    transformOrigin: 'left center',
                    transform: `scaleX(${chainP})`,
                  }}
                />
                <ArrowRight
                  size={30}
                  weight="bold"
                  color={chainP > 0.85 ? COLORS.pass : COLORS.secondary}
                  style={{position: 'relative', marginLeft: 32}}
                />
              </div>

              {/* x86-64 node */}
              <div
                style={{
                  width: 176,
                  height: 72,
                  borderRadius: 16,
                  backgroundColor: '#FFFFFF',
                  border: `2px solid ${
                    frame >= cX86 ? 'rgba(13,15,20,0.55)' : COLORS.cardBorder
                  }`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 3,
                  transform: `scale(${1 + 0.04 * x86Hot})`,
                }}
              >
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 30,
                    fontWeight: 700,
                    color: COLORS.ink,
                    lineHeight: 1,
                  }}
                >
                  x86-64
                </span>
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 22,
                    fontWeight: 600,
                    color: COLORS.secondary,
                    lineHeight: 1,
                  }}
                >
                  compiled code
                </span>
              </div>

              {/* arrow 2 */}
              <div
                style={{
                  position: 'relative',
                  width: 66,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    width: 66,
                    height: 4,
                    borderRadius: 2,
                    backgroundColor:
                      frame >= cMeets ? COLORS.pass : COLORS.grid,
                    opacity: frame >= cMeets ? 0.8 : 1,
                  }}
                />
                <ArrowRight
                  size={30}
                  weight="bold"
                  color={frame >= cMeets ? COLORS.pass : COLORS.secondary}
                  style={{position: 'relative', marginLeft: 28}}
                />
              </div>

              {/* PROVED seal */}
              <div
                style={{
                  position: 'relative',
                  width: 202,
                  height: 76,
                  borderRadius: 18,
                  border: `2px dashed rgba(47,91,255,0.28)`,
                  backgroundColor: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                }}
              >
                {frame >= cMeets ? (
                  <div
                    style={{
                      position: 'absolute',
                      inset: -2,
                      borderRadius: 18,
                      backgroundColor: COLORS.passSoft,
                      border: `3px solid ${COLORS.pass}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                      opacity: Math.min(1, provesPop * 2.4),
                      transform: `scale(${0.86 + 0.14 * provesPop})`,
                      boxShadow: '0 10px 24px rgba(24,180,107,0.16)',
                    }}
                  >
                    <SealCheck
                      size={36}
                      weight="fill"
                      color={COLORS.pass}
                    />
                    <span
                      style={{
                        fontFamily: headingFontFamily,
                        fontSize: 32,
                        fontWeight: 700,
                        letterSpacing: '-0.01em',
                        color: '#0E8A54',
                        lineHeight: 1,
                      }}
                    >
                      PROVED
                    </span>
                  </div>
                ) : (
                  <span
                    style={{
                      fontFamily: monoFontFamily,
                      fontSize: 23,
                      fontWeight: 700,
                      color: COLORS.secondary,
                    }}
                  >
                    proving…
                  </span>
                )}
              </div>
            </div>

            {/* model caveat — honest scope, not red (not a mistake) */}
            <div
              style={{
                marginTop: 10,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                ...riseStyle(caveatIn, 10),
              }}
            >
              <Info size={24} weight="fill" color={COLORS.secondary} />
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 23,
                  fontWeight: 600,
                  color: COLORS.secondary,
                  whiteSpace: 'nowrap',
                }}
              >
                model of x86-64 Linux · tested, not proved
              </span>
            </div>
          </div>
        </div>

        {/* ---------- PHASE B: verified zlib benchmark ---------- */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: phaseBIn,
          }}
        >
          {/* header row */}
          <div
            style={{
              position: 'absolute',
              left: 22,
              top: 22,
              width: 782,
              height: 54,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              ...riseStyle(phaseBHeaderIn, 12),
            }}
          >
            <span
              style={{
                width: 46,
                height: 46,
                borderRadius: 14,
                backgroundColor: COLORS.passSoft,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <ShieldCheck size={30} weight="fill" color={COLORS.pass} />
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 36,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: COLORS.ink,
                lineHeight: 1,
              }}
            >
              verified zlib
            </span>
            <span
              style={{
                marginLeft: 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                height: 40,
                padding: '0 14px',
                borderRadius: 10,
                backgroundColor: COLORS.accentSoft,
                border: '2px solid rgba(47,91,255,0.26)',
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 700,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
                transform: `scale(${1 + 0.08 * prelimPulse})`,
              }}
            >
              preliminary benchmark
            </span>
          </div>

          {/* chart card */}
          <div
            style={{
              position: 'absolute',
              left: 22,
              top: 92,
              width: 782,
              height: 252,
              boxSizing: 'border-box',
              borderRadius: 24,
              backgroundColor: '#FAF9F5',
              border: `2px solid ${COLORS.cardBorder}`,
              ...riseStyle(chartIn, 18),
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 22,
                top: 14,
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 700,
                letterSpacing: 0.8,
                color: COLORS.secondary,
                textTransform: 'uppercase',
              }}
            >
              relative decompression speed
            </div>

            {/* hero stat */}
            <div
              style={{
                position: 'absolute',
                left: 22,
                top: 48,
                width: 310,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 2,
                  lineHeight: 1,
                }}
              >
                <span
                  style={{
                    fontFamily: headingFontFamily,
                    fontSize: 46,
                    fontWeight: 700,
                    color: COLORS.rust,
                    letterSpacing: '-0.03em',
                  }}
                >
                  ~
                </span>
                <span
                  style={{
                    fontFamily: headingFontFamily,
                    fontSize: 88,
                    fontWeight: 700,
                    letterSpacing: '-0.055em',
                    color: COLORS.rust,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {frame >= c15 ? fmtNum(heroN, 1) : '—'}
                </span>
                <span
                  style={{
                    fontFamily: headingFontFamily,
                    fontSize: 46,
                    fontWeight: 700,
                    color: COLORS.rust,
                    letterSpacing: '-0.03em',
                  }}
                >
                  ×
                </span>
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: headingFontFamily,
                  fontSize: 26,
                  fontWeight: 700,
                  letterSpacing: '-0.01em',
                  lineHeight: 1.12,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                faster than libdeflate
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: monoFontFamily,
                  fontSize: 23,
                  fontWeight: 600,
                  lineHeight: 1.1,
                  color: COLORS.secondary,
                  ...riseStyle(enterAt(frame, cAbout, 10), 8),
                }}
              >
                whole files
              </div>
            </div>

            {/* bars */}
            <div
              style={{
                position: 'absolute',
                left: 342,
                top: 52,
                width: 418,
                height: 150,
              }}
            >
              {/* row 1: verified zlib */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  width: 418,
                  ...riseStyle(row1In, 12),
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    height: 32,
                  }}
                >
                  <CheckCircle
                    size={26}
                    weight="fill"
                    color={COLORS.pass}
                  />
                  <span
                    style={{
                      fontFamily: headingFontFamily,
                      fontSize: 29,
                      fontWeight: 700,
                      letterSpacing: '-0.01em',
                      color: COLORS.ink,
                      lineHeight: 1,
                    }}
                  >
                    verified zlib
                  </span>
                  <span
                    style={{
                      marginLeft: 'auto',
                      fontFamily: headingFontFamily,
                      fontSize: 30,
                      fontWeight: 700,
                      color: COLORS.rust,
                      lineHeight: 1,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {frame >= c15 ? `${fmtNum(heroN, 1)}×` : '—'}
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 8,
                    height: 22,
                    borderRadius: 999,
                    backgroundColor: '#ECE9E2',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      borderRadius: 999,
                      backgroundColor: COLORS.rust,
                      transformOrigin: 'left center',
                      transform: `scaleX(${zlibP})`,
                      boxShadow: '0 4px 12px rgba(232,69,28,0.18)',
                    }}
                  />
                </div>
              </div>

              {/* row 2: libdeflate baseline */}
              {frame >= cLib ? (
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 86,
                    width: 418,
                    opacity: row2In,
                    transform: `translateY(${(1 - row2In) * 12}px)`,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      height: 32,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: headingFontFamily,
                        fontSize: 29,
                        fontWeight: 700,
                        letterSpacing: '-0.01em',
                        color: COLORS.secondary,
                        lineHeight: 1,
                      }}
                    >
                      libdeflate
                    </span>
                    <span
                      style={{
                        marginLeft: 'auto',
                        fontFamily: headingFontFamily,
                        fontSize: 30,
                        fontWeight: 700,
                        color: COLORS.ink,
                        lineHeight: 1,
                      }}
                    >
                      1.0×
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      height: 22,
                      borderRadius: 999,
                      backgroundColor: '#ECE9E2',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: 999,
                        backgroundColor: '#8B93A1',
                        transformOrigin: 'left center',
                        transform: `scaleX(${0.6667 * libP})`,
                      }}
                    />
                  </div>
                </div>
              ) : null}
            </div>

            {/* method note */}
            <div
              style={{
                position: 'absolute',
                left: 22,
                bottom: 14,
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                ...riseStyle(noteIn, 8),
              }}
            >
              <Info size={22} weight="fill" color={COLORS.secondary} />
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 600,
                  color: COLORS.secondary,
                  whiteSpace: 'nowrap',
                }}
              >
                42 held-out files · AMD Zen 5 · single CPU
              </span>
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
