import type {FC} from 'react';
import {CheckCircle, Cpu, PushPin, XCircle} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  enterAt,
  hit,
  riseStyle,
  springPop,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {ShippingBoxGlyph} from '../illustrations';

const STAGES = [
  {label: 'CI', checkAt: 4},
  {label: 'STAGING', checkAt: 6},
  {label: 'PROD', checkAt: 6},
];

/**
 * PAYOFF — "Pin one image for CI and production. Docker fixes the box, not
 * the kernel or CPU architecture."
 * Pipeline card: one pinned IMAGE box feeds CI / STAGING / PROD; each stage
 * lights green with the same image. Limits card: green "inside the box"
 * (libraries, config) vs neutral "outside the box" chips kernel + CPU
 * architecture, with the verified red example chip `amd64 ✗ arm64` popping on
 * "architecture". Green = fixed/same image; blue = pipeline/labels; ink =
 * host-provided kernel/CPU; red = arch mismatch example only.
 */
export const PayoffScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cPin = cue('payoff', 0); // "Pin"
  const cOne = cue('payoff', 1); // "one"
  const cImage = cue('payoff', 2); // "image"
  const cFor = cue('payoff', 3); // "for"
  const cCI = cue('payoff', 4); // "CI"
  const cAnd = cue('payoff', 5); // "and"
  const cProduction = cue('payoff', 6); // "production."
  const cDocker = cue('payoff', 7); // "Docker"
  const cFixes = cue('payoff', 8); // "fixes"
  const cThe = cue('payoff', 9); // "the"
  const cBox = cue('payoff', 10); // "box,"
  const cNot = cue('payoff', 11); // "not"
  const cKernel = cue('payoff', 13); // "kernel"
  const cCpu = cue('payoff', 15); // "CPU"
  const cArchitecture = cue('payoff', 16); // "architecture."

  const shellIn = enterAt(frame, cPin, 14);
  const pipelineIn = enterAt(frame, cPin, 12);
  const imageIn = enterAt(frame, cImage, 11);
  const pinPop = springPop(frame, fps, cOne, 11, 235, 0.65);
  const stagesIn = enterAt(frame, cFor, 10);
  const checks = [cCI, cProduction, cProduction + 4];
  const limitsIn = enterAt(frame, cDocker, 12);
  const row1In = enterAt(frame, cFixes, 10);
  const row1Pop = springPop(frame, fps, cBox, 11, 235, 0.65);
  const row1Pulse = hit(frame, cThe, 7, 0.55);
  const row2In = enterAt(frame, cNot, 10);
  const kernelIn = enterAt(frame, cKernel, 9);
  const cpuIn = enterAt(frame, cCpu, 9);
  const cpuPop = springPop(frame, fps, cArchitecture, 11, 235, 0.65);
  const archIn = enterAt(frame, cArchitecture, 10);
  const archPop = springPop(frame, fps, cArchitecture, 11, 240, 0.65);
  const archPulse = hit(frame, cArchitecture + 2, 8, 0.55);

  const buddyHop =
    -5 * hit(frame, cProduction + 4, 8, 0.55) -
    6 * hit(frame, cArchitecture + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cArchitecture, 6, 8, 0.85);

  return (
    <Layout beatIndex={5}>
      <SceneCard
        title="pin the box"
        reveal={[
          {at: cPin, bottom: 258},
          {at: cDocker, bottom: 466},
          {at: cNot, bottom: 620},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* BLOCK 1 — one pinned image feeds every stage */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 240,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            ...riseStyle(pipelineIn, 16),
          }}
        >
          {/* pinned image tile */}
          <div
            style={{
              position: 'absolute',
              left: 16,
              top: 20,
              width: 204,
              height: 200,
              boxSizing: 'border-box',
              borderRadius: 20,
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(47,91,255,0.42)',
              boxShadow: '0 8px 18px rgba(47,91,255,0.10)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              opacity: imageIn,
              transform: `translateY(${(1 - imageIn) * 10}px) scale(${
                0.94 + 0.06 * pinPop
              })`,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                marginTop: 12,
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 700,
                letterSpacing: 1,
                color: COLORS.accent,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              <PushPin size={22} weight="fill" color={COLORS.accent} />
              PINNED
            </div>
            <div style={{marginTop: 8}}>
              <ShippingBoxGlyph width={128} />
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: monoFontFamily,
                fontSize: 21,
                fontWeight: 600,
                color: COLORS.secondary,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              image@sha256
            </div>
          </div>

          {/* connector line */}
          <div
            style={{
              position: 'absolute',
              left: 220,
              top: 118,
              width: 530,
              borderTop: '3px dashed rgba(47,91,255,0.35)',
              opacity: stagesIn,
            }}
          />

          {/* stage tiles */}
          {STAGES.map((stage, i) => {
            const tileIn = enterAt(frame, cFor + i * 3, 10);
            const checkCue = checks[i];
            const checked = frame >= checkCue;
            const checkPop = springPop(frame, fps, checkCue, 11, 235, 0.65);
            return (
              <div
                key={stage.label}
                style={{
                  position: 'absolute',
                  left: 238 + i * 176,
                  top: 44,
                  width: 164,
                  height: 152,
                  boxSizing: 'border-box',
                  borderRadius: 18,
                  backgroundColor: checked ? COLORS.passSoft : '#FFFFFF',
                  border: `2px solid ${
                    checked ? 'rgba(24,180,107,0.42)' : COLORS.cardBorder
                  }`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  opacity: tileIn,
                  transform: `translateY(${(1 - tileIn) * 10}px)`,
                  zIndex: 1,
                }}
              >
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 24,
                    fontWeight: 700,
                    letterSpacing: 0.8,
                    color: checked ? '#0E8A54' : COLORS.ink,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {stage.label}
                </span>
                {checked ? (
                  <CheckCircle
                    size={52}
                    weight="fill"
                    color={COLORS.pass}
                    style={{
                      display: 'block',
                      transform: `scale(${0.5 + 0.5 * checkPop})`,
                    }}
                  />
                ) : (
                  <span
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 22,
                      backgroundColor: '#F0EDE6',
                      display: 'inline-block',
                    }}
                  />
                )}
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 22,
                    fontWeight: 700,
                    color: checked ? '#0E8A54' : COLORS.secondary,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  same image
                </span>
              </div>
            );
          })}
        </div>

        {/* BLOCK 2A — what Docker fixes: inside the box */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 274,
            width: 782,
            height: 192,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${COLORS.cardBorder}`,
            boxShadow: '0 8px 20px rgba(13,15,20,0.05)',
            opacity: limitsIn,
            transform: `translateY(${(1 - limitsIn) * 14}px)`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 18,
              right: 18,
              top: 10,
              height: 32,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 25,
                fontWeight: 700,
                letterSpacing: 1,
                color: COLORS.ink,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              WHAT DOCKER FIXES
            </span>
            <span
              style={{
                marginLeft: 'auto',
                fontFamily: monoFontFamily,
                fontSize: 22,
                fontWeight: 600,
                color: COLORS.secondary,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              inside vs outside
            </span>
          </div>

          {/* row 1 — fixed inside the box (green) */}
          <div
            style={{
              position: 'absolute',
              left: 16,
              right: 16,
              top: 50,
              height: 122,
              boxSizing: 'border-box',
              borderRadius: 18,
              backgroundColor: COLORS.passSoft,
              border: '2px solid rgba(24,180,107,0.36)',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '0 16px',
              opacity: row1In,
              transform: `translateY(${(1 - row1In) * 10}px) scale(${
                (0.97 + 0.03 * row1Pop) * (1 + 0.015 * row1Pulse)
              })`,
              transformOrigin: 'left center',
            }}
          >
            <span
              style={{
                width: 52,
                height: 52,
                borderRadius: 15,
                backgroundColor: COLORS.pass,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <CheckCircle size={32} weight="fill" color="#FFFFFF" />
            </span>
            <div style={{minWidth: 0}}>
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
                inside the box
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: headingFontFamily,
                  fontSize: 28,
                  fontWeight: 600,
                  letterSpacing: '-0.015em',
                  lineHeight: 1,
                  color: COLORS.secondary,
                  whiteSpace: 'nowrap',
                }}
              >
                libraries · config
              </div>
            </div>
            <span
              style={{
                marginLeft: 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                height: 44,
                padding: '0 15px',
                borderRadius: 12,
                backgroundColor: COLORS.pass,
                fontFamily: monoFontFamily,
                fontSize: 25,
                fontWeight: 700,
                letterSpacing: 0.8,
                color: '#FFFFFF',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              FIXED
            </span>
          </div>

        </div>

        {/* BLOCK 2B — outside the box (neutral kernel/CPU + red arch example) */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 478,
            width: 782,
            height: 142,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '14px 16px',
            opacity: row2In,
            transform: `translateY(${(1 - row2In) * 10}px)`,
          }}
        >
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <span
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  backgroundColor: COLORS.ink,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Cpu size={27} weight="fill" color="#FFFFFF" />
              </span>
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 35,
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                  lineHeight: 1,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                outside the box
              </span>
              {frame >= cArchitecture ? (
                <span
                  style={{
                    marginLeft: 'auto',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    height: 40,
                    padding: '0 12px',
                    borderRadius: 11,
                    backgroundColor: COLORS.errorSoft,
                    border: '1.5px solid rgba(239,68,68,0.42)',
                    fontFamily: monoFontFamily,
                    fontSize: 22,
                    fontWeight: 700,
                    color: '#D92D2D',
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                    opacity: archIn,
                    transform: `scale(${
                      (0.84 + 0.16 * archPop) * (1 + 0.03 * archPulse)
                    })`,
                    transformOrigin: 'right center',
                  }}
                >
                  <XCircle size={20} weight="fill" color={COLORS.error} />
                  amd64 ✗ arm64
                </span>
              ) : null}
            </div>
            <div
              style={{
                marginTop: 14,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  height: 44,
                  padding: '0 14px',
                  borderRadius: 12,
                  backgroundColor: '#FFFFFF',
                  border: '2px solid rgba(13,15,20,0.16)',
                  fontFamily: headingFontFamily,
                  fontSize: 26,
                  fontWeight: 700,
                  letterSpacing: '-0.015em',
                  color: COLORS.ink,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  opacity: kernelIn,
                  transform: `translateY(${(1 - kernelIn) * 8}px)`,
                }}
              >
                kernel
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  height: 44,
                  padding: '0 14px',
                  borderRadius: 12,
                  backgroundColor: '#FFFFFF',
                  border: '2px solid rgba(13,15,20,0.16)',
                  fontFamily: headingFontFamily,
                  fontSize: 26,
                  fontWeight: 700,
                  letterSpacing: '-0.015em',
                  color: COLORS.ink,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  opacity: cpuIn,
                  transform: `translateY(${(1 - cpuIn) * 8}px) scale(${
                    0.94 + 0.06 * cpuPop
                  })`,
                  transformOrigin: 'left center',
                }}
              >
                CPU architecture
              </span>
              <span
                style={{
                  marginLeft: 'auto',
                  fontFamily: monoFontFamily,
                  fontSize: 21,
                  fontWeight: 600,
                  color: COLORS.secondary,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                host-provided
              </span>
            </div>
          </div>
      </SceneCard>
    </Layout>
  );
};
