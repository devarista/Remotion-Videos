import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Camera, ChatCircle, Cpu, HardDrive, MapPin, Memory, MusicNote} from '@phosphor-icons/react';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {easeProgress, enterAt, riseStyle} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
import {cue} from '../cues';

const EMBER = '#FF8A3D';
const COPPER = '#C9855B';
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
 * DELAY 2 — Binder's actual job as an OS-stack diagram (full-frame, no
 * card): Android apps on top call DOWN through the kernel band, where
 * the binder driver core (big Android mark in an ember ring) routes the
 * call; replies travel back UP. Packets hop the vertical connectors.
 * 2009 timeline rail below. 30 fps.
 */
export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();
  const beatDuration = BEATS[2].durationInFrames;
  const cBinder = cue('delay2', 0);
  const cAndroid = cue('delay2', 6);
  const cApps = cue('delay2', 8);
  const cTalk = cue('delay2', 11);
  const cC = cue('delay2', 17);
  const c2009 = cue('delay2', 23);

  const cameraScale = 1.02 + 0.05 * easeProgress(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const stackIn = enterAt(frame, cBinder, 14);
  const titleIn = enterAt(frame, cAndroid, 12);
  const kernelIn = enterAt(frame, cBinder, 14);
  const talkIn = enterAt(frame, cTalk, 12);
  const railP = easeProgress(frame, c2009, 34);
  const dotIn = enterAt(frame, cC, 10);
  const yearIn = enterAt(frame, c2009, 12);
  const pulse = 0.65 + 0.35 * Math.sin(frame / 9);

  const phase = (frame % 56) / 56;
  const tri = phase < 0.5 ? phase * 2 : 2 - phase * 2;
  const downY = 118 + tri * 44; // apps -> kernel (left connector)
  const upY = 162 - tri * 44; // kernel -> apps (right connector)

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
            paddingTop: 585,
            boxSizing: 'border-box',
            opacity: stackIn,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              marginBottom: 26,
              ...riseStyle(titleIn, 20),
            }}
          >
            <DevIcon name="android" size={48} />
            <span
              style={{
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 27,
                letterSpacing: 5,
                color: '#EDEDED',
                whiteSpace: 'nowrap',
              }}
            >
              EVERY ANDROID APP
            </span>
          </div>

          {/* apps band */}
          <div style={{...BAND, width: 876, height: 118, padding: '14px 22px'}}>
            <div style={BAND_LABEL}>APPS · USER SPACE</div>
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
                    ...riseStyle(enterAt(frame, cApps + i * 4, 12), 14),
                  }}
                >
                  {icon}
                </div>
              ))}
            </div>
          </div>

          {/* vertical connectors with traveling packets */}
          <svg width={876} height={72} viewBox="0 0 876 72" style={{overflow: 'visible', flexShrink: 0}}>
            <line x1={240} y1={4} x2={240} y2={68} stroke={EMBER} strokeWidth={5} strokeLinecap="round" />
            <polygon points="240,72 231,58 249,58" fill={EMBER} />
            <line x1={636} y1={68} x2={636} y2={4} stroke={COPPER} strokeWidth={5} strokeLinecap="round" />
            <polygon points="636,0 627,14 645,14" fill={COPPER} />
            <circle cx={240} cy={downY} r={8} fill={EMBER} opacity={enterAt(frame, cTalk, 12)} />
            <circle cx={636} cy={upY} r={8} fill={COPPER} opacity={enterAt(frame, cTalk, 12)} />
          </svg>

          {/* kernel band */}
          <div
            style={{
              ...BAND,
              width: 876,
              height: 176,
              border: `2.5px solid ${EMBER}`,
              backgroundColor: '#211A13',
              position: 'relative',
              padding: '16px 26px',
              ...riseStyle(kernelIn, 24),
            }}
          >
            <div style={{...BAND_LABEL, color: EMBER}}>KERNEL</div>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28, marginTop: 12}}>
              <span style={{fontFamily: monoFontFamily, fontSize: 20, letterSpacing: 2, color: MUTED}}>APP CALL IN ↓</span>
              <span
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: '50%',
                  border: `3px solid ${EMBER}`,
                  opacity: pulse,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  gap: 2,
                }}
              >
                <DevIcon name="android" size={44} />
              </span>
              <span style={{fontFamily: monoFontFamily, fontSize: 20, letterSpacing: 2, color: MUTED}}>↑ REPLY OUT</span>
            </div>
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 6,
                textAlign: 'center',
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: 3,
                color: EMBER,
              }}
            >
              BINDER DRIVER CORE
            </div>
          </div>

          {/* hardware band */}
          <div
            style={{
              ...BAND,
              width: 876,
              height: 80,
              marginTop: 18,
              padding: '12px 22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={BAND_LABEL}>HARDWARE</span>
            {[
              {icon: <Cpu size={34} weight="bold" color={MUTED} />, label: 'CPU'},
              {icon: <Memory size={34} weight="bold" color={MUTED} />, label: 'RAM'},
              {icon: <HardDrive size={34} weight="bold" color={MUTED} />, label: 'DISK'},
            ].map((h, i) => (
              <span key={i} style={{display: 'flex', alignItems: 'center', gap: 10}}>
                {h.icon}
                <span style={{fontFamily: monoFontFamily, fontSize: 18, letterSpacing: 2, color: MUTED}}>{h.label}</span>
              </span>
            ))}
          </div>

          <div
            style={{
              fontFamily: monoFontFamily,
              fontWeight: 700,
              fontSize: 24,
              letterSpacing: 4,
              color: '#EDEDED',
              marginTop: 30,
              opacity: talkIn,
              whiteSpace: 'nowrap',
            }}
          >
            APPS TALK THROUGH IT
          </div>

          <div style={{width: 700, marginTop: 40}}>
            <div style={{position: 'relative', height: 6, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.12)'}}>
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  height: 6,
                  width: 700,
                  borderRadius: 99,
                  backgroundColor: COPPER,
                  transform: `scaleX(${railP})`,
                  transformOrigin: 'left center',
                }}
              />
              <span style={{position: 'absolute', left: -5, top: -6, width: 16, height: 16, borderRadius: '50%', backgroundColor: CORAL, opacity: dotIn}} />
              <span style={{position: 'absolute', right: -5, top: -6, width: 16, height: 16, borderRadius: '50%', backgroundColor: EMBER, opacity: enterAt(frame, c2009 + 30, 12)}} />
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 16}}>
              <span style={{fontFamily: headingFontFamily, fontWeight: 700, fontSize: 48, lineHeight: '48px', color: COPPER, fontVariantNumeric: 'tabular-nums', opacity: yearIn}}>
                2009
              </span>
              <span style={{fontFamily: monoFontFamily, fontSize: 21, letterSpacing: 3, color: MUTED, opacity: yearIn}}>
                THE C VERSION
              </span>
              <span style={{fontFamily: headingFontFamily, fontWeight: 700, fontSize: 48, lineHeight: '48px', color: EMBER, fontVariantNumeric: 'tabular-nums', opacity: enterAt(frame, c2009 + 30, 12)}}>
                2026
              </span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
