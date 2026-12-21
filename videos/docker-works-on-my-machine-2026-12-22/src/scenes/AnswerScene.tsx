import type {FC} from 'react';
import {
  CheckCircle,
  Code,
  Cpu,
  Cube,
  Files,
  Gear,
  Globe,
  Link,
  Lock,
  Package,
  SlidersHorizontal,
  Terminal,
} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {MeterBar, SceneCard} from '../../../../src/shared/components/SceneKit';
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
import {ShippingBoxGlyph} from '../illustrations';

const CONTENT_TILES = [
  {icon: Code, label: 'app'},
  {icon: Package, label: 'OS libraries'},
  {icon: Terminal, label: 'runtime'},
  {icon: SlidersHorizontal, label: 'config'},
];

/**
 * ANSWER — "Picture a shipping box: packed once, sealed. Your image is that
 * box: app, OS libraries, runtime, and config. The container runs it isolated:
 * its own files and processes, capped CPU and memory, sharing the host kernel."
 * One growing card: shipping box opens, tokens drop in and the lid seals;
 * IMAGE label + 4 content tiles enter on their words; container panel opens
 * with namespaces (files/processes/network) and cgroups caps (CPU/memory
 * meters); the ink HOST KERNEL bar locks in under "shared, not shipped"; the
 * repeatable formula strip closes the beat.
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cPicture = cue('answer', 0); // "Picture"
  const cBox = cue('answer', 3); // "box:"
  const cPacked = cue('answer', 4); // "packed"
  const cOnce = cue('answer', 5); // "once,"
  const cSealed = cue('answer', 6); // "sealed."
  const cYour = cue('answer', 7); // "Your"
  const cImage = cue('answer', 8); // "image"
  const cApp = cue('answer', 12); // "app,"
  const cOS = cue('answer', 13); // "OS"
  const cLibraries = cue('answer', 14); // "libraries,"
  const cRuntime = cue('answer', 15); // "runtime,"
  const cAnd = cue('answer', 16); // "and"
  const cConfig = cue('answer', 17); // "config."
  const cThe = cue('answer', 18); // "The"
  const cContainer = cue('answer', 19); // "container"
  const cIsolated = cue('answer', 22); // "isolated:"
  const cIts = cue('answer', 23); // "its"
  const cOwn = cue('answer', 24); // "own"
  const cFiles = cue('answer', 25); // "files"
  const cProcesses = cue('answer', 27); // "processes,"
  const cCapped = cue('answer', 28); // "capped"
  const cCpu = cue('answer', 29); // "CPU"
  const cMemory = cue('answer', 31); // "memory,"
  const cSharing = cue('answer', 32); // "sharing"
  const cHost = cue('answer', 34); // "host"
  const cKernel = cue('answer', 35); // "kernel."

  const tileEnterCues = [cApp, cOS, cRuntime, cAnd];
  const tilePopCues = [cApp, cLibraries, cRuntime, cConfig];

  const shellIn = enterAt(frame, cPicture, 14);
  const imageBlockIn = enterAt(frame, cPicture, 12);
  const boxIn = enterAt(frame, cBox, 10);
  const closeP = tween(frame, cSealed, 12, 0, 1);
  const sealIn = enterAt(frame, cSealed, 10);
  const sealPop = springPop(frame, fps, cSealed, 11, 235, 0.65);
  const imagePop = springPop(frame, fps, cImage, 11, 235, 0.65);
  const labelPulse = hit(frame, cImage, 8, 0.55);
  const containerIn = enterAt(frame, cThe, 12);
  const panelIn = enterAt(frame, cContainer, 10);
  const isolatedIn = enterAt(frame, cIsolated, 10);
  const isolatedPop = springPop(frame, fps, cIsolated, 11, 235, 0.65);
  const filesActive = frame >= cOwn;
  const filesPulse = hit(frame, cFiles, 7, 0.55);
  const processesActive = frame >= cProcesses;
  const processesPulse = hit(frame, cProcesses, 7, 0.55);
  const cgroupsIn = enterAt(frame, cCapped, 10);
  const cgroupsPop = springPop(frame, fps, cCapped, 11, 235, 0.65);
  const cpuP = easeProgress(frame, cCpu, 16);
  const cpuPulse = hit(frame, cCpu, 7, 0.55);
  const memP = easeProgress(frame, cMemory, 16);
  const memPulse = hit(frame, cMemory, 7, 0.55);
  const kernelIn = enterAt(frame, cSharing, 12);
  const kernelPulse = hit(frame, cHost, 7, 0.55) + hit(frame, cKernel, 8, 0.55);
  const formulaIn = enterAt(frame, cKernel, 12);
  const formulaPop = springPop(frame, fps, cKernel, 11, 235, 0.65);

  const buddyHop =
    -5 * hit(frame, cSealed + 1, 8, 0.55) -
    5 * hit(frame, cImage + 1, 8, 0.55) -
    6 * hit(frame, cKernel + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cKernel, 6, 8, 0.85);

  return (
    <Layout beatIndex={4}>
      <SceneCard
        title="image + container"
        reveal={[
          {at: cPicture, bottom: 208},
          {at: cApp, bottom: 304},
          {at: cRuntime, bottom: 392},
          {at: cThe, bottom: 606},
          {at: cCapped, bottom: 754},
          {at: cSharing, bottom: 854},
          {at: cKernel, bottom: 954},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* BLOCK A — shipping box packed once, sealed; image = that box */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 190,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            ...riseStyle(imageBlockIn, 16),
          }}
        >
          {/* box + dropping tokens */}
          <div
            style={{
              position: 'absolute',
              left: 18,
              top: 8,
              width: 226,
              height: 172,
            }}
          >
            {[0, 1, 2, 3].map((i) => {
              const dropStart = cPacked + i * 4;
              const dropT = tween(frame, dropStart, 12, 0, 1);
              const fadeOut = tween(frame, cSealed - 2, 8, 1, 0);
              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: 76 + i * 26,
                    top: 4,
                    width: 22,
                    height: 22,
                    borderRadius: 7,
                    backgroundColor: i % 2 === 0 ? COLORS.accent : '#7C97FF',
                    opacity: frame < dropStart ? 0 : fadeOut,
                    transform: `translateY(${dropT * 84}px) scale(${
                      0.8 + 0.2 * dropT
                    })`,
                    zIndex: 1,
                  }}
                />
              );
            })}
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 22,
                zIndex: 2,
                opacity: boxIn,
                transform: `scale(${0.94 + 0.06 * boxIn})`,
                transformOrigin: 'center bottom',
              }}
            >
              <ShippingBoxGlyph
                width={226}
                open={1 - closeP}
                label={frame >= cImage ? 'IMAGE' : 'BOX'}
                style={{
                  transform: `scale(${1 + 0.04 * labelPulse})`,
                  transformOrigin: 'center center',
                }}
              />
            </div>
          </div>

          {/* copy */}
          <div
            style={{
              position: 'absolute',
              left: 264,
              top: 22,
              width: 496,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 42,
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  lineHeight: 1,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                shipping box
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  height: 46,
                  padding: '0 15px',
                  borderRadius: 13,
                  backgroundColor: COLORS.accent,
                  fontFamily: monoFontFamily,
                  fontSize: 27,
                  fontWeight: 700,
                  letterSpacing: 1.2,
                  color: '#FFFFFF',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  opacity: enterAt(frame, cImage, 8),
                  transform: `scale(${0.82 + 0.18 * imagePop})`,
                  transformOrigin: 'left center',
                }}
              >
                IMAGE
              </span>
            </div>
            <div
              style={{
                marginTop: 18,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                opacity: enterAt(frame, cOnce, 10),
                transform: `translateY(${(1 - enterAt(frame, cOnce, 10)) * 8}px)`,
              }}
            >
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 25,
                  fontWeight: 700,
                  letterSpacing: 0.6,
                  color: COLORS.secondary,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                packed once
              </span>
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 25,
                  fontWeight: 700,
                  color: COLORS.secondary,
                  lineHeight: 1,
                }}
              >
                ·
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  height: 42,
                  padding: '0 13px',
                  borderRadius: 12,
                  backgroundColor: COLORS.passSoft,
                  border: '1.5px solid rgba(24,180,107,0.36)',
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  color: '#0E8A54',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  opacity: sealIn,
                  transform: `scale(${0.86 + 0.14 * sealPop})`,
                  transformOrigin: 'left center',
                }}
              >
                <CheckCircle size={23} weight="fill" color={COLORS.pass} />
                sealed
              </span>
            </div>
            <div
              style={{
                marginTop: 16,
                fontFamily: headingFontFamily,
                fontSize: 28,
                fontWeight: 600,
                letterSpacing: '-0.015em',
                lineHeight: 1.1,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
                opacity: enterAt(frame, cYour, 10),
                transform: `translateY(${(1 - enterAt(frame, cYour, 10)) * 8}px)`,
              }}
            >
              your image is that box
            </div>
          </div>
        </div>

        {/* BLOCK B — image contents: app, OS libraries, runtime, config */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 224,
            width: 782,
            height: 168,
          }}
        >
          {CONTENT_TILES.map((tile, i) => {
            const row = Math.floor(i / 2);
            const col = i % 2;
            const p = enterAt(frame, tileEnterCues[i], 10);
            const pop = springPop(frame, fps, tilePopCues[i], 11, 235, 0.65);
            const pulse = hit(frame, tilePopCues[i], 7, 0.55);
            const Icon = tile.icon;
            const active = frame >= tilePopCues[i];
            return (
              <div
                key={tile.label}
                style={{
                  position: 'absolute',
                  left: col * 401,
                  top: row * 88,
                  width: 381,
                  height: 80,
                  boxSizing: 'border-box',
                  borderRadius: 18,
                  backgroundColor: active ? '#F4F7FF' : '#FFFFFF',
                  border: `2px solid ${
                    active ? 'rgba(47,91,255,0.40)' : COLORS.cardBorder
                  }`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '0 16px',
                  opacity: p,
                  transform: `translateY(${(1 - p) * 10}px) scale(${
                    (0.96 + 0.04 * pop) * (1 + 0.02 * pulse)
                  })`,
                  transformOrigin: 'left center',
                }}
              >
                <span
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    backgroundColor: COLORS.accentSoft,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={28} weight="bold" color={COLORS.accent} />
                </span>
                <span
                  style={{
                    fontFamily: headingFontFamily,
                    fontSize: 35,
                    fontWeight: 700,
                    letterSpacing: '-0.025em',
                    color: COLORS.ink,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {tile.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* BLOCK C — container: namespaces + cgroups */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 406,
            width: 782,
            height: 348,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${COLORS.cardBorder}`,
            boxShadow: '0 8px 20px rgba(13,15,20,0.05)',
            opacity: containerIn,
            transform: `translateY(${(1 - containerIn) * 14}px)`,
          }}
        >
          {/* header */}
          <div
            style={{
              position: 'absolute',
              left: 18,
              right: 18,
              top: 14,
              height: 44,
              display: 'flex',
              alignItems: 'center',
              gap: 11,
            }}
          >
            <span
              style={{
                width: 42,
                height: 42,
                borderRadius: 12,
                backgroundColor: COLORS.ink,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Cube size={25} weight="fill" color="#FFFFFF" />
            </span>
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: 1.2,
                color: COLORS.ink,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              CONTAINER
            </span>
            <span
              style={{
                marginLeft: 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                height: 40,
                padding: '0 13px',
                borderRadius: 12,
                backgroundColor: COLORS.accentSoft,
                border: '1.5px solid rgba(47,91,255,0.34)',
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.accent,
                lineHeight: 1,
                whiteSpace: 'nowrap',
                opacity: isolatedIn,
                transform: `scale(${0.88 + 0.12 * isolatedPop})`,
                transformOrigin: 'right center',
              }}
            >
              <Lock size={22} weight="fill" color={COLORS.accent} />
              isolated
            </span>
          </div>

          {/* namespaces panel */}
          <div
            style={{
              position: 'absolute',
              left: 18,
              right: 18,
              top: 68,
              height: 132,
              boxSizing: 'border-box',
              borderRadius: 18,
              backgroundColor: '#F4F7FF',
              border: '2px solid rgba(47,91,255,0.26)',
              padding: '10px 14px',
              opacity: panelIn,
              transform: `translateY(${(1 - panelIn) * 10}px)`,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                height: 30,
              }}
            >
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: 0.8,
                  color: COLORS.accent,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                namespaces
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
                own view of the machine
              </span>
            </div>
            <div style={{display: 'flex', gap: 10, marginTop: 9, height: 70}}>
              {[
                {
                  icon: Files,
                  label: 'files',
                  active: filesActive,
                  pulse: filesPulse,
                },
                {
                  icon: Gear,
                  label: 'processes',
                  active: processesActive,
                  pulse: processesPulse,
                },
                {icon: Globe, label: 'network', active: false, pulse: 0},
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    style={{
                      flex: 1,
                      boxSizing: 'border-box',
                      borderRadius: 14,
                      backgroundColor: item.active ? '#FFFFFF' : 'rgba(255,255,255,0.6)',
                      border: `2px solid ${
                        item.active ? 'rgba(47,91,255,0.48)' : COLORS.cardBorder
                      }`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 9,
                      transform: `scale(${1 + 0.035 * item.pulse})`,
                    }}
                  >
                    <Icon
                      size={27}
                      weight="bold"
                      color={item.active ? COLORS.accent : COLORS.secondary}
                    />
                    <span
                      style={{
                        fontFamily: headingFontFamily,
                        fontSize: 30,
                        fontWeight: 700,
                        letterSpacing: '-0.02em',
                        color: item.active ? COLORS.ink : COLORS.secondary,
                        lineHeight: 1,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* cgroups panel */}
          <div
            style={{
              position: 'absolute',
              left: 18,
              right: 18,
              top: 210,
              height: 124,
              boxSizing: 'border-box',
              borderRadius: 18,
              backgroundColor: '#FFFFFF',
              border: `2px solid ${COLORS.cardBorder}`,
              padding: '10px 14px',
              opacity: cgroupsIn,
              transform: `translateY(${(1 - cgroupsIn) * 10}px) scale(${
                0.97 + 0.03 * cgroupsPop
              })`,
              transformOrigin: 'center center',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', height: 28}}>
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: 0.8,
                  color: COLORS.accent,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                cgroups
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
                hard limits
              </span>
            </div>
            <div style={{display: 'flex', gap: 14, marginTop: 9, height: 66}}>
              {[
                {
                  label: 'CPU',
                  value: 0.68 * cpuP,
                  pulse: cpuPulse,
                },
                {
                  label: 'memory',
                  value: 0.54 * memP,
                  pulse: memPulse,
                },
              ].map((meter) => (
                <div
                  key={meter.label}
                  style={{
                    flex: 1,
                    boxSizing: 'border-box',
                    borderRadius: 14,
                    backgroundColor: '#F4F7FF',
                    border: '1.5px solid rgba(47,91,255,0.22)',
                    padding: '7px 12px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      height: 28,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: headingFontFamily,
                        fontSize: 27,
                        fontWeight: 700,
                        letterSpacing: '-0.02em',
                        color: COLORS.ink,
                        lineHeight: 1,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {meter.label}
                    </span>
                    <span
                      style={{
                        marginLeft: 'auto',
                        fontFamily: monoFontFamily,
                        fontSize: 22,
                        fontWeight: 700,
                        color: COLORS.accent,
                        lineHeight: 1,
                        whiteSpace: 'nowrap',
                        transform: `scale(${1 + 0.05 * meter.pulse})`,
                        transformOrigin: 'right center',
                      }}
                    >
                      capped
                    </span>
                  </div>
                  <MeterBar
                    value={meter.value}
                    color={COLORS.accent}
                    track="#DCE4FF"
                    height={18}
                    style={{marginTop: 9}}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BLOCK D — host kernel bar */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 768,
            width: 782,
            height: 86,
            boxSizing: 'border-box',
            borderRadius: 18,
            backgroundColor: '#0D0F14',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '0 20px',
            opacity: kernelIn,
            transform: `translateY(${(1 - kernelIn) * 12}px) scale(${
              1 + 0.015 * kernelPulse
            })`,
          }}
        >
          <span
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              backgroundColor: 'rgba(124,151,255,0.22)',
              border: '1.5px solid rgba(124,151,255,0.55)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Cpu size={27} weight="fill" color={COLORS.accentBright} />
          </span>
          <div>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 35,
                fontWeight: 700,
                letterSpacing: '-0.025em',
                lineHeight: 1,
                color: '#FFFFFF',
                whiteSpace: 'nowrap',
              }}
            >
              HOST KERNEL
            </div>
            <div
              style={{
                marginTop: 7,
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 700,
                letterSpacing: 0.4,
                lineHeight: 1,
                color: COLORS.accentBright,
                whiteSpace: 'nowrap',
              }}
            >
              shared, not shipped
            </div>
          </div>
          <span
            style={{
              marginLeft: 'auto',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              height: 40,
              padding: '0 12px',
              borderRadius: 11,
              backgroundColor: 'rgba(47,91,255,0.24)',
              border: '1.5px solid rgba(124,151,255,0.55)',
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 700,
              color: COLORS.accentBright,
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            <Link size={21} weight="bold" color={COLORS.accentBright} />
            host-provided
          </span>
        </div>

        {/* BLOCK E — repeatable formula strip */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 866,
            width: 782,
            height: 88,
            boxSizing: 'border-box',
            borderRadius: 18,
            backgroundColor: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.34)',
            padding: '0 18px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 8,
            opacity: formulaIn,
            transform: `translateY(${(1 - formulaIn) * 10}px) scale(${
              0.97 + 0.03 * formulaPop
            })`,
            transformOrigin: 'center center',
          }}
        >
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
            <span style={{color: COLORS.accent}}>IMAGE</span> = APP + OS LIBS +
            RUNTIME + CONFIG
          </div>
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
            <span style={{color: COLORS.accent}}>CONTAINER</span> = IMAGE + HOST
            KERNEL
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
