import type {FC} from 'react';
import {
  Code,
  Cpu,
  Lock,
  Package,
  SlidersHorizontal,
  Terminal,
} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {DoodleCircle} from '../../../../src/shared/components/Doodle';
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

const LAYERS = [
  {icon: Code, label: 'app'},
  {icon: Package, label: 'OS libraries'},
  {icon: Terminal, label: 'runtime'},
  {icon: SlidersHorizontal, label: 'config'},
];

/**
 * REHOOK — "A Dockerfile freezes that whole stack. One piece stays behind:
 * the kernel."
 * Dark card: a blue-outlined IMAGE box holds four sealed layer tiles (app,
 * OS libraries, runtime, config) that cascade in on "Dockerfile freezes that
 * whole stack" and lock on "stack". On "One piece stays behind", a white
 * HOST KERNEL block sits outside the box under an OUTSIDE THE IMAGE tag,
 * circled in blue on "kernel". Blue = neutral fact; no red.
 */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cA = cue('rehook', 0); // "A"
  const cDockerfile = cue('rehook', 1); // "Dockerfile"
  const cFreezes = cue('rehook', 2); // "freezes"
  const cThat = cue('rehook', 3); // "that"
  const cWhole = cue('rehook', 4); // "whole"
  const cStack = cue('rehook', 5); // "stack."
  const cOne = cue('rehook', 6); // "One"
  const cPiece = cue('rehook', 7); // "piece"
  const cStays = cue('rehook', 8); // "stays"
  const cBehind = cue('rehook', 9); // "behind:"
  const cKernel = cue('rehook', 11); // "kernel."

  const shellIn = enterAt(frame, cA, 14);
  const panelIn = enterAt(frame, cA, 12);
  const boxIn = enterAt(frame, cDockerfile, 12);
  const tileCues = [
    cDockerfile,
    cDockerfile + 6,
    cDockerfile + 12,
    cFreezes + 2,
  ];
  const sealIn = enterAt(frame, cStack, 10);
  const sealPop = springPop(frame, fps, cStack, 11, 235, 0.65);
  const tagIn = enterAt(frame, cOne, 10);
  const kernelIn = enterAt(frame, cOne, 12);
  const kernelPop = springPop(frame, fps, cPiece, 11, 230, 0.65);
  const kernelPulse = hit(frame, cKernel, 8, 0.55);
  const kernelRing = easeProgress(frame, cKernel, 20);

  const buddyHop = -6 * hit(frame, cKernel + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cKernel, 6, 8, 0.85);

  return (
    <Layout beatIndex={3}>
      <SceneCard
        title="one piece stays behind"
        reveal={[{at: cA, bottom: 578}]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 560,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#0D0F14',
            overflow: 'hidden',
            opacity: panelIn,
            transform: `translateY(${(1 - panelIn) * 14}px)`,
          }}
        >
          {/* 1 — IMAGE box with four layer tiles */}
          <div
            style={{
              position: 'absolute',
              left: 26,
              top: 34,
              width: 380,
              height: 492,
              boxSizing: 'border-box',
              borderRadius: 22,
              backgroundColor: 'rgba(47,91,255,0.10)',
              border: '2.5px solid rgba(124,151,255,0.78)',
              opacity: boxIn,
              transform: `translateX(${(1 - boxIn) * -14}px)`,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                height: 54,
                padding: '14px 18px 0',
              }}
            >
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 27,
                  fontWeight: 700,
                  letterSpacing: 1.6,
                  color: COLORS.accentBright,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                IMAGE
              </span>
              <span
                style={{
                  marginLeft: 'auto',
                  fontFamily: monoFontFamily,
                  fontSize: 23,
                  fontWeight: 600,
                  color: '#8B93A3',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                4 layers
              </span>
            </div>

            <div
              style={{
                marginTop: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                padding: '0 16px',
              }}
            >
              {LAYERS.map((layer, i) => {
                const p = enterAt(frame, tileCues[i], 10);
                const Icon = layer.icon;
                return (
                  <div
                    key={layer.label}
                    style={{
                      height: 78,
                      boxSizing: 'border-box',
                      borderRadius: 14,
                      backgroundColor: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      padding: '0 16px',
                      opacity: p,
                      transform: `translateY(${(1 - p) * 12}px)`,
                    }}
                  >
                    <span
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: 13,
                        backgroundColor: COLORS.accentSoft,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={27} weight="bold" color={COLORS.accent} />
                    </span>
                    <span
                      style={{
                        fontFamily: headingFontFamily,
                        fontSize: 33,
                        fontWeight: 700,
                        letterSpacing: '-0.025em',
                        color: COLORS.ink,
                        lineHeight: 1,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {layer.label}
                    </span>
                    <span
                      style={{
                        marginLeft: 'auto',
                        width: 12,
                        height: 12,
                        borderRadius: 6,
                        backgroundColor: COLORS.accent,
                        flexShrink: 0,
                      }}
                    />
                  </div>
                );
              })}
            </div>

            <div
              style={{
                position: 'absolute',
                left: 16,
                right: 16,
                bottom: 14,
                height: 42,
                borderRadius: 13,
                backgroundColor: 'rgba(47,91,255,0.22)',
                border: '1.5px solid rgba(124,151,255,0.6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                opacity: sealIn,
                transform: `scale(${0.9 + 0.1 * sealPop})`,
              }}
            >
              <Lock size={22} weight="fill" color={COLORS.accentBright} />
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: 0.8,
                  color: COLORS.accentBright,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                sealed · read-only
              </span>
            </div>
          </div>

          {/* 2 — HOST KERNEL stays outside the box */}
          <div
            style={{
              position: 'absolute',
              left: 434,
              top: 120,
              width: 322,
              height: 44,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: tagIn,
              transform: `translateY(${(1 - tagIn) * 8}px)`,
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: 44,
                padding: '0 16px',
                borderRadius: 13,
                backgroundColor: 'rgba(47,91,255,0.22)',
                border: '1.5px solid rgba(124,151,255,0.65)',
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 0.8,
                color: COLORS.accentBright,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              OUTSIDE THE IMAGE
            </span>
          </div>
          <div
            style={{
              position: 'absolute',
              left: 594,
              top: 164,
              width: 0,
              height: 36,
              borderLeft: '3px dashed rgba(124,151,255,0.65)',
              opacity: kernelIn,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 434,
              top: 206,
              width: 322,
              height: 198,
              boxSizing: 'border-box',
              borderRadius: 22,
              backgroundColor: '#FFFFFF',
              border: '2.5px solid rgba(124,151,255,0.85)',
              boxShadow: `0 0 ${18 + 18 * kernelPulse}px rgba(124,151,255,${
                0.22 + 0.25 * kernelPulse
              })`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              opacity: kernelIn,
              transform: `translateY(${(1 - kernelIn) * 16}px) scale(${
                (0.92 + 0.08 * kernelPop) * (1 + 0.025 * kernelPulse)
              })`,
            }}
          >
            <span
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                backgroundColor: COLORS.ink,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Cpu size={32} weight="fill" color="#FFFFFF" />
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 40,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              HOST KERNEL
            </span>
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 0.6,
                lineHeight: 1,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
              }}
            >
              stays on host
            </span>
          </div>
          <DoodleCircle
            progress={kernelRing}
            width={354}
            height={232}
            strokeWidth={5}
            color={COLORS.accentBright}
            style={{left: 418, top: 189}}
          />
        </div>
      </SceneCard>
    </Layout>
  );
};
