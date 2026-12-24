import type {FC} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Cpu, HardDrive, Memory} from '@phosphor-icons/react';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {easeProgress, enterAt, riseStyle} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
import {cue} from '../cues';

const EMBER = '#FF8A3D';
const CORAL = '#EA868E';
const MUTED = '#A3A3A3';

const CLAMP = {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
} as const;

/**
 * CLOSING — resolved OS stack, full-frame (no card/chip): dimmed apps and
 * hardware bands frame the KERNEL band, where a big pulsing Rust core
 * (big Rust icon) is the only binder left; the dashed binder.c ghost slot
 * (big faded C icon) sits empty beside it. ECG + debate pill below.
 * Holds position, then resolves into the CRT-off bookend. 30 fps.
 */
export const ClosingScene: FC = () => {
  const frame = useCurrentFrame();
  const cStart = cue('closing', 0);
  const cMattered = cue('closing', 5);
  const cBinder = cue('closing', 11);

  const beatDur = BEATS[6].durationInFrames;
  const camScale = interpolate(frame, [0, beatDur], [1.02, 1.07], CLAMP);
  const blur = interpolate(frame, [0, 10], [9, 0], CLAMP);

  const stackIn = enterAt(frame, cStart, 14);
  const bobY = Math.sin(frame / 16) * 4;
  const calloutIn = enterAt(frame, cMattered, 10);
  const leaderIn = enterAt(frame, cMattered, 14);
  const ecgIn = easeProgress(frame, cBinder, 34);
  const pillIn = enterAt(frame, cBinder, 12);
  const pulse = 0.65 + 0.35 * Math.sin(frame / 9);
  const isOnly = frame >= cBinder;

  const resolveStart = Math.max(0, beatDur - 15);
  const resolve = interpolate(frame, [resolveStart, beatDur], [1, 0.35], CLAMP);

  return (
    <AbsoluteFill style={{backgroundColor: 'transparent'}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${camScale})`,
          transformOrigin: 'center center',
          filter: blur > 0.05 ? `blur(${blur}px)` : undefined,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 102,
            right: 102,
            top: 595,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div style={{opacity: resolve * stackIn, display: 'flex', flexDirection: 'column', alignItems: 'center', width: 876}}>
            {/* dimmed apps band */}
            <div
              style={{
                width: 876,
                height: 64,
                border: '2px solid #2E2E34',
                borderRadius: 14,
                backgroundColor: '#161619',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 26px',
                boxSizing: 'border-box',
              }}
            >
              <span style={{fontFamily: monoFontFamily, fontSize: 16, letterSpacing: 3, color: MUTED}}>APPS</span>
              <span style={{display: 'flex', gap: 14}}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i} style={{width: 34, height: 34, borderRadius: 9, backgroundColor: '#26262A', border: '2px solid #33333A'}} />
                ))}
              </span>
              <span style={{fontFamily: monoFontFamily, fontSize: 16, letterSpacing: 2, color: MUTED}}>USER SPACE</span>
            </div>

            {/* kernel band: ghost C slot + live Rust core */}
            <div
              style={{
                width: 876,
                height: 264,
                marginTop: 18,
                border: `2.5px solid ${EMBER}`,
                borderRadius: 16,
                backgroundColor: '#211A13',
                position: 'relative',
                padding: '16px 26px',
                boxSizing: 'border-box',
                transform: `translateY(${bobY}px)`,
              }}
            >
              <div style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 18, letterSpacing: 3, color: EMBER}}>
                LINUX KERNEL 7.4
              </div>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 18}}>
                {/* ghost binder.c slot */}
                <div
                  style={{
                    width: 220,
                    height: 150,
                    border: `2.5px dashed ${CORAL}`,
                    borderRadius: 14,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    opacity: 0.8,
                  }}
                >
                  <span style={{opacity: 0.45, display: 'flex'}}>
                    <DevIcon name="c" size={72} />
                  </span>
                  <span style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 20, color: CORAL}}>binder.c ✕</span>
                  <span style={{fontFamily: monoFontFamily, fontSize: 15, letterSpacing: 2, color: MUTED}}>DELETED</span>
                </div>

                {/* live rust core */}
                <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
                  <span
                    style={{
                      width: 132,
                      height: 132,
                      borderRadius: '50%',
                      border: `3px solid ${EMBER}`,
                      opacity: pulse,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <DevIcon name="rust" size={88} />
                  </span>
                  <span style={{fontFamily: headingFontFamily, fontWeight: 700, fontSize: 28, color: EMBER}}>
                    {isOnly ? 'binder.rs — only' : 'binder.rs'}
                  </span>
                </div>

                <div
                  style={{
                    width: 220,
                    height: 150,
                    border: `2px solid ${EMBER}`,
                    borderRadius: 14,
                    backgroundColor: 'rgba(255,138,61,0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                  }}
                >
                  <DevIcon name="rust" size={68} />
                  <span style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 20, color: EMBER}}>binder.rs</span>
                  <span style={{fontFamily: monoFontFamily, fontSize: 15, letterSpacing: 2, color: MUTED}}>ACTIVE DRIVER</span>
                </div>
              </div>
            </div>

            {/* dimmed hardware band */}
            <div
              style={{
                width: 876,
                height: 62,
                marginTop: 18,
                border: '2px solid #2E2E34',
                borderRadius: 14,
                backgroundColor: '#161619',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 26px',
                boxSizing: 'border-box',
              }}
            >
              <span style={{fontFamily: monoFontFamily, fontSize: 16, letterSpacing: 3, color: MUTED}}>HARDWARE</span>
              <span style={{display: 'flex', gap: 26}}>
                <Cpu size={30} weight="bold" color={MUTED} />
                <Memory size={30} weight="bold" color={MUTED} />
                <HardDrive size={30} weight="bold" color={MUTED} />
              </span>
            </div>

            <div
              style={{
                marginTop: 36,
                width: 640,
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                opacity: calloutIn,
              }}
            >
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontWeight: 700,
                  fontSize: 24,
                  letterSpacing: 4,
                  color: '#EDEDED',
                  whiteSpace: 'nowrap',
                }}
              >
                THOSE LINES MATTERED
              </span>
              <span
                style={{
                  display: 'block',
                  width: 150,
                  height: 2,
                  flexShrink: 0,
                  backgroundColor: EMBER,
                  transform: `scaleX(${leaderIn})`,
                  transformOrigin: 'left center',
                }}
              />
              <span style={{display: 'block', width: 10, height: 10, borderRadius: '50%', backgroundColor: EMBER, flexShrink: 0}} />
            </div>

            <svg width={640} height={44} viewBox="0 0 640 44" style={{marginTop: 26, overflow: 'visible'}}>
              <polyline
                points="0,22 180,22 210,6 240,38 270,22 470,22 500,10 530,34 560,22 640,22"
                fill="none"
                stroke={EMBER}
                strokeWidth={3}
                strokeLinejoin="round"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - ecgIn}
              />
            </svg>

            <div
              style={{
                ...riseStyle(pillIn, 18),
                marginTop: 30,
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 26,
                letterSpacing: 3,
                color: EMBER,
                backgroundColor: 'rgba(255,138,61,0.08)',
                border: '1.5px solid rgba(255,138,61,0.4)',
                borderRadius: 999,
                padding: '12px 28px',
                whiteSpace: 'nowrap',
              }}
            >
              WHAT DO YOU THINK?
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
