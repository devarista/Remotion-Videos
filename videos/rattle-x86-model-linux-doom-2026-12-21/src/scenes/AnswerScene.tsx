import type {FC} from 'react';
import {
  AirplaneTilt,
  ArrowRight,
  Check,
  Info,
  MonitorPlay,
  SealCheck,
  XCircle,
} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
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
import {DoomBadge, LinuxBadge} from '../illustrations';

const RULES = [
  {label: 'decode', atWord: 9}, // "checks"
  {label: 'paging', atWord: 11}, // "move"
  {label: 'interrupts', atWord: 14}, // "rules"
];

/**
 * ANSWER — "Linux and Doom fly a flight simulator. The proof checks every
 * move against its rules. It can't prove the real plane matches. Proofs check
 * moves; tests check the match."
 * Hero cockpit (blue model screen + Linux and Doom pilot cards) → rule-check
 * ledger ticks in blue → red dashed gap with X to the real plane/real chip →
 * two-row formula band. Blue = model/proof; red = the unprovable gap.
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cLinux = cue('answer', 0); // "Linux"
  const cDoom = cue('answer', 2); // "Doom"
  const cSimulator = cue('answer', 6); // "simulator"
  const cThe = cue('answer', 7); // "The"
  const cProof = cue('answer', 8); // "proof"
  const cChecks = cue('answer', 9); // "checks"
  const cIt = cue('answer', 15); // "It"
  const cCant = cue('answer', 16); // "can't"
  const cProve = cue('answer', 17); // "prove"
  const cReal = cue('answer', 19); // "real"
  const cPlane = cue('answer', 20); // "plane"
  const cMatches = cue('answer', 21); // "matches"
  const cProofs = cue('answer', 22); // "Proofs"
  const cMoves = cue('answer', 24); // "moves"
  const cTests = cue('answer', 25); // "tests"
  const cCheck3 = cue('answer', 26); // "check"
  const cMatch = cue('answer', 28); // "match"

  const shellIn = enterAt(frame, cLinux, 14);
  const cockpitIn = enterAt(frame, cLinux, 12);
  const headerIn = enterAt(frame, cLinux, 10);
  const screenFrameIn = enterAt(frame, cLinux, 12);
  const simP = easeProgress(frame, cSimulator, 18);
  const simPop = springPop(frame, fps, cSimulator, 11, 230, 0.65);
  const linuxCardIn = enterAt(frame, cLinux, 11);
  const linuxPop = springPop(frame, fps, cLinux + 1, 11, 235, 0.65);
  const doomCardIn = enterAt(frame, cDoom, 11);
  const doomPop = springPop(frame, fps, cDoom + 1, 11, 235, 0.65);
  const bob = frame >= cSimulator ? Math.sin((frame - cSimulator) / 9) * 3.5 : 0;

  const rulesIn = enterAt(frame, cThe, 12);
  const rulesPop = springPop(frame, fps, cProof + 2, 11, 235, 0.65);
  const ledgerIn = enterAt(frame, cChecks, 10);
  const ruleTick = RULES.map((r) => easeProgress(frame, cue('answer', r.atWord), 10));
  const rulePop = RULES.map((r) => springPop(frame, fps, cue('answer', r.atWord), 11, 235, 0.65));

  const gapIn = enterAt(frame, cIt, 12);
  const cantIn = enterAt(frame, cCant + 2, 10);
  const cantPop = springPop(frame, fps, cProve, 11, 235, 0.65);
  const planeIn = enterAt(frame, cReal, 11);
  const planePop = springPop(frame, fps, cPlane, 11, 235, 0.65);
  const gapDraw = easeProgress(frame, cMatches, 14);

  const formulaIn = enterAt(frame, cProofs, 12);
  const row2In = enterAt(frame, cTests, 11);
  const row2Pop = springPop(frame, fps, cMatch, 11, 235, 0.65);
  const movesPop = hit(frame, cMoves + 1, 8, 0.55);

  const buddyHop =
    -5 * hit(frame, cSimulator + 2, 8, 0.55) - 6 * hit(frame, cMatch + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cMatch, 5, 8, 0.85);

  return (
    <Layout beatIndex={4}>
      <SceneCard
        title="flight simulator"
        reveal={[
          {at: cLinux, bottom: 354},
          {at: cThe, bottom: 502},
          {at: cIt, bottom: 638},
          {at: cProofs, bottom: 728},
          {at: cTests, bottom: 830},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — cockpit: sim screen + Linux / Doom pilots */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 336,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            ...riseStyle(cockpitIn, 16),
          }}
        >
          {/* header */}
          <div
            style={{
              position: 'absolute',
              left: 22,
              right: 22,
              top: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontFamily: monoFontFamily,
              fontSize: 21,
              fontWeight: 700,
              letterSpacing: 1.3,
              lineHeight: 1,
              color: COLORS.accent,
              opacity: headerIn,
            }}
          >
            <span>FLIGHT SIMULATOR</span>
            <span style={{color: COLORS.secondary, letterSpacing: 0.3, fontWeight: 600}}>
              rules from the Intel + AMD manuals
            </span>
          </div>

          {/* simulator screen */}
          <div
            style={{
              position: 'absolute',
              left: 22,
              top: 48,
              width: 496,
              height: 260,
              borderRadius: 20,
              backgroundColor: COLORS.ink,
              overflow: 'hidden',
              boxShadow: '0 10px 24px rgba(13,15,20,0.18)',
              opacity: screenFrameIn,
              transform: `scale(${0.96 + 0.04 * simPop})`,
              transformOrigin: 'center center',
            }}
          >
            <svg width="496" height="260" viewBox="0 0 496 260" fill="none">
              {/* faint idle grid before the simulator lights up */}
              <g opacity={0.18 + 0.2 * simP}>
                {Array.from({length: 7}, (_, i) => (
                  <line
                    key={`v${i}`}
                    x1={60 + i * 64}
                    y1="0"
                    x2={60 + i * 64}
                    y2="260"
                    stroke={COLORS.accentBright}
                    strokeWidth="1.5"
                  />
                ))}
                {Array.from({length: 5}, (_, i) => (
                  <line
                    key={`h${i}`}
                    x1="0"
                    y1={40 + i * 46}
                    x2="496"
                    y2={40 + i * 46}
                    stroke={COLORS.accentBright}
                    strokeWidth="1.5"
                  />
                ))}
              </g>
              {/* horizon + runway once simulator cues in */}
              <g opacity={simP} transform={`translate(0 ${(1 - simP) * 18})`}>
                <rect x="0" y="118" width="496" height="142" fill="#141826" />
                <rect x="0" y="112" width="496" height="8" fill={COLORS.rust} opacity="0.9" />
                <polygon points="150,120 346,120 300,260 196,260" fill="#1E2436" />
                <polygon points="236,120 260,120 262,260 236,260" fill={COLORS.accentBright} opacity="0.55" />
                <line x1="248" y1="128" x2="248" y2="248" stroke="#FFFFFF" strokeWidth="4" strokeDasharray="18 16" opacity="0.85" />
                <line x1="150" y1="120" x2="58" y2="260" stroke={COLORS.accentBright} strokeWidth="3" opacity="0.45" />
                <line x1="346" y1="120" x2="438" y2="260" stroke={COLORS.accentBright} strokeWidth="3" opacity="0.45" />
                {[
                  [46, 30],
                  [116, 52],
                  [382, 34],
                  [444, 64],
                  [340, 22],
                  [72, 74],
                ].map(([x, y]) => (
                  <circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" fill="#DCE4FF" opacity="0.75" />
                ))}
                {/* plane silhouette */}
                <g transform={`translate(248 ${104 + bob})`}>
                  <path
                    d="M0 -30 L9 -6 L42 6 L42 15 L9 9 L6 26 L20 32 L20 38 L0 33 L-20 38 L-20 32 L-6 26 L-9 9 L-42 15 L-42 6 L-9 -6 Z"
                    fill="#FFFFFF"
                    stroke={COLORS.ink}
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <circle cx="0" cy="-10" r="4" fill={COLORS.accent} />
                </g>
              </g>
            </svg>
            {/* screen chrome */}
            <div
              style={{
                position: 'absolute',
                left: 14,
                top: 12,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontFamily: monoFontFamily,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: 1,
                lineHeight: 1,
                color: COLORS.accentBright,
                whiteSpace: 'nowrap',
              }}
            >
              <MonitorPlay size={22} weight="fill" color={COLORS.accentBright} />
              FLIGHT SIM
            </div>
            <div
              style={{
                position: 'absolute',
                left: 14,
                bottom: 12,
                height: 38,
                padding: '0 12px',
                borderRadius: 11,
                backgroundColor: 'rgba(13,15,20,0.78)',
                border: '1.5px solid rgba(124,151,255,0.55)',
                display: 'flex',
                alignItems: 'center',
                fontFamily: monoFontFamily,
                fontSize: 21,
                fontWeight: 700,
                lineHeight: 1,
                color: '#FFFFFF',
                whiteSpace: 'nowrap',
              }}
            >
              x86 + Linux model
            </div>
            <div
              style={{
                position: 'absolute',
                right: 14,
                top: 12,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontFamily: monoFontFamily,
                fontSize: 20,
                fontWeight: 600,
                lineHeight: 1,
                color: 'rgba(220,228,255,0.78)',
                whiteSpace: 'nowrap',
                opacity: simP,
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 5,
                  backgroundColor: COLORS.rustBright,
                  display: 'inline-block',
                  opacity: 0.45 + 0.55 * (Math.floor(frame / 9) % 2),
                }}
              />
              RUNNING
            </div>
          </div>

          {/* pilot cards */}
          <div
            style={{
              position: 'absolute',
              left: 536,
              top: 48,
              width: 224,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            {/* Linux pilot */}
            <div
              style={{
                height: 123,
                borderRadius: 20,
                backgroundColor: '#FFFFFF',
                border: `2px solid ${COLORS.cardBorder}`,
                boxSizing: 'border-box',
                padding: '14px 16px',
                ...riseStyle(linuxCardIn, 14),
              }}
            >
              <div
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: 1.2,
                  lineHeight: 1,
                  color: COLORS.accent,
                }}
              >
                PILOT 1
              </div>
              <div
                style={{
                  marginTop: 14,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <div
                  style={{
                    transform: `scale(${0.82 + 0.18 * linuxPop})`,
                    transformOrigin: 'center center',
                  }}
                >
                  <LinuxBadge size={56} />
                </div>
                <span
                  style={{
                    fontFamily: headingFontFamily,
                    fontSize: 34,
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    lineHeight: 1,
                    color: COLORS.ink,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Linux
                </span>
              </div>
            </div>
            {/* Doom pilot */}
            <div
              style={{
                height: 123,
                borderRadius: 20,
                backgroundColor: '#FFFFFF',
                border: `2px solid ${COLORS.cardBorder}`,
                boxSizing: 'border-box',
                padding: '14px 16px',
                ...riseStyle(doomCardIn, 14),
              }}
            >
              <div
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: 1.2,
                  lineHeight: 1,
                  color: COLORS.rust,
                }}
              >
                PILOT 2
              </div>
              <div
                style={{
                  marginTop: 14,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <div
                  style={{
                    transform: `scale(${0.82 + 0.18 * doomPop})`,
                    transformOrigin: 'center center',
                  }}
                >
                  <DoomBadge size={56} />
                </div>
                <span
                  style={{
                    fontFamily: headingFontFamily,
                    fontSize: 34,
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    lineHeight: 1,
                    color: COLORS.ink,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Doom
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 2 — rule ledger: proof checks moves against rules */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 372,
            width: 782,
            height: 130,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.30)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 18px',
            gap: 14,
            ...riseStyle(rulesIn, 16),
          }}
        >
          <div
            style={{
              width: 66,
              height: 66,
              borderRadius: 18,
              backgroundColor: COLORS.accent,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 8px 16px rgba(47,91,255,0.24)',
              transform: `scale(${0.82 + 0.18 * rulesPop})`,
            }}
          >
            <SealCheck size={38} weight="fill" color="#FFFFFF" />
          </div>
          <div style={{minWidth: 0}}>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              the proof checks moves
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: monoFontFamily,
                fontSize: 21,
                fontWeight: 600,
                lineHeight: 1,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
              }}
            >
              every step vs the x86 rules
            </div>
          </div>
          {/* rule chips ticking */}
          <div
            style={{
              marginLeft: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: 7,
              flexShrink: 0,
              opacity: ledgerIn,
            }}
          >
            {RULES.map((r, i) => {
              const ticked = frame >= cue('answer', r.atWord);
              const pop = rulePop[i];
              const tp = ruleTick[i];
              return (
                <div
                  key={r.label}
                  style={{
                    height: 31,
                    padding: '0 10px',
                    borderRadius: 9,
                    backgroundColor: ticked ? '#FFFFFF' : 'rgba(255,255,255,0.5)',
                    border: `1.5px solid ${ticked ? 'rgba(47,91,255,0.36)' : 'rgba(47,91,255,0.16)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 7,
                    fontFamily: monoFontFamily,
                    fontSize: 21,
                    fontWeight: 700,
                    lineHeight: 1,
                    color: ticked ? COLORS.ink : COLORS.secondary,
                    whiteSpace: 'nowrap',
                    transform: `scale(${0.94 + 0.06 * (ticked ? pop : 0)})`,
                    transformOrigin: 'left center',
                  }}
                >
                  <span
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: 5,
                      backgroundColor: ticked ? COLORS.accent : 'transparent',
                      border: `2px solid ${ticked ? COLORS.accent : 'rgba(107,114,128,0.5)'}`,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      opacity: ticked ? Math.min(1, 0.5 + tp) : 1,
                    }}
                  >
                    {ticked ? <Check size={13} weight="bold" color="#FFFFFF" /> : null}
                  </span>
                  {r.label}
                </div>
              );
            })}
          </div>
        </div>

        {/* 3 — can't prove the real plane matches */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 514,
            width: 782,
            height: 124,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: COLORS.errorSoft,
            border: '2px solid rgba(239,68,68,0.36)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 16px',
            gap: 12,
            ...riseStyle(gapIn, 16),
          }}
        >
          {/* simulator/model side */}
          <div
            style={{
              height: 78,
              padding: '0 14px',
              borderRadius: 16,
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(47,91,255,0.32)',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              flexShrink: 0,
            }}
          >
            <MonitorPlay size={32} weight="fill" color={COLORS.accent} />
            <div>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 28,
                  fontWeight: 700,
                  letterSpacing: '-0.015em',
                  lineHeight: 1,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                simulator
              </div>
              <div
                style={{
                  marginTop: 5,
                  fontFamily: monoFontFamily,
                  fontSize: 19,
                  fontWeight: 600,
                  lineHeight: 1,
                  color: COLORS.accent,
                  whiteSpace: 'nowrap',
                }}
              >
                the model
              </div>
            </div>
          </div>

          {/* broken bridge */}
          <div
            style={{
              position: 'relative',
              flex: 1,
              height: 86,
              minWidth: 0,
            }}
          >
            {/* red dashed line draws */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 60,
                height: 5,
                borderRadius: 3,
                backgroundImage: `repeating-linear-gradient(90deg, ${COLORS.error} 0 10px, transparent 10px 17px)`,
                transformOrigin: 'left center',
                transform: `scaleX(${gapDraw})`,
                opacity: gapDraw > 0 ? 1 : 0,
              }}
            />
            {/* X badge */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 24,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: cantIn,
                transform: `scale(${0.7 + 0.3 * cantPop})`,
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  height: 46,
                  padding: '0 14px',
                  borderRadius: 13,
                  backgroundColor: COLORS.error,
                  color: '#FFFFFF',
                  fontFamily: headingFontFamily,
                  fontSize: 27,
                  fontWeight: 700,
                  letterSpacing: '-0.01em',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  boxShadow: '0 8px 18px rgba(239,68,68,0.26)',
                }}
              >
                <XCircle size={26} weight="fill" color="#FFFFFF" />
                can't prove
              </span>
            </div>
          </div>

          {/* real plane / real chip side */}
          <div
            style={{
              height: 78,
              padding: '0 14px',
              borderRadius: 16,
              backgroundColor: '#FFFFFF',
              border: `2px solid ${gapDraw > 0.05 ? 'rgba(239,68,68,0.5)' : 'rgba(13,15,20,0.18)'}`,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              flexShrink: 0,
              opacity: planeIn > 0 ? 1 : 0,
              transform: `scale(${0.84 + 0.16 * planePop})`,
              transformOrigin: 'right center',
            }}
          >
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 13,
                backgroundColor: COLORS.ink,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <AirplaneTilt size={28} weight="fill" color="#FFFFFF" />
            </div>
            <div>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 28,
                  fontWeight: 700,
                  letterSpacing: '-0.015em',
                  lineHeight: 1,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                real plane
              </div>
              <div
                style={{
                  marginTop: 5,
                  fontFamily: monoFontFamily,
                  fontSize: 19,
                  fontWeight: 600,
                  lineHeight: 1,
                  color: COLORS.secondary,
                  whiteSpace: 'nowrap',
                }}
              >
                = the real chip
              </div>
            </div>
          </div>
        </div>

        {/* 4 — formula row 1: PROOF (own growing block on "Proofs") */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 652,
            width: 782,
            height: 76,
            boxSizing: 'border-box',
            borderRadius: 20,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${COLORS.cardBorder}`,
            boxShadow: '0 8px 20px rgba(13,15,20,0.06)',
            padding: '0 18px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            ...riseStyle(formulaIn, 18),
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: 48,
              width: 132,
              borderRadius: 14,
              backgroundColor: COLORS.accent,
              color: '#FFFFFF',
              fontFamily: monoFontFamily,
              fontSize: 25,
              fontWeight: 700,
              letterSpacing: 1.2,
              lineHeight: 1,
              flexShrink: 0,
            }}
          >
            PROOF
          </span>
          <ArrowRight size={26} weight="bold" color={COLORS.accent} />
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 33,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1,
              color: COLORS.ink,
              whiteSpace: 'nowrap',
              display: 'inline-block',
              transform: `scale(${1 + 0.05 * movesPop})`,
              transformOrigin: 'left center',
            }}
          >
            moves follow the model
          </span>
        </div>

        {/* 5 — formula row 2: TESTS (own growing block on "tests") */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 742,
            width: 782,
            height: 88,
            boxSizing: 'border-box',
            borderRadius: 20,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${COLORS.cardBorder}`,
            boxShadow: '0 8px 20px rgba(13,15,20,0.06)',
            padding: '0 18px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            ...riseStyle(row2In, 18),
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: 48,
              width: 132,
              borderRadius: 14,
              backgroundColor: COLORS.ink,
              color: '#FFFFFF',
              fontFamily: monoFontFamily,
              fontSize: 25,
              fontWeight: 700,
              letterSpacing: 1.2,
              lineHeight: 1,
              flexShrink: 0,
              transform: `scale(${0.97 + 0.03 * row2Pop})`,
            }}
          >
            TESTS
          </span>
          <ArrowRight size={26} weight="bold" color={COLORS.ink} />
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 33,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1,
              color: COLORS.ink,
              whiteSpace: 'nowrap',
              display: 'inline-block',
              transform: `scale(${0.97 + 0.03 * row2Pop})`,
              transformOrigin: 'left center',
            }}
          >
            model matches the chip
          </span>
          <span
            style={{
              marginLeft: 'auto',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              height: 40,
              padding: '0 12px',
              borderRadius: 11,
              backgroundColor: COLORS.errorSoft,
              border: '2px solid rgba(239,68,68,0.34)',
              fontFamily: monoFontFamily,
              fontSize: 21,
              fontWeight: 700,
              lineHeight: 1,
              color: COLORS.error,
              whiteSpace: 'nowrap',
              opacity: enterAt(frame, cCheck3, 9),
            }}
          >
            <Info size={22} weight="fill" color={COLORS.error} />
            only tested
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
