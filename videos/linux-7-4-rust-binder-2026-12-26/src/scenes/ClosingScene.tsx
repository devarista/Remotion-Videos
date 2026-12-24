import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Camera, ChatCircle, Cpu, HardDrive, MapPin, Memory, MusicNote} from '@phosphor-icons/react';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {enterAt} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
import {cue} from '../cues';
import {BAND_LABEL, CAMERA_WRAP, CORAL, EMBER, MUTED, PAPER, STAGE_LEFT, STAGE_W, lin} from './anim';

const DIM_LABEL = {
  fontFamily: monoFontFamily,
  fontWeight: 700,
  fontSize: 16,
  letterSpacing: 3,
  color: '#6F6F77',
} as const;

/**
 * CLOSING — resolved OS stack, full-frame, no card/chip, fills pre-zoom
 * y520..~1306: dim apps band 74 (520..594) · ember kernel band 288 (608..896)
 * · dim hardware band 64 (910..974) · narrow callout / 560-wide ECG / pill /
 * footer (below y1000, all <=570 wide).
 * Inside the kernel band: ghost dashed binder.c slot with a big faded C mark
 * (88px), pulsing Rust core (DevIcon 88px) centre, ACTIVE DRIVER module right.
 * TTS cues (words_raw, beat-local): That 2 · mattered 28 · Rust 53 · only 75 ·
 * Binder 82 · What 108 · think 116.
 * - Label flips to "binder.rs — only" on "only" (f75).
 * - ECG draws LINEARLY 53 -> 91, complete 32f before the CRT collapse (local 123).
 * - Debate pill keys on "What" (108 -> 118, 10f fade).
 * - NO resolve fade-out of our own — the CRT overlay in Video.tsx owns blackout.
 */
