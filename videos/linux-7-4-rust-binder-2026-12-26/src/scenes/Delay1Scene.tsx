import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {easeProgress, enterAt, riseStyle} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
import {cue} from '../cues';

const EMBER = '#FF8A3D';
const CORAL = '#EA868E';
const MUTED = '#A3A3A3';
const TRACK_X = 168;
const TRACK_W = 708;

/**
 * DELAY 1 — two kernel channels, full-frame (no card): the coral C packet
 * streaks unchecked down the fast lane; the ember Rust packet stops at
 * three check-gates on the safe lane. NOT A FAIR FIGHT tag on "job". 30 fps.
 */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();
  const beatDuration = BEATS[1].durationInFrames;
  const cStart = cue('delay1', 0);
  const cJob = cue('delay1', 7);
  const cC = cue('delay1', 8);
  const cFast = cue('delay1', 14);
  const cRust = cue('delay1', 15);
  const cSafely = cue('delay1', 21);

  const cameraScale = 1.02 + 0.05 * easeProgress(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const lanesIn = enterAt(frame, cStart, 14);
  const tagIn = enterAt(frame, cJob, 12);
  const fastP = easeProgress(frame, cC, 18);
  const safeP = easeProgress(frame, cRust, 34);
  const fastX = TRACK_X + fastP * (TRACK_W - 48);
  const safeX = TRACK_X + safeP * (TRACK_W - 48);

  const lane = (y: number, label: string, color: string, progress: number, checks: boolean, phrase: string, phraseAt: number) => (
    <div style={{position: 'absolute', left: 0, top: y, width: 876, height: 124}}>
      <span
        style={{
          position: 'absolute',
          left: 0,
          top: 22,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <DevIcon name={label === 'C' ? 'c' : 'rust'} size={76} />
        <span
          style={{
            fontFamily: monoFontFamily,
            fontWeight: 700,
            fontSize: 25,
            letterSpacing: 2,
            color,
          }}
        >
          {label}
        </span>
      </span>
      <div style={{position: 'absolute', left: TRACK_X, top: 52, width: TRACK_W, height: 8, borderRadius: 99, backgroundColor: '#2A2A30'}}>
        <div
          style={{
            height: '100%',
            width: '100%',
            borderRadius: 99,
            backgroundColor: color,
            transform: `scaleX(${progress})`,
            transformOrigin: 'left center',
          }}
        />
      </div>
      {/* packet */}
      <div
        style={{
          position: 'absolute',
          left: (checks ? safeX : fastX) - 2,
          top: 30,
          width: 52,
          height: 38,
          borderRadius: 8,
          border: `3px solid ${color}`,
          backgroundColor: '#121212',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: progress > 0.01 && progress < 0.99 ? 1 : 0,
        }}
      >
        <span style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 15, color}}>msg</span>
      </div>
      {/* speed streaks (fast lane) */}
      {!checks
        ? [0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                position: 'absolute',
                left: fastX - 60 - i * 26,
                top: 38 + i * 12,
                width: 44,
                height: 5,
                borderRadius: 99,
                backgroundColor: color,
                opacity: fastP > 0.05 && fastP < 0.95 ? 0.9 - i * 0.25 : 0,
              }}
            />
          ))
        : null}
      {/* check gates (safe lane) */}
      {checks
        ? [0.3, 0.55, 0.8].map((t, i) => {
            const gx = TRACK_X + TRACK_W * t;
            const passed = safeP >= t;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: gx - 26,
                  top: 14,
                  width: 52,
                  height: 82,
                  borderRadius: 10,
                  border: `3px solid ${passed ? EMBER : '#55555E'}`,
                  backgroundColor: 'rgba(18,18,18,0.7)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span style={{fontFamily: headingFontFamily, fontWeight: 700, fontSize: 34, color: passed ? EMBER : '#55555E'}}>✓</span>
              </div>
            );
          })
        : null}
      <span
        style={{
          position: 'absolute',
          left: TRACK_X,
          bottom: -14,
          fontFamily: monoFontFamily,
          fontWeight: 700,
          fontSize: 24,
          letterSpacing: 4,
          color,
          opacity: enterAt(frame, phraseAt, 12),
        }}
      >
        {phrase}
      </span>
    </div>
  );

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
            paddingTop: 600,
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              ...riseStyle(tagIn, 18),
              fontFamily: monoFontFamily,
              fontWeight: 700,
              fontSize: 26,
              letterSpacing: 5,
              color: '#EDEDED',
              border: '1.5px solid rgba(255,255,255,0.35)',
              borderRadius: 999,
              padding: '12px 28px',
              whiteSpace: 'nowrap',
            }}
          >
            NOT A FAIR FIGHT
          </div>

          <div style={{position: 'relative', width: 876, height: 320, marginTop: 54, opacity: lanesIn}}>
            {lane(0, 'C', CORAL, fastP, false, '— FAST · NO CHECKS', cFast)}
            {lane(170, 'RUST', EMBER, safeP, true, '— SAFE · CHECKED', cSafely)}
          </div>

          <div style={{fontFamily: monoFontFamily, fontSize: 22, letterSpacing: 3, color: MUTED, marginTop: 30, opacity: enterAt(frame, cSafely, 12)}}>
            SAME KERNEL · TWO DIFFERENT JOBS
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
