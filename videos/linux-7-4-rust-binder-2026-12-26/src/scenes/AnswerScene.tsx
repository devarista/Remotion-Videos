import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {easeProgress, enterAt, riseStyle} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
import {cue} from '../cues';

const EMBER = '#FF8A3D';
const CORAL = '#EA868E';
const MUTED = '#A3A3A3';

const CELL_W = 64;
const CELL_H = 36;
const STEP_X = 72;
const GRID_X = 96;

const MemRow: FC<{
  y: number;
  label: string;
  color: string;
  mode: 'crash' | 'guard';
  progress: number;
}> = ({y, label, color, mode, progress}) => (
  <g>
    <text x={0} y={y + 24} fill={color} fontFamily={monoFontFamily} fontSize={21} fontWeight={700} letterSpacing={2}>
      {label}
    </text>
    {Array.from({length: 8}, (_, i) => {
      const x = GRID_X + i * STEP_X;
      const isEdge = i === 7;
      const showBad = mode === 'crash' && isEdge && progress > 0.02;
      const guarded = mode === 'guard';
      const cellP = mode === 'guard' ? Math.min(1, Math.max(0, progress * 8 - i)) : 1;
      return (
        <g key={i}>
          <rect
            x={x}
            y={y}
            width={CELL_W}
            height={CELL_H}
            rx={6}
            fill={guarded ? 'rgba(255,138,61,0.12)' : showBad ? 'rgba(234,134,142,0.18)' : '#232329'}
            stroke={guarded ? EMBER : showBad ? CORAL : '#3A3A40'}
            strokeWidth={2.5}
          />
          {guarded ? (
            <text x={x + CELL_W / 2} y={y + 26} textAnchor="middle" fill={EMBER} fontFamily={headingFontFamily} fontSize={22} fontWeight={700} opacity={cellP}>
              ✓
            </text>
          ) : null}
          {showBad ? (
            <g opacity={progress}>
              <rect x={x + CELL_W} y={y} width={CELL_W} height={CELL_H} rx={6} fill="rgba(234,134,142,0.30)" stroke={CORAL} strokeWidth={2.5} strokeDasharray="6 5" />
              <text x={x + CELL_W * 1.5} y={y + 26} textAnchor="middle" fill={CORAL} fontFamily={headingFontFamily} fontSize={22} fontWeight={700}>
                ✕
              </text>
              <line x1={x + CELL_W + 14} y1={y - 10} x2={x + CELL_W + 4} y2={y - 20} stroke={CORAL} strokeWidth={3.5} strokeLinecap="round" />
              <line x1={x + CELL_W + 32} y1={y - 12} x2={x + CELL_W + 34} y2={y - 24} stroke={CORAL} strokeWidth={3.5} strokeLinecap="round" />
              <line x1={x + CELL_W + 50} y1={y - 10} x2={x + CELL_W + 60} y2={y - 20} stroke={CORAL} strokeWidth={3.5} strokeLinecap="round" />
            </g>
          ) : null}
        </g>
      );
    })}
  </g>
);

/**
 * ANSWER — the memory mechanism at full width (no card): a C address row
 * writes out of bounds (dashed overflow cell + crash sparks on
 * "crashes"); the Rust row re-checks every cell (ember guards stagger in
 * on "bug"). Below, the 6.18 -> 7.4 version ribbon: both module dots run
 * side by side, the coral C dot expires at 7.4. 30 fps.
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();
  const beatDuration = BEATS[4].durationInFrames;
  const cStart = cue('answer', 0);
  const cCrashes = cue('answer', 7);
  const cBug = cue('answer', 16);
  const c618 = cue('answer', 20);
  const cRan = cue('answer', 22);
  const cYear = cue('answer', 27);

  const cameraScale = 1.02 + 0.05 * easeProgress(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const gridIn = enterAt(frame, cStart, 14);
  const crashP = enterAt(frame, cCrashes, 12);
  const guardP = enterAt(frame, cBug, 16);
  const tagIn = enterAt(frame, cBug, 12);
  const ribbonIn = enterAt(frame, c618, 12);
  const runP = easeProgress(frame, cRan, Math.max(10, cYear - cRan));
  const ribbonX0 = 60;
  const ribbonX1 = 816;
  const dotX = ribbonX0 + runP * (ribbonX1 - ribbonX0);
  const cFade = 1 - enterAt(frame, cYear + 6, 14);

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
          <svg viewBox="0 0 876 252" width={876} height={252} style={{overflow: 'visible', opacity: gridIn, flexShrink: 0}}>
            <MemRow y={36} label="C" color={CORAL} mode="crash" progress={crashP} />
            <line x1={0} y1={118} x2={876} y2={118} stroke="#3A3A40" strokeWidth={2} strokeDasharray="8 8" />
            <MemRow y={152} label="RUST" color={EMBER} mode="guard" progress={guardP} />
            <text x={GRID_X} y={20} fill={MUTED} fontFamily={monoFontFamily} fontSize={17} letterSpacing={3}>
              ADDRESS SPACE
            </text>
          </svg>

          <div
            style={{
              ...riseStyle(tagIn, 18),
              marginTop: 26,
              fontFamily: monoFontFamily,
              fontWeight: 700,
              fontSize: 24,
              letterSpacing: 3,
              color: EMBER,
              border: `1.5px solid ${EMBER}`,
              borderRadius: 999,
              padding: '11px 26px',
              whiteSpace: 'nowrap',
            }}
          >
            RUST BLOCKS THAT CLASS
          </div>

          <div style={{position: 'relative', width: 876, height: 120, marginTop: 48, opacity: ribbonIn}}>
            <div style={{position: 'absolute', left: 60, right: 60, top: 54, height: 6, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.12)'}}>
              <div
                style={{
                  height: '100%',
                  width: '100%',
                  borderRadius: 99,
                  backgroundColor: EMBER,
                  transform: `scaleX(${runP})`,
                  transformOrigin: 'left center',
                }}
              />
            </div>
            <span
              style={{
                position: 'absolute',
                left: ribbonX0 - 9,
                top: 48,
                width: 18,
                height: 18,
                borderRadius: '50%',
                backgroundColor: EMBER,
                opacity: enterAt(frame, c618, 10),
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: dotX - 10,
                top: 38,
                width: 20,
                height: 20,
                borderRadius: '50%',
                backgroundColor: EMBER,
                border: '3px solid #121212',
                boxSizing: 'border-box',
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: dotX - 10,
                top: 64,
                width: 20,
                height: 20,
                borderRadius: '50%',
                backgroundColor: CORAL,
                border: '3px solid #121212',
                boxSizing: 'border-box',
                opacity: cFade,
              }}
            />
            <span style={{position: 'absolute', left: 60, top: 86, transform: 'translateX(-50%)', fontFamily: monoFontFamily, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: EMBER}}>
              6.18
            </span>
            <span style={{position: 'absolute', right: 36, top: 86, fontFamily: monoFontFamily, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: MUTED}}>
              7.4 · C GONE
            </span>
            <span
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                fontFamily: monoFontFamily,
                fontSize: 21,
                letterSpacing: 3,
                color: MUTED,
                opacity: enterAt(frame, cRan, 12),
              }}
            >
              RAN BESIDE C — FOR A YEAR
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
