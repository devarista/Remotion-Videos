import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {enterAt} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
import {cue} from '../cues';
import {CAMERA_WRAP, CORAL, EMBER, MUTED, PAPER, STAGE_LEFT, STAGE_W, lin} from './anim';

const N_CELLS = 8;
const GRID_X = 92;
const STEP_X = 80;
const CELL_W = 68;
const CELL_H = 76;
const ROW1_Y = 44;
const ROW2_Y = 180;
const OVERFLOW_X = GRID_X + N_CELLS * STEP_X; // 732..800, out of bounds past cell 7
const CHECK_DUR = 10; // frames per linear guard-check tick
const RIBBON_W = 560; // narrow-zone element (<=570 -> post-zoom right edge <=850)
const TRACK_X0 = 18;
const TRACK_X1 = 542;

// Sparks stay inside the 810-wide stage (max rel x 808 -> post-zoom <= x978).
const SPARKS: Array<[number, number, number, number]> = [
  [800, 56, 807, 49],
  [800, 74, 808, 77],
  [800, 92, 807, 104],
  [750, 44, 746, 24],
  [766, 44, 771, 20],
  [782, 46, 796, 29],
  [800, 66, 808, 61],
];

/**
 * ANSWER — memory mechanism, full-frame, no card, fills pre-zoom y560..~1280:
 * enlarged 810x268 memory grid (560..828) · BLOCKS pill (862..928) · 560-wide
 * 6.18 -> 7.4 ribbon (968..1222) · footer note (1250..1280).
 * - C row out-of-bounds overflow cell + sparks on "crashes" (f53).
 * - 8 Rust guard checks stagger LINEARLY across "block … bug" (cBlock 120 ->
 *   cBugEnd 164; check i draws linearly from 120 + i*34/7 over 10f).
 * - BLOCKS pill on "bug" (f154 -> 162).
 * - Ribbon dots travel LINEARLY on "ran" (227) -> "year" (256), hold a clean
 *   stillable settled state 256-264 ("year" token), then the C dot fades
 *   264 -> 276 while "C GONE" lands 266 -> 274. No fade-out of our own.
 * TTS cues (words_raw, beat-local): Because 2 · crashes 53 · Binder 82 ·
 * Rust 110 · block 120 · bug 154-164 · in 6.18 193-218 · ran 227 · C 244 ·
 * year 256-264.
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();
  const beatDuration = BEATS[4].durationInFrames; // 280
  const cStart = cue('answer', 0); // 2
  const cCrashes = cue('answer', 7); // 53
  const cRust = cue('answer', 12); // 110
  const cBlock = cue('answer', 14); // 120
  const cBug = cue('answer', 20); // 154
  const cBugEnd = 164; // end of "bug" token
  const c618 = cue('answer', 24); // 193
  const cRan = cue('answer', 26); // 227
  const cYear = cue('answer', 31); // 256 (token ends 264)

  const cameraScale = 1.02 + 0.05 * lin(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const gridIn = enterAt(frame, cStart, 14);
  const rustMarkIn = enterAt(frame, cRust, 10);
  const crashP = enterAt(frame, cCrashes, 10);
  const pulseRust = 0.75 + 0.25 * Math.sin(frame / 7);

  // 8 guard checks stagger LINEARLY across "block most of that class of bug":
  // first starts on cBlock (120), last starts on cBug (154) and finishes on
  // cBugEnd (164). Each check draws linearly over CHECK_DUR.
  const checkStep = (cBugEnd - CHECK_DUR - cBlock) / (N_CELLS - 1); // 34/7
  const checks = Array.from({length: N_CELLS}, (_, i) =>
    lin(frame, cBlock + i * checkStep, CHECK_DUR),
  );

  const pillIn = enterAt(frame, cBug, 8); // 154 -> 162
  const pillPulse = 0.65 + 0.35 * Math.sin(frame / 7);
  const dividerCrawl = -((frame * 0.6) % 18);

  const ribbonIn = enterAt(frame, c618, 12); // 193 -> 205
  const runP = lin(frame, cRan, cYear - cRan); // 227 -> 256, linear
  const cFade = 1 - lin(frame, cYear + 8, 12); // C dot fades 264 -> 276
  const goneIn = enterAt(frame, cYear + 10, 8); // "C GONE" 266 -> 274
  const dotX = TRACK_X0 + (TRACK_X1 - TRACK_X0) * runP;
  const arrived = runP >= 1 ? 1 : 0;
  const endPulse = 1 + 0.14 * Math.sin((frame - cYear) / 4) * arrived;
  const startPulse = 1 + 0.1 * Math.sin(frame / 6) * (1 - arrived);
  const ribbonCrawl = -((frame * 1.8) % 28);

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
            top: 560,
            width: STAGE_W,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* enlarged full-width memory grid (810x268, ends pre-zoom y828) */}
          <svg
            viewBox="0 0 810 268"
            width={STAGE_W}
            height={268}
            style={{overflow: 'visible', opacity: gridIn, flexShrink: 0}}
          >
            <text x={0} y={22} fill={MUTED} fontFamily={monoFontFamily} fontSize={17} letterSpacing={3.5}>
              MEMORY · ADDRESS SPACE
            </text>

            {/* C row — 8 in-bounds cells + out-of-bounds overflow cell */}
            <g>
              {Array.from({length: N_CELLS}, (_, i) => (
                <rect
                  key={`c${i}`}
                  x={GRID_X + i * STEP_X}
                  y={ROW1_Y}
                  width={CELL_W}
                  height={CELL_H}
                  rx={10}
                  fill="rgba(234,134,142,0.30)"
                  stroke={CORAL}
                  strokeWidth={3}
                />
              ))}
              {/* overflow cell — dashed until the crash, then solid + ✕ */}
              <rect
                x={OVERFLOW_X}
                y={ROW1_Y}
                width={CELL_W}
                height={CELL_H}
                rx={10}
                fill={`rgba(234,134,142,${0.08 + 0.34 * crashP})`}
                stroke={CORAL}
                strokeWidth={3}
                strokeDasharray={crashP < 0.5 ? '8 6' : undefined}
                opacity={0.75 + 0.25 * crashP}
              />
              <text
                x={OVERFLOW_X + CELL_W / 2}
                y={ROW1_Y + 49}
                textAnchor="middle"
                fill={CORAL}
                fontFamily={monoFontFamily}
                fontWeight={700}
                fontSize={30}
                opacity={0.35 + 0.65 * crashP}
              >
                ✕
              </text>
              <text
                x={OVERFLOW_X + CELL_W}
                y={142}
                textAnchor="end"
                fill={CORAL}
                fontFamily={monoFontFamily}
                fontWeight={700}
                fontSize={13.5}
                letterSpacing={1.5}
                opacity={crashP}
              >
                OUT OF BOUNDS
              </text>
              {/* sparks radiating off the overflow cell on "crashes" (idle flicker after) */}
              {SPARKS.map(([x1, y1, x2, y2], k) => {
                const flicker = 0.3 + 0.7 * Math.abs(Math.sin(frame / 1.9 + k * 1.37));
                return (
                  <line
                    key={`sp${k}`}
                    x1={x1}
                    y1={y1}
                    x2={x1 + (x2 - x1) * crashP}
                    y2={y1 + (y2 - y1) * crashP}
                    stroke={CORAL}
                    strokeWidth={4.5}
                    strokeLinecap="round"
                    opacity={crashP * flicker}
                  />
                );
              })}
            </g>

            {/* dashed row divider — slow linear crawl (idle life) */}
            <line
              x1={0}
              y1={160}
              x2={810}
              y2={160}
              stroke="#3A3A40"
              strokeWidth={2.5}
              strokeDasharray="10 10"
              strokeDashoffset={dividerCrawl}
            />

            {/* RUST row — 8 cells, each drawn to ✓ by its linear guard check */}
            <g>
              {checks.map((p, i) => {
                const x = GRID_X + i * STEP_X;
                const donePulse = 0.08 * Math.sin(frame / 8 + i * 0.9) * p;
                return (
                  <g key={`r${i}`}>
                    <rect x={x} y={ROW2_Y} width={CELL_W} height={CELL_H} rx={10} fill="#1E1E1E" />
                    <rect
                      x={x}
                      y={ROW2_Y}
                      width={CELL_W}
                      height={CELL_H}
                      rx={10}
                      fill={`rgba(255,138,61,${0.05 + donePulse})`}
                    />
                    <rect
                      x={x}
                      y={ROW2_Y}
                      width={CELL_W}
                      height={CELL_H}
                      rx={10}
                      fill="none"
                      stroke="#3A3A40"
                      strokeWidth={3}
                    />
                    <rect
                      x={x}
                      y={ROW2_Y}
                      width={CELL_W}
                      height={CELL_H}
                      rx={10}
                      fill="none"
                      stroke={EMBER}
                      strokeWidth={3}
                      opacity={p}
                    />
                    <polyline
                      points={`${x + 17},${ROW2_Y + 38} ${x + 30},${ROW2_Y + 52} ${x + 52},${ROW2_Y + 22}`}
                      fill="none"
                      stroke={EMBER}
                      strokeWidth={5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      pathLength={1}
                      strokeDasharray={1}
                      strokeDashoffset={1 - p}
                      opacity={p > 0 ? 1 : 0}
                    />
                  </g>
                );
              })}
            </g>
          </svg>

          {/* C / RUST row marks — 72px product marks; Rust mark lights on "Rust" (f110) */}
          <div style={{position: 'absolute', left: 0, top: 0, width: STAGE_W, height: 268, pointerEvents: 'none'}}>
            <div style={{position: 'absolute', left: 0, top: ROW1_Y + 2}}>
              <DevIcon name="c" size={72} />
            </div>
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: ROW2_Y + 2,
                opacity: 0.38 + 0.62 * rustMarkIn,
                transform: `scale(${1 + 0.05 * rustMarkIn * pulseRust})`,
                transformOrigin: 'center',
              }}
            >
              <DevIcon name="rust" size={72} />
            </div>
          </div>

          {/* BLOCKS pill — keyed on "bug" (f154), complete f162 (narrow) */}
          <div
            style={{
              marginTop: 34,
              height: 66,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                height: 66,
                padding: '0 34px',
                borderRadius: 999,
                border: `3px solid ${EMBER}`,
                backgroundColor: 'rgba(255,138,61,0.14)',
                boxSizing: 'border-box',
                opacity: pillIn,
                transform: `translateY(${(1 - pillIn) * 8}px)`,
                boxShadow: `0 0 ${14 + 12 * pillPulse}px rgba(255,138,61,0.22)`,
              }}
            >
              <svg width={26} height={26} viewBox="0 0 20 20">
                <polyline
                  points="3.5,10.5 8,15 16.5,5.5"
                  fill="none"
                  stroke={EMBER}
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontWeight: 800,
                  fontSize: 32,
                  letterSpacing: 4,
                  color: EMBER,
                }}
              >
                BLOCKS
              </span>
            </div>
          </div>

          {/* narrow 560-wide ribbon below y1000: 6.18 -> 7.4; dots LINEAR 227 -> 256;
              stillable settled state f256..264; C dot fades 264 -> 276 */}
          <div
            style={{
              position: 'relative',
              width: RIBBON_W,
              height: 254,
              marginTop: 40,
              opacity: ribbonIn,
            }}
          >
            {/* left label 6.18 */}
            <div style={{position: 'absolute', left: 4, top: 0}}>
              <div style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 46, lineHeight: '52px', letterSpacing: 1, color: EMBER}}>
                6.18
              </div>
              <div style={{fontFamily: monoFontFamily, fontSize: 16, letterSpacing: 1.5, color: MUTED, marginTop: 6}}>
                Rust binder lands
              </div>
            </div>
            {/* right label 7.4 */}
            <div style={{position: 'absolute', right: 4, top: 0, textAlign: 'right'}}>
              <div style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 46, lineHeight: '52px', letterSpacing: 1, color: PAPER}}>
                7.4
                <span style={{color: CORAL, opacity: goneIn, fontSize: 28, letterSpacing: 1}}> · C GONE</span>
              </div>
              <div style={{fontFamily: monoFontFamily, fontSize: 16, letterSpacing: 1.5, color: MUTED, marginTop: 6}}>
                one year later
              </div>
            </div>

            {/* track — dashed crawl under the linear ember run */}
            <div
              style={{
                position: 'absolute',
                left: TRACK_X0,
                top: 154,
                width: TRACK_X1 - TRACK_X0,
                height: 8,
                borderRadius: 4,
                background: 'repeating-linear-gradient(90deg, #3A3A40 0 18px, #242428 18px 28px)',
                backgroundPositionX: ribbonCrawl,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: TRACK_X0,
                top: 154,
                width: (TRACK_X1 - TRACK_X0) * runP,
                height: 8,
                borderRadius: 4,
                backgroundColor: EMBER,
                opacity: 0.75,
              }}
            />
            {/* start node */}
            <span
              style={{
                position: 'absolute',
                left: TRACK_X0 - 13,
                top: 145,
                width: 26,
                height: 26,
                borderRadius: '50%',
                backgroundColor: EMBER,
                border: '4px solid #121212',
                boxSizing: 'border-box',
                transform: `scale(${startPulse})`,
              }}
            />
            {/* end node — lights on arrival (idle pulse after) */}
            <span
              style={{
                position: 'absolute',
                left: TRACK_X1 - 15,
                top: 143,
                width: 30,
                height: 30,
                borderRadius: '50%',
                border: `3.5px solid ${EMBER}`,
                backgroundColor: 'rgba(255,138,61,0.22)',
                boxSizing: 'border-box',
                opacity: 0.45 + 0.55 * arrived,
                transform: `scale(${endPulse})`,
                boxShadow: arrived ? `0 0 ${14 + 10 * Math.sin((frame - cYear) / 4)}px rgba(255,138,61,0.5)` : 'none',
              }}
            />
            {/* travelling ribbon dots: Rust (ember) over C (coral), same x */}
            <span
              style={{
                position: 'absolute',
                left: dotX - 13,
                top: 131,
                width: 26,
                height: 26,
                borderRadius: '50%',
                backgroundColor: EMBER,
                boxShadow: '0 0 0 4px #121212',
                opacity: ribbonIn,
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: dotX - 13,
                top: 159,
                width: 26,
                height: 26,
                borderRadius: '50%',
                backgroundColor: CORAL,
                boxShadow: '0 0 0 4px #121212',
                opacity: cFade * ribbonIn,
              }}
            />
          </div>

          {/* footer note — narrow, lands with ribbon */}
          <div
            style={{
              marginTop: 28,
              height: 30,
              display: 'flex',
              alignItems: 'center',
              fontFamily: monoFontFamily,
              fontWeight: 600,
              fontSize: 20,
              letterSpacing: 2,
              color: MUTED,
              opacity: ribbonIn,
              whiteSpace: 'nowrap',
            }}
          >
            6.18 LANDED · RAN BESIDE C FOR A YEAR
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
