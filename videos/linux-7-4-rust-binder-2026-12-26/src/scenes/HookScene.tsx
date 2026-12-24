import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Camera, ChatCircle, Cpu, HardDrive, MapPin, Memory, MusicNote} from '@phosphor-icons/react';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {countUp, easeProgress, enterAt, fmtInt, riseStyle} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
import {cue} from '../cues';

const EMBER = '#FF8A3D';
const CORAL = '#EA868E';
const MUTED = '#A3A3A3';
const BAND = {
  border: '2px solid #3A3A40',
  borderRadius: 16,
  backgroundColor: '#1A1A1E',
  boxSizing: 'border-box' as const,
};
const BAND_LABEL = {
  fontFamily: monoFontFamily,
  fontWeight: 700,
  fontSize: 17,
  letterSpacing: 3,
  color: MUTED,
};

/**
 * HOOK — the OS stack the narration is about, full-frame (no card):
 * Android apps on top, the KERNEL band in the middle with binder.c being
 * erased from its slot and a big binder.rs module plugging in, hardware
 * below. Language icons are hero-sized (64px module blocks). Exact
 * 11,470 counts up below (illustration only). 30 fps.
 */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();
  const beatDuration = BEATS[0].durationInFrames;
  const cLinux = cue('hook', 0) + 4;
  const cDeleted = cue('hook', 2);
  const cC = cue('hook', 7);
  const cRust = cue('hook', 10);
  const cWhy = cue('hook', 11);

  const cameraScale = 1.02 + 0.05 * easeProgress(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const stackIn = enterAt(frame, cLinux, 14);
  const erase = easeProgress(frame, cDeleted + 8, 24);
  const arrowP = easeProgress(frame, cDeleted, 18);
  const rsIn = enterAt(frame, cRust, 16);
  const linesVal = countUp(frame, cDeleted, 18, 11470);
  const numIn = enterAt(frame, cDeleted, 10);
  const numScale = 1.25 - 0.25 * enterAt(frame, cDeleted, 10);

  const appIcons = [
    <DevIcon key="a" name="android" size={46} />,
    <ChatCircle key="b" size={44} weight="bold" color={MUTED} />,
    <Camera key="c" size={44} weight="bold" color={MUTED} />,
    <MapPin key="d" size={44} weight="bold" color={MUTED} />,
    <MusicNote key="e" size={44} weight="bold" color={MUTED} />,
  ];

  return (
    <AbsoluteFill style={{backgroundColor: 'transparent'}}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 1450,
          transform: `scale(${cameraScale})`,
          transformOrigin: 'center 40%',
          filter: `blur(${cameraBlur}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: 590,
            boxSizing: 'border-box',
            opacity: stackIn,
          }}
        >
          {/* apps / user space */}
          <div style={{...BAND, width: 876, height: 118, padding: '14px 22px'}}>
            <div style={BAND_LABEL}>ANDROID APPS · USER SPACE</div>
            <div style={{display: 'flex', gap: 18, marginTop: 10}}>
              {appIcons.map((icon, i) => (
                <div
                  key={i}
                  style={{
                    width: 92,
                    height: 62,
                    borderRadius: 14,
                    backgroundColor: '#26262A',
                    border: '2px solid #3A3A40',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    ...riseStyle(enterAt(frame, cLinux + i * 4, 12), 14),
                  }}
                >
                  {icon}
                </div>
              ))}
            </div>
          </div>

          {/* kernel band */}
          <div
            style={{
              ...BAND,
              width: 876,
              height: 212,
              marginTop: 18,
              border: `2.5px solid ${EMBER}`,
              backgroundColor: '#211A13',
              position: 'relative',
              padding: '14px 22px',
            }}
          >
            <div style={{...BAND_LABEL, color: EMBER}}>KERNEL</div>

            {/* binder.c module being erased */}
            <div
              style={{
                position: 'absolute',
                left: 52,
                top: 48,
                width: 290,
                height: 142,
                border: `2.5px solid ${CORAL}`,
                borderRadius: 14,
                backgroundColor: '#1E1E1E',
                padding: '14px 18px',
                boxSizing: 'border-box',
                opacity: 1 - 0.45 * erase,
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <DevIcon name="c" size={72} />
                <div>
                  <div style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 26, color: CORAL}}>binder.c</div>
                  <div style={{fontFamily: monoFontFamily, fontSize: 15, letterSpacing: 1, color: MUTED, whiteSpace: 'nowrap'}}>C MODULE · GONE</div>
                </div>
              </div>
              <div style={{marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8}}>
                {[180, 120].map((w, i) => (
                  <div
                    key={i}
                    style={{
                      width: w * (1 - erase * (0.5 + i * 0.15)),
                      height: 11,
                      borderRadius: 99,
                      backgroundColor: CORAL,
                      opacity: 1 - 0.5 * erase,
                    }}
                  />
                ))}
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: 12,
                  right: 12,
                  top: '52%',
                  height: 5,
                  borderRadius: 99,
                  backgroundColor: CORAL,
                  transform: `rotate(-3deg) scaleX(${erase})`,
                  transformOrigin: 'left center',
                }}
              />
            </div>

            <svg width={876} height={196} viewBox="0 0 876 196" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
              <line x1={352} y1={108} x2={452} y2={108} stroke={EMBER} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - arrowP} />
              <polygon points="452,108 438,100 438,116" fill={EMBER} opacity={arrowP} />
            </svg>

            {/* binder.rs module plugging in */}
            <div
              style={{
                position: 'absolute',
                right: 52,
                top: 48,
                width: 290,
                height: 142,
                border: `2.5px dashed ${rsIn > 0.05 ? EMBER : '#55555E'}`,
                borderRadius: 14,
                backgroundColor: rsIn > 0.05 ? 'rgba(255,138,61,0.10)' : 'transparent',
                padding: '14px 18px',
                boxSizing: 'border-box',
                ...riseStyle(rsIn, 18),
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 14, opacity: rsIn}}>
                <DevIcon name="rust" size={72} />
                <div>
                  <div style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 26, color: EMBER}}>binder.rs</div>
                  <div style={{fontFamily: monoFontFamily, fontSize: 15, letterSpacing: 1, color: MUTED, whiteSpace: 'nowrap'}}>
                    {rsIn > 0.5 ? 'RUST MODULE IN' : 'RUST MODULE'}
                  </div>
                </div>
              </div>
              <div style={{marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8}}>
                {[170, 115].map((w, i) => (
                  <div
                    key={i}
                    style={{
                      width: w * Math.min(1, Math.max(0, rsIn * 3 - i)),
                      height: 11,
                      borderRadius: 99,
                      backgroundColor: EMBER,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* hardware */}
          <div
            style={{
              ...BAND,
              width: 876,
              height: 92,
              marginTop: 18,
              padding: '12px 22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={BAND_LABEL}>HARDWARE</span>
            {[
              {icon: <Cpu size={38} weight="bold" color={MUTED} />, label: 'CPU'},
              {icon: <Memory size={38} weight="bold" color={MUTED} />, label: 'RAM'},
              {icon: <HardDrive size={38} weight="bold" color={MUTED} />, label: 'DISK'},
            ].map((h, i) => (
              <span key={i} style={{display: 'flex', alignItems: 'center', gap: 10}}>
                {h.icon}
                <span style={{fontFamily: monoFontFamily, fontSize: 19, letterSpacing: 2, color: MUTED}}>{h.label}</span>
              </span>
            ))}
          </div>

          <div
            style={{
              marginTop: 34,
              width: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 30,
              opacity: numIn,
            }}
          >
            <div
              style={{
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 140,
                lineHeight: '140px',
                color: EMBER,
                fontVariantNumeric: 'tabular-nums',
                transform: `scale(${numScale})`,
                transformOrigin: 'left center',
                whiteSpace: 'nowrap',
              }}
            >
              {fmtInt(linesVal)}
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
              <span style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: CORAL, opacity: enterAt(frame, cC, 10)}}>
                LINES OF C DELETED
              </span>
              <span style={{...riseStyle(enterAt(frame, cWhy, 12), 16), fontFamily: headingFontFamily, fontWeight: 700, fontSize: 34, color: '#EDEDED'}}>
                Why?
              </span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
