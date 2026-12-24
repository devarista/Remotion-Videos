import type {FC, ReactNode} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Camera, ChatCircle, Cpu, HardDrive, MapPin, Memory, MusicNote} from '@phosphor-icons/react';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {enterAt, fmtInt} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
import {cue} from '../cues';
import {BAND, BAND_LABEL, CAMERA_WRAP, COPPER, CORAL, EMBER, MUTED, PAPER, STAGE_LEFT, STAGE_W, lin} from './anim';

/**
 * HOOK — the OS stack, full-frame, no card, fills pre-zoom y470..~1296:
 * Android apps band (150) · KERNEL band (258) · hardware band (72) end at
 * y978; narrow counter + Why? (<=570 wide) continue below y1000.
 *
 * TTS cues (words_raw, beat-local): Linux 2 · deleted 20 · C 58 · Rust 76 · Why 100.
 * - binder.c erases LINEARLY 20 -> 64 across "deleted … of C" WITHOUT clipping
 *   text mid-word: code bars shrink to 0 width, module border/label/icon fade
 *   linearly to 0.08 opacity, a coral strike draws across. The label stays
 *   legible until it fades. "GONE" sublabel enters f28 -> 36 (only after
 *   "deleted" starts f20; visible from f30).
 * - kernel die turns 360° LINEARLY 20 -> 76, front-facing on "Rust".
 * - binder.rs wipes in LINEARLY 76 -> 90; both modules (272 wide) sit 20px
 *   inside the kernel band's inner right/left edges at every frame.
 * - counter 0 -> 11,470 rolls LINEARLY 20 -> 82 (still rolling on "Rust").
 */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();
  const beatDuration = BEATS[0].durationInFrames;
  const cLinux = cue('hook', 0); // 2
  const cDeleted = cue('hook', 2); // 20
  const cC = cue('hook', 7); // 58
  const cRust = cue('hook', 10); // 76 (token ends 86)
  const cWhy = cue('hook', 11); // 100

  const cameraScale = 1.02 + 0.05 * lin(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const stackIn = enterAt(frame, cLinux, 14);
  // binder.c erase progress, linear across "deleted … of C" (20 -> 64).
  const erase = lin(frame, cDeleted, 64 - cDeleted);
  const contentOp = 1 - 0.92 * erase; // fades to 0.08 — label stays legible while fading
  const goneIn = enterAt(frame, cDeleted + 8, 8); // f28 -> f36; zero before f28
  // 360° linear turn: starts on "deleted" (20), lands front-facing on "Rust" (76).
  const dieRot = 360 * lin(frame, cDeleted, cRust - cDeleted);
  const dieBob = Math.sin(frame / 16) * 5;
  const corePulse = 0.62 + 0.38 * Math.sin(frame / 8);
  // binder.rs linear wipe-in on "Rust" (76 -> 90).
  const rsWipe = lin(frame, cRust, 14);
  // counter 0 -> 11,470 linear 20 -> 82: still moving on "Rust" (76).
  const countP = lin(frame, cDeleted, 62);
  const linesVal = Math.round(11470 * countP);
  const numIn = enterAt(frame, cDeleted, 10);
  const labelIn = enterAt(frame, cC, 10);
  const whyIn = enterAt(frame, cWhy, 12);
  const glowPulse = 0.55 + 0.45 * Math.sin(frame / 9);
  const gonePulse = 0.72 + 0.28 * Math.sin(frame / 8);

  const apps: Array<{key: string; node: ReactNode}> = [
    {key: 'android', node: <DevIcon name="android" size={72} />},
    {key: 'chat', node: <ChatCircle size={46} weight="bold" color={MUTED} />},
    {key: 'cam', node: <Camera size={46} weight="bold" color={MUTED} />},
    {key: 'map', node: <MapPin size={46} weight="bold" color={MUTED} />},
    {key: 'music', node: <MusicNote size={46} weight="bold" color={MUTED} />},
  ];
  const hardware = [
    {icon: <Memory size={30} weight="bold" color={MUTED} />, label: 'RAM'},
    {icon: <Cpu size={30} weight="bold" color={MUTED} />, label: 'SOC'},
    {icon: <HardDrive size={30} weight="bold" color={MUTED} />, label: 'STORAGE'},
  ];
  const codeLines = [108, 82, 122, 68];

  return (
    <AbsoluteFill style={{backgroundColor: 'transparent'}}>
      <div
        style={{
          ...CAMERA_WRAP,
          transform: `scale(${cameraScale})`,
          filter: `blur(${cameraBlur}px)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: STAGE_LEFT,
            top: 470,
            width: STAGE_W,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* ANDROID APPS band — android mark 72px + glyph tiles */}
          <div style={{...BAND, height: 150, padding: '10px 22px', opacity: stackIn, flexShrink: 0}}>
            <div style={BAND_LABEL}>ANDROID APPS · USER SPACE</div>
            <div style={{display: 'flex', gap: 12, marginTop: 8, alignItems: 'center'}}>
              {apps.map((a, i) => (
                <div
                  key={a.key}
                  style={{
                    width: i === 0 ? 118 : 96,
                    height: 96,
                    borderRadius: 14,
                    backgroundColor: i === 0 ? '#26262A' : '#222226',
                    border: '1.5px solid #34343A',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: enterAt(frame, cLinux + i * 4, 12),
                    transform: `translateY(${(1 - enterAt(frame, cLinux + i * 4, 12)) * 12}px)`,
                    boxSizing: 'border-box',
                    flexShrink: 0,
                  }}
                >
                  {a.node}
                </div>
              ))}
              <span style={{fontFamily: monoFontFamily, fontSize: 15, letterSpacing: 1, color: MUTED, marginLeft: 2, whiteSpace: 'nowrap'}}>
                + thousands of apps
              </span>
            </div>
          </div>

          {/* KERNEL band — binder.c (272) · rotating kernel die (168) · binder.rs (272) */}
          <div
            style={{
              ...BAND,
              height: 258,
              marginTop: 14,
              padding: '12px 20px',
              position: 'relative',
              opacity: stackIn,
              flexShrink: 0,
            }}
          >
            <div style={{position: 'absolute', left: 22, top: 12, ...BAND_LABEL, color: EMBER}}>KERNEL</div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                height: 196,
                marginTop: 26,
                position: 'relative',
              }}
            >
              {/* binder.c module (272x196) — bar-shrink + fade + strike, NO text clip */}
              <div
                style={{
                  width: 272,
                  height: 196,
                  position: 'relative',
                  borderRadius: 16,
                  backgroundColor: '#1E1E1E',
                  boxSizing: 'border-box',
                  flexShrink: 0,
                }}
              >
                {/* border fades with the content to 0.08 */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 16,
                    border: `2.5px ${erase > 0.5 ? 'dashed' : 'solid'} ${COPPER}`,
                    opacity: contentOp,
                    boxSizing: 'border-box',
                  }}
                />
                {/* content: label stays legible while fading (no clip-path) */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: '0 16px',
                    opacity: contentOp,
                    boxSizing: 'border-box',
                  }}
                >
                  <DevIcon name="c" size={72} />
                  <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
                    <span style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 26, color: COPPER, whiteSpace: 'nowrap'}}>
                      binder.c
                    </span>
                    <span style={{fontFamily: monoFontFamily, fontSize: 14, letterSpacing: 1.5, color: MUTED, whiteSpace: 'nowrap'}}>
                      C · SINCE 2009
                    </span>
                    <div style={{display: 'flex', flexDirection: 'column', gap: 6, marginTop: 6}}>
                      {codeLines.map((w, i) => (
                        <span
                          key={i}
                          style={{
                            width: w * (1 - erase),
                            height: 7,
                            borderRadius: 4,
                            backgroundColor: '#3A3A40',
                            display: 'block',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                {/* strike draws linearly across the module */}
                <div
                  style={{
                    position: 'absolute',
                    left: 18,
                    right: 18,
                    top: '50%',
                    height: 5,
                    marginTop: -2.5,
                    borderRadius: 3,
                    backgroundColor: CORAL,
                    transform: `scaleX(${erase})`,
                    transformOrigin: 'left center',
                    opacity: erase > 0 ? 1 : 0,
                    zIndex: 2,
                  }}
                />
                {/* GONE sublabel — only after "deleted" starts (f28 -> 36, visible from f30) */}
                <div
                  style={{
                    position: 'absolute',
                    right: 14,
                    bottom: 12,
                    fontFamily: monoFontFamily,
                    fontWeight: 700,
                    fontSize: 17,
                    letterSpacing: 2,
                    color: CORAL,
                    border: `2px solid ${CORAL}`,
                    borderRadius: 8,
                    padding: '4px 9px',
                    backgroundColor: '#1E1E1E',
                    opacity: goneIn * gonePulse,
                    lineHeight: '18px',
                  }}
                >
                  GONE
                </div>
              </div>

              {/* rotating kernel die — 360° linear 20 -> 76, settles front-facing */}
              <div
                style={{
                  width: 168,
                  height: 200,
                  position: 'relative',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div style={{position: 'absolute', top: 0, display: 'flex', gap: 18}}>
                  {[0, 1, 2, 3].map((i) => (
                    <span key={i} style={{width: 13, height: 13, borderRadius: 4, backgroundColor: '#3A3A40'}} />
                  ))}
                </div>
                <div style={{position: 'absolute', bottom: 0, display: 'flex', gap: 18}}>
                  {[0, 1, 2, 3].map((i) => (
                    <span key={i} style={{width: 13, height: 13, borderRadius: 4, backgroundColor: '#3A3A40'}} />
                  ))}
                </div>
                <div
                  style={{
                    width: 132,
                    height: 132,
                    borderRadius: 22,
                    border: '2.5px solid #4A4A52',
                    background:
                      'repeating-linear-gradient(0deg, transparent 0 17px, rgba(255,255,255,0.055) 17px 18px), repeating-linear-gradient(90deg, transparent 0 22px, rgba(255,255,255,0.045) 22px 23px), linear-gradient(160deg, #2B2B30 0%, #1E1E1E 62%)',
                    boxSizing: 'border-box',
                    transform: `translateY(${dieBob}px) rotate(${dieRot}deg)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                  }}
                >
                  {/* index notch so the 360° linear turn reads as rotation at every frame */}
                  <span
                    style={{
                      position: 'absolute',
                      top: 9,
                      left: '50%',
                      marginLeft: -4,
                      width: 8,
                      height: 16,
                      borderRadius: 4,
                      backgroundColor: EMBER,
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      bottom: 10,
                      left: 12,
                      fontFamily: monoFontFamily,
                      fontWeight: 700,
                      fontSize: 17,
                      letterSpacing: 1,
                      color: MUTED,
                    }}
                  >
                    K
                  </span>
                  <div
                    style={{
                      width: 62,
                      height: 62,
                      borderRadius: 13,
                      border: `3px solid ${EMBER}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 7,
                        backgroundColor: EMBER,
                        opacity: corePulse,
                        transform: `rotate(${-dieRot}deg)`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* binder.rs module (272x196) — linear wipe-in on "Rust" (76 -> 90), fully inside band */}
              <div
                style={{
                  width: 272,
                  height: 196,
                  borderRadius: 16,
                  border: `2.5px solid ${EMBER}`,
                  backgroundColor: '#1E1E1E',
                  boxSizing: 'border-box',
                  clipPath: `inset(0 ${(1 - rsWipe) * 100}% 0 0)`,
                  boxShadow: `0 0 ${14 + 12 * glowPulse}px rgba(255,138,61,${0.12 + 0.10 * glowPulse})`,
                  flexShrink: 0,
                  overflow: 'hidden',
                }}
              >
                <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px', height: '100%', boxSizing: 'border-box'}}>
                  <DevIcon name="rust" size={72} />
                  <div style={{display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0}}>
                    <span style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 26, color: EMBER, whiteSpace: 'nowrap'}}>
                      binder.rs
                    </span>
                    <span style={{fontFamily: monoFontFamily, fontSize: 14, letterSpacing: 1.5, color: MUTED, whiteSpace: 'nowrap'}}>
                      RUST · 7.4
                    </span>
                    <div style={{display: 'flex', flexDirection: 'column', gap: 6, marginTop: 6}}>
                      {codeLines.map((w, i) => (
                        <span
                          key={i}
                          style={{
                            width: w,
                            height: 7,
                            borderRadius: 4,
                            backgroundColor: i === 1 ? EMBER : '#4A3A30',
                            display: 'block',
                            opacity: 0.65 + 0.35 * Math.sin(frame / 7 + i),
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* HARDWARE band */}
          <div
            style={{
              ...BAND,
              height: 72,
              marginTop: 14,
              padding: '0 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              opacity: stackIn,
              flexShrink: 0,
            }}
          >
            <span style={BAND_LABEL}>HARDWARE</span>
            <div style={{display: 'flex', gap: 34, alignItems: 'center'}}>
              {hardware.map((h) => (
                <span key={h.label} style={{display: 'flex', alignItems: 'center', gap: 12}}>
                  {h.icon}
                  <span style={{fontFamily: monoFontFamily, fontSize: 20, letterSpacing: 2, color: MUTED}}>{h.label}</span>
                </span>
              ))}
            </div>
          </div>

          {/* narrow zone below y1000 (all <=570 wide): counter + Why? */}
          <div
            style={{
              marginTop: 38,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              opacity: numIn,
            }}
          >
            <div
              style={{
                fontFamily: headingFontFamily,
                fontWeight: 800,
                fontSize: 162,
                lineHeight: '168px',
                letterSpacing: -3,
                color: PAPER,
                fontVariantNumeric: 'tabular-nums',
                whiteSpace: 'nowrap',
              }}
            >
              {fmtInt(linesVal)}
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 20,
                letterSpacing: 4,
                color: MUTED,
                opacity: labelIn,
              }}
            >
              LINES OF C DELETED
            </div>
          </div>

          {/* Why? on its cue */}
          <div
            style={{
              marginTop: 26,
              fontFamily: headingFontFamily,
              fontWeight: 800,
              fontSize: 74,
              lineHeight: '78px',
              color: EMBER,
              opacity: whyIn,
              transform: `translateY(${(1 - whyIn) * 14}px)`,
              textShadow: `0 0 ${12 + 10 * glowPulse}px rgba(255,138,61,0.35)`,
            }}
          >
            Why?
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
