import type {FC, ReactNode} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Camera, ChatCircle, Cpu, HardDrive, MapPin, Memory, MusicNote} from '@phosphor-icons/react';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {enterAt} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
import {cue} from '../cues';
import {BAND, BAND_LABEL, CAMERA_WRAP, COPPER, EMBER, MUTED, PAPER, STAGE_LEFT, STAGE_W, lin} from './anim';

const DOWN_X = 230; // apps -> kernel connector inside the 810-wide stage
const UP_X = 580; // kernel -> apps connector
const RAIL_W = 560; // narrow-zone element: <=570 keeps post-zoom right edge <=850

/**
 * DELAY 2 — Binder as the OS stack, full-frame, no card, fills pre-zoom
 * y424..~1254: title 64 · apps band 144 · 64px connector viewport · kernel
 * band 200 · hardware band 60 end at y976; narrow callout + 560-wide rail +
 * note continue below y1000.
 * Vertical connectors: packets travel INSIDE a 64px-tall SVG viewport (shafts
 * only — dotted casing lines, NO arrowheads). Talk callout keys on "talk"
 * (TTS token 12 = f95). The 2009 -> 2026 rail draws LINEARLY across the merged
 * "since 2009" token (f160-190, complete at f190); the 2026 dot + label land
 * f176-184 and hold 20f to the beat end (f204).
 * TTS cues (words_raw, beat-local): Binder 2 · Android 44 · Apps 78 · talk 95 ·
 * other 107 · C 134 · "since 2009" 160-190.
 */