export const ClosingScene: FC = () => {
  const frame = useCurrentFrame();
  const beatDuration = BEATS[6].durationInFrames; // 153
  const cStart = cue('closing', 0); // 2
  const cMattered = cue('closing', 5); // 28
  const cRust = cue('closing', 6); // 53
  const cOnly = cue('closing', 10); // 75
  const cBinder = cue('closing', 11); // 82
  const cWhat = cue('closing', 12); // 108

  const cameraScale = 1.02 + 0.05 * lin(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const stackIn = enterAt(frame, cStart, 14);
  const calloutIn = enterAt(frame, cMattered, 10);
  const ecgIn = lin(frame, cRust, 38); // 53 -> 91, linear stroke draw
  const pillIn = enterAt(frame, cWhat, 10); // 108 -> 118
  const isOnly = frame >= cOnly; // flip on "only" (f75)
  const flipPop = isOnly ? 1 - lin(frame, cOnly, 6) : 0;
  const flipIn = enterAt(frame, cOnly, 10); // footer lands with the flip (75 -> 85)
  const moduleIn = enterAt(frame, cRust, 12);
  const bindPulse = 1 + 0.06 * Math.sin((frame - cBinder) / 6) * enterAt(frame, cBinder, 8);
  const corePulse = 1 + 0.055 * Math.sin(frame / 7);
  const coreGlow = 0.5 + 0.5 * Math.sin(frame / 7);
  const ghostPulse = 0.72 + 0.28 * Math.sin(frame / 9);
  const pillPulse = 0.65 + 0.35 * Math.sin(frame / 6);
  const ecgPulse = 0.65 + 0.35 * Math.sin(frame / 6);

  const dimApps = [
    <ChatCircle key="chat" size={26} weight="bold" color="#6F6F77" />,
    <Camera key="cam" size={26} weight="bold" color="#6F6F77" />,
    <MapPin key="map" size={26} weight="bold" color="#6F6F77" />,
    <MusicNote key="music" size={26} weight="bold" color="#6F6F77" />,
  ];
  const dimHw = [
    {icon: <Memory size={24} weight="bold" color="#6F6F77" />, label: 'RAM'},
    {icon: <Cpu size={24} weight="bold" color="#6F6F77" />, label: 'SOC'},
    {icon: <HardDrive size={24} weight="bold" color="#6F6F77" />, label: 'DISK'},
  ];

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
            top: 520,
            width: STAGE_W,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* dim APPS band */}
          <div
            style={{
              width: STAGE_W,
              height: 74,
              borderRadius: 18,
              border: '2px solid #2A2A2F',
              backgroundColor: '#17171A',
              boxSizing: 'border-box',
              padding: '0 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              opacity: 0.85 * stackIn,
              flexShrink: 0,
            }}
          >
            <span style={DIM_LABEL}>APPS</span>
            <div style={{display: 'flex', gap: 10}}>
              {dimApps.map((node, i) => (
                <span
                  key={i}
                  style={{
                    width: 88,
                    height: 46,
                    borderRadius: 11,
                    backgroundColor: '#1D1D21',
                    border: '1.5px solid #2C2C31',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {node}
                </span>
              ))}
            </div>
          </div>

          {/* KERNEL band 288: ghost binder.c slot · pulsing Rust core · active driver */}
          <div
            style={{
              width: STAGE_W,
              height: 288,
              marginTop: 14,
              borderRadius: 18,
              border: `2.5px solid ${EMBER}`,
              backgroundColor: 'rgba(24,24,27,0.95)',
              boxSizing: 'border-box',
              padding: '14px 18px',
              opacity: stackIn,
              boxShadow: `0 0 ${20 + 16 * coreGlow}px rgba(255,138,61,${0.12 + 0.10 * coreGlow})`,
              flexShrink: 0,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 20}}>
              <span style={{...BAND_LABEL, fontSize: 16, color: EMBER}}>KERNEL</span>
              <span style={{...BAND_LABEL, fontSize: 14, color: MUTED}}>LINUX 7.4 · FINAL STATE</span>
            </div>

            <div
              style={{
                position: 'relative',
                height: 220,
                marginTop: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              {/* ghost dashed binder.c slot with big faded C mark (88px) */}
              <div
                style={{
                  width: 238,
                  height: 220,
                  borderRadius: 16,
                  border: `3px dashed rgba(234,134,142,${0.35 + 0.35 * ghostPulse})`,
                  backgroundColor: 'rgba(234,134,142,0.05)',
                  boxSizing: 'border-box',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  flexShrink: 0,
                }}
              >
                <div style={{opacity: 0.42}}>
                  <DevIcon name="c" size={88} />
                </div>
                <span style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 24, color: CORAL, opacity: 0.8}}>
                  binder.c ✕
                </span>
                <span style={{fontFamily: monoFontFamily, fontWeight: 600, fontSize: 15, letterSpacing: 3, color: MUTED}}>
                  DELETED
                </span>
              </div>

              {/* pulsing Rust core centre — DevIcon 88px, label flips on "only" (f75) */}
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: 264}}>
                <div
                  style={{
                    width: 136,
                    height: 136,
                    borderRadius: '50%',
                    border: `3.5px solid ${EMBER}`,
                    backgroundColor: '#1E1E1E',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxSizing: 'border-box',
                    transform: `scale(${corePulse})`,
                    boxShadow: `0 0 ${18 + 14 * coreGlow}px rgba(255,138,61,${0.25 + 0.25 * coreGlow})`,
                  }}
                >
                  <DevIcon name="rust" size={88} />
                </div>
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontWeight: 700,
                    fontSize: 26,
                    lineHeight: '34px',
                    color: EMBER,
                    whiteSpace: 'nowrap',
                    transform: `scale(${1 + 0.07 * flipPop})`,
                  }}
                >
                  {isOnly ? 'binder.rs — only' : 'binder.rs'}
                </span>
              </div>

              {/* ACTIVE DRIVER module right */}
              <div
                style={{
                  width: 238,
                  height: 220,
                  borderRadius: 16,
                  border: `2.5px solid ${EMBER}`,
                  backgroundColor: 'rgba(255,138,61,0.09)',
                  boxSizing: 'border-box',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  opacity: moduleIn,
                  transform: `translateY(${(1 - moduleIn) * 10}px) scale(${bindPulse})`,
                  flexShrink: 0,
                }}
              >
                <DevIcon name="rust" size={64} />
                <span style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 24, color: EMBER}}>binder.rs</span>
                <span style={{fontFamily: monoFontFamily, fontWeight: 600, fontSize: 15, letterSpacing: 3, color: MUTED}}>
                  ACTIVE DRIVER
                </span>
              </div>
            </div>
          </div>

          {/* dim HARDWARE band (full-width strata end at pre-zoom y974) */}
          <div
            style={{
              width: STAGE_W,
              height: 64,
              marginTop: 14,
              borderRadius: 18,
              border: '2px solid #2A2A2F',
              backgroundColor: '#17171A',
              boxSizing: 'border-box',
              padding: '0 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              opacity: 0.85 * stackIn,
              flexShrink: 0,
            }}
          >
            <span style={DIM_LABEL}>HARDWARE</span>
            <div style={{display: 'flex', gap: 28, alignItems: 'center'}}>
              {dimHw.map((h) => (
                <span key={h.label} style={{display: 'flex', alignItems: 'center', gap: 8}}>
                  {h.icon}
                  <span style={{fontFamily: monoFontFamily, fontWeight: 600, fontSize: 16, letterSpacing: 2, color: '#6F6F77'}}>
                    {h.label}
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* callout — "mattered" (f28 -> 38), narrow */}
          <div
            style={{
              marginTop: 36,
              height: 40,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              opacity: calloutIn,
              transform: `translateY(${(1 - calloutIn) * 8}px)`,
            }}
          >
            <span style={{width: 12, height: 12, borderRadius: '50%', backgroundColor: EMBER, opacity: ecgPulse}} />
            <span style={{fontFamily: headingFontFamily, fontWeight: 700, fontSize: 31, letterSpacing: 1.5, color: PAPER}}>
              THOSE LINES MATTERED
            </span>
          </div>

          {/* ECG stroke — linear 53 -> 91, 560px wide */}
          <svg viewBox="0 0 560 70" width={560} height={70} style={{marginTop: 26, overflow: 'visible', flexShrink: 0}}>
            <polyline
              points="0,38 140,38 168,38 188,8 208,62 228,16 248,38 372,38 396,32 420,48 444,38 546,38"
              fill="none"
              stroke="#2E2E33"
              strokeWidth={4.5}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <polyline
              points="0,38 140,38 168,38 188,8 208,62 228,16 248,38 372,38 396,32 420,48 444,38 546,38"
              fill="none"
              stroke={EMBER}
              strokeWidth={4.5}
              strokeLinejoin="round"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - ecgIn}
              opacity={ecgIn > 0 ? 1 : 0}
              style={{filter: 'drop-shadow(0 0 6px rgba(255,138,61,0.55))'}}
            />
            <circle cx={550} cy={38} r={6.5} fill={EMBER} opacity={ecgIn >= 1 ? 0.55 + 0.45 * ecgPulse : 0} />
          </svg>

          {/* debate pill — keyed on "What" (108 -> 118), holds to CRT-off (no resolve fade) */}
          <div
            style={{
              marginTop: 34,
              height: 72,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                height: 72,
                padding: '0 40px',
                borderRadius: 999,
                border: `3px solid ${EMBER}`,
                backgroundColor: 'rgba(255,138,61,0.13)',
                boxSizing: 'border-box',
                display: 'flex',
                alignItems: 'center',
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 31,
                letterSpacing: 2.5,
                color: EMBER,
                opacity: pillIn,
                transform: `translateY(${(1 - pillIn) * 10}px)`,
                boxShadow: `0 0 ${14 + 12 * pillPulse}px rgba(255,138,61,0.24)`,
                whiteSpace: 'nowrap',
              }}
            >
              WHAT DO YOU THINK?
            </div>
          </div>

          {/* footer lands with the "only" flip (75 -> 85), narrow */}
          <div
            style={{
              marginTop: 26,
              height: 28,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontFamily: monoFontFamily,
              fontWeight: 700,
              fontSize: 20,
              letterSpacing: 2.5,
              opacity: flipIn,
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{color: MUTED}}>C BINDER DELETED</span>
            <span style={{color: MUTED}}>·</span>
            <span style={{color: EMBER}}>RUST BINDER ONLY</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