export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();
  const beatDuration = BEATS[2].durationInFrames; // 204
  const cBinder = cue('delay2', 0); // 2
  const cAndroid = cue('delay2', 6); // 44
  const cApps = cue('delay2', 8); // 78
  const cTalk = cue('delay2', 12); // 95 (TTS token 12 = "talk")
  const c2009 = cue('delay2', 22); // 160 (merged "since 2009", ends 190)

  const cameraScale = 1.02 + 0.05 * lin(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const titleIn = enterAt(frame, cAndroid, 12);
  const kernelIn = enterAt(frame, cBinder, 14);
  const appsIn = enterAt(frame, cBinder + 4, 14);
  const talkIn = enterAt(frame, cTalk, 10);

  // 1s linear rail draw across the merged "since 2009" token (160 -> 190).
  const railP = lin(frame, c2009, 30);
  const railIn = enterAt(frame, c2009, 8);
  const endIn = enterAt(frame, c2009 + 26, 8); // 186 -> 194, rail head arrives f190; 10f hold to f204
  const endPulse = 0.65 + 0.35 * Math.sin(frame / 6);
  const noteIn = enterAt(frame, c2009, 12);

  // Packets inside the 64px connector viewport (cy stays 9..55, r=8 -> 1..63).
  const downLoop = frame < cApps ? 0 : Math.min(1, ((frame - cApps) % 46) / 17);
  const downY = 9 + 46 * downLoop;
  const downOp = enterAt(frame, cApps, 6);
  const upLoop = frame < cTalk ? 0 : Math.min(1, ((frame - cTalk) % 46) / 20);
  const upY = 55 - 46 * upLoop;
  const upOp = enterAt(frame, cTalk, 6);

  const corePulse = 1 + 0.045 * Math.sin(frame / 7);
  const orbitRot = (frame * 0.9) % 360;

  const glyphs: Array<{key: string; node: ReactNode}> = [
    {key: 'android', node: <DevIcon name="android" size={72} />},
    {key: 'chat', node: <ChatCircle size={42} weight="bold" color={MUTED} />},
    {key: 'cam', node: <Camera size={42} weight="bold" color={MUTED} />},
    {key: 'map', node: <MapPin size={42} weight="bold" color={MUTED} />},
    {key: 'music', node: <MusicNote size={42} weight="bold" color={MUTED} />},
  ];
  const hardware = [
    {icon: <Memory size={28} weight="bold" color={MUTED} />, label: 'RAM'},
    {icon: <HardDrive size={28} weight="bold" color={MUTED} />, label: 'DISK'},
    {icon: <Cpu size={28} weight="bold" color={MUTED} />, label: 'SOC'},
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
            top: 424,
            width: STAGE_W,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* title — Android mark 64px keyed on "Android" (f44) */}
          <div
            style={{
              height: 64,
              width: STAGE_W,
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              opacity: titleIn,
              transform: `translateY(${(1 - titleIn) * 8}px)`,
              flexShrink: 0,
            }}
          >
            <DevIcon name="android" size={64} />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 46,
                letterSpacing: 1,
                color: PAPER,
              }}
            >
              EVERY ANDROID APP
            </span>
          </div>

          {/* ANDROID APPS band */}
          <div style={{...BAND, height: 144, marginTop: 10, padding: '10px 20px', opacity: appsIn, flexShrink: 0}}>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
              <span style={{...BAND_LABEL, fontSize: 15}}>ANDROID APPS</span>
              <span style={{...BAND_LABEL, fontSize: 14, color: COPPER, letterSpacing: 2}}>USER SPACE</span>
            </div>
            <div style={{display: 'flex', gap: 14, marginTop: 6, height: 92}}>
              {glyphs.map((g, i) => {
                const tin = enterAt(frame, cBinder + i * 4, 12);
                const appPulse =
                  i === 1 || i === 3
                    ? 1 + (0.03 + 0.03 * talkIn) * Math.sin(frame / 5 + i) * talkIn
                    : 1;
                return (
                  <div
                    key={g.key}
                    style={{
                      width: i === 0 ? 128 : 104,
                      height: 92,
                      borderRadius: 13,
                      backgroundColor: i === 0 ? '#26262A' : '#222226',
                      border: `1.5px solid ${i === 1 || i === 3 ? EMBER : '#34343A'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxSizing: 'border-box',
                      opacity: tin,
                      transform: `translateY(${(1 - tin) * 10}px) scale(${appPulse})`,
                    }}
                  >
                    {g.node}
                  </div>
                );
              })}
            </div>
          </div>

          {/* vertical connectors — 64px-tall SVG viewport, shafts only, no arrowheads */}
          <svg
            width={STAGE_W}
            height={64}
            viewBox="0 0 810 64"
            style={{overflow: 'hidden', flexShrink: 0, display: 'block'}}
          >
            {[
              {x: DOWN_X, color: EMBER},
              {x: UP_X, color: COPPER},
            ].map((s) => (
              <g key={s.x}>
                <line
                  x1={s.x}
                  y1={2}
                  x2={s.x}
                  y2={62}
                  stroke="#3F3F46"
                  strokeWidth={20}
                  strokeDasharray="3 12"
                  strokeLinecap="round"
                  opacity={appsIn}
                />
                <line
                  x1={s.x}
                  y1={2}
                  x2={s.x}
                  y2={62}
                  stroke={s.color}
                  strokeWidth={4}
                  strokeLinecap="round"
                  opacity={0.45 * appsIn}
                />
              </g>
            ))}
            {/* down packet (apps -> kernel), linear inside the 64px viewport */}
            <circle cx={DOWN_X} cy={downY} r={8} fill={EMBER} stroke="#121212" strokeWidth={2} opacity={downOp} />
            {/* up packet (kernel -> apps), linear inside the 64px viewport */}
            <circle cx={UP_X} cy={upY} r={8} fill={COPPER} stroke="#121212" strokeWidth={2} opacity={upOp} />
          </svg>

          {/* KERNEL band with binder driver core */}
          <div
            style={{
              ...BAND,
              height: 200,
              padding: '10px 20px',
              position: 'relative',
              opacity: kernelIn,
              flexShrink: 0,
            }}
          >
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 18}}>
              <span style={{...BAND_LABEL, fontSize: 16, color: EMBER}}>KERNEL</span>
              <span style={{...BAND_LABEL, fontSize: 14, color: MUTED}}>BINDER · IPC CORE</span>
            </div>
            <div style={{position: 'relative', height: 144, marginTop: 6}}>
              {/* left call label */}
              <div
                style={{
                  position: 'absolute',
                  left: 6,
                  top: 44,
                  fontFamily: monoFontFamily,
                  fontWeight: 700,
                  fontSize: 18,
                  letterSpacing: 2,
                  color: EMBER,
                  opacity: 0.5 + 0.5 * downOp,
                }}
              >
                APP CALL →
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: 6,
                  top: 70,
                  fontFamily: monoFontFamily,
                  fontSize: 15,
                  letterSpacing: 1.5,
                  color: MUTED,
                }}
              >
                one process asks
              </div>
              {/* right reply label */}
              <div
                style={{
                  position: 'absolute',
                  right: 6,
                  top: 44,
                  fontFamily: monoFontFamily,
                  fontWeight: 700,
                  fontSize: 18,
                  letterSpacing: 2,
                  color: COPPER,
                  opacity: 0.45 + 0.55 * talkIn,
                }}
              >
                ← REPLY
              </div>
              <div
                style={{
                  position: 'absolute',
                  right: 6,
                  top: 70,
                  fontFamily: monoFontFamily,
                  fontSize: 15,
                  letterSpacing: 1.5,
                  color: MUTED,
                  opacity: 0.55 + 0.45 * talkIn,
                }}
              >
                binder carries it
              </div>
              {/* binder driver core — android mark 72px inside a pulsing orbit */}
              <div
                style={{
                  position: 'absolute',
                  left: 317,
                  top: 6,
                  width: 132,
                  height: 132,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width={132} height={132} viewBox="0 0 132 132" style={{position: 'absolute', inset: 0}}>
                  <circle
                    cx={66}
                    cy={66}
                    r={60}
                    fill="none"
                    stroke={EMBER}
                    strokeWidth={3}
                    strokeDasharray="7 10"
                    strokeLinecap="round"
                    opacity={0.7 * kernelIn}
                    transform={`rotate(${orbitRot} 66 66)`}
                  />
                </svg>
                <div
                  style={{
                    width: 106,
                    height: 106,
                    borderRadius: 28,
                    backgroundColor: '#1E1E1E',
                    border: `3px solid ${EMBER}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxSizing: 'border-box',
                    transform: `scale(${corePulse})`,
                    boxShadow: `0 0 ${18 + 8 * Math.sin(frame / 7)}px rgba(255,138,61,0.28)`,
                  }}
                >
                  <DevIcon name="android" size={72} />
                </div>
              </div>
            </div>
          </div>

          {/* HARDWARE band (full-width strata end at pre-zoom y976) */}
          <div
            style={{
              ...BAND,
              height: 60,
              marginTop: 10,
              padding: '0 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              opacity: appsIn,
              flexShrink: 0,
            }}
          >
            <span style={{...BAND_LABEL, fontSize: 15}}>HARDWARE</span>
            <div style={{display: 'flex', gap: 30, alignItems: 'center'}}>
              {hardware.map((h) => (
                <span key={h.label} style={{display: 'flex', alignItems: 'center', gap: 10}}>
                  {h.icon}
                  <span style={{fontFamily: monoFontFamily, fontSize: 17, letterSpacing: 2, color: MUTED}}>{h.label}</span>
                </span>
              ))}
            </div>
          </div>

          {/* narrow zone below y1000 (<=570 wide, centred in stage) */}
          {/* talk callout — "talk" (f95) */}
          <div
            style={{
              marginTop: 44,
              height: 34,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              opacity: talkIn,
              transform: `translateY(${(1 - talkIn) * 8}px)`,
            }}
          >
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: EMBER,
                opacity: 0.65 + 0.35 * Math.sin(frame / 6),
              }}
            />
            <span style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 23, letterSpacing: 2.5, color: EMBER}}>
              APPS TALK THROUGH IT
            </span>
          </div>

          {/* 2009 -> 2026 rail — 560 wide; linear draw 160 -> 190; end lands 176 -> 184 */}
          <div style={{width: RAIL_W, height: 108, marginTop: 34, position: 'relative', opacity: railIn}}>
            <div
              style={{
                position: 'absolute',
                left: 16,
                top: 26,
                width: 528,
                height: 8,
                borderRadius: 4,
                backgroundColor: '#2B2B30',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 16,
                top: 26,
                width: 528 * railP,
                height: 8,
                borderRadius: 4,
                backgroundColor: EMBER,
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: 4,
                top: 18,
                width: 24,
                height: 24,
                borderRadius: '50%',
                backgroundColor: '#121212',
                border: `3.5px solid ${COPPER}`,
                boxSizing: 'border-box',
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: 530,
                top: 16,
                width: 28,
                height: 28,
                borderRadius: '50%',
                backgroundColor: EMBER,
                opacity: endIn,
                transform: `scale(${1 + 0.12 * endPulse * endIn})`,
                boxShadow: `0 0 ${12 + 10 * endPulse}px rgba(255,138,61,0.6)`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 54,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
              }}
            >
              <span style={{fontFamily: monoFontFamily, fontWeight: 600, fontSize: 32, letterSpacing: 2, color: MUTED}}>
                2009
              </span>
              <span style={{fontFamily: monoFontFamily, fontWeight: 600, fontSize: 16, letterSpacing: 3, color: MUTED}}>
                C BINDER
              </span>
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontWeight: 700,
                  fontSize: 34,
                  letterSpacing: 2,
                  color: EMBER,
                  opacity: endIn,
                }}
              >
                2026
              </span>
            </div>
          </div>

          {/* note under rail — narrow */}
          <div
            style={{
              marginTop: 30,
              height: 28,
              fontFamily: monoFontFamily,
              fontWeight: 600,
              fontSize: 20,
              letterSpacing: 2.5,
              color: MUTED,
              opacity: noteIn,
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            SINCE 2009 · ANDROID&apos;S IPC CORE
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
