import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {enterAt} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
import {cue} from '../cues';
import {CAMERA_WRAP, COPPER, CORAL, EMBER, MUTED, PAPER, STAGE_LEFT, STAGE_W, lin} from './anim';

const PINS_X = [60, 140, 220, 300, 380, 460];
const NARROW_W = 540; // every element here <=570 wide keeps post-zoom right edge <=850

/**
 * REHOOK — statement beat over the aged binder.c chip, full-frame, no card,
 * fills pre-zoom y500..~1273 with enlarged type and rhythm (all narrow:
 * counter, 540px chip, 540px rail + labels <=570 wide).
 * Beat is 85f. TTS cues (words_raw, beat-local): So 2 · after 9 ·
 * "17 years" 15-40 (merged token 2) · why 46 (TTS token 3) · replace 50 ·
 * it 61 · now 64.
 * NOTE: cue() indexes TTS tokens directly — after the "17 years" merge,
 * "why" is TTS token 3 (not narration token 4).
 * - Giant counter rolls 0 -> 17 LINEARLY 15 -> 40 across "17 years".
 * - 18-tick rail starts on "why" (46): tick i fills LINEARLY over 5f from
 *   46 + i*1.25 (last tick 67.25 -> 72.25); both labels + note enter 72 -> 80.
 *   ALL 18 ticks + both labels are complete at f80 (5f before beat end).
 * - binder.c chip carries the 72px C mark, aged by scratches + copper pins.
 */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();
  const beatDuration = BEATS[3].durationInFrames; // 85
  const c17 = cue('rehook', 2); // 15 (merged "17 years", ends 40)
  const cWhy = cue('rehook', 3); // 46
  const railStart = cWhy;
  const tickStep = 1.25;
  const tickDur = 5;
  const labelIn = enterAt(frame, railStart + 26, 8); // 72 -> 80

  const cameraScale = 1.02 + 0.05 * lin(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const chipIn = enterAt(frame, 2, 12);
  const years = Math.round(17 * lin(frame, c17, 40 - c17)); // linear 15 -> 40
  const in17 = enterAt(frame, c17, 10);
  const whyIn = enterAt(frame, cWhy, 10);
  const qPulse = 1 + 0.12 * Math.sin(Math.max(0, frame - cWhy) / 6) * whyIn;
  const bobY = Math.sin(frame / 16) * 6;
  const endPulse = 0.7 + 0.3 * Math.sin(frame / 5);
  const igeoGlow = 0.5 + 0.5 * Math.sin(frame / 7);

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
            top: 500,
            width: STAGE_W,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* giant linear 17 counter across "17 years" (15 -> 40) */}
          <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 20, height: 230}}>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontWeight: 800,
                fontSize: 250,
                lineHeight: '230px',
                letterSpacing: -6,
                color: EMBER,
                fontVariantNumeric: 'tabular-nums',
                textShadow: `0 0 ${26 + 14 * igeoGlow}px rgba(255,138,61,0.32)`,
              }}
            >
              {years}
            </span>
            <span
              style={{
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 46,
                letterSpacing: 6,
                color: PAPER,
                opacity: in17,
                transform: `translateY(${(1 - in17) * 10}px)`,
              }}
            >
              YEARS
            </span>
          </div>

          {/* question line keyed on "why" (TTS token 3 = f46) */}
          <div
            style={{
              marginTop: 12,
              height: 56,
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              fontFamily: headingFontFamily,
              fontWeight: 700,
              fontSize: 44,
              letterSpacing: 1,
              color: PAPER,
              opacity: whyIn,
              transform: `translateY(${(1 - whyIn) * 10}px)`,
              whiteSpace: 'nowrap',
            }}
          >
            WHY REPLACE IT NOW
            <span
              style={{
                color: EMBER,
                display: 'inline-block',
                transform: `scale(${qPulse})`,
                transformOrigin: 'center 70%',
              }}
            >
              ?
            </span>
          </div>

          {/* aged binder.c chip — 540x244, 72px C mark */}
          <div
            style={{
              position: 'relative',
              width: NARROW_W,
              height: 244,
              marginTop: 44,
              opacity: chipIn,
              transform: `translateY(${bobY}px) rotate(-1.5deg)`,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: 18,
                border: '2.5px solid #574638',
                background: 'linear-gradient(155deg, #2B2B30 0%, #1E1E1E 55%, #19191C 100%)',
                boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.07), 0 18px 40px rgba(0,0,0,0.45)',
                boxSizing: 'border-box',
                overflow: 'visible',
              }}
            >
              {/* copper pins */}
              {PINS_X.map((x) => (
                <span
                  key={`t${x}`}
                  style={{position: 'absolute', left: x, top: -14, width: 20, height: 18, backgroundColor: '#3A3A40', borderRadius: 4}}
                />
              ))}
              {PINS_X.map((x) => (
                <span
                  key={`b${x}`}
                  style={{position: 'absolute', left: x, bottom: -14, width: 20, height: 18, backgroundColor: '#3A3A40', borderRadius: 4}}
                />
              ))}
              <span style={{position: 'absolute', left: -14, top: 112, width: 18, height: 20, backgroundColor: '#3A3A40', borderRadius: 4}} />
              <span style={{position: 'absolute', right: -14, top: 112, width: 18, height: 20, backgroundColor: '#3A3A40', borderRadius: 4}} />

              {/* content */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 20,
                }}
              >
                <DevIcon name="c" size={72} />
                <span style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 42, color: COPPER}}>binder.c</span>
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontWeight: 700,
                    fontSize: 24,
                    letterSpacing: 2,
                    color: '#121212',
                    backgroundColor: COPPER,
                    borderRadius: 9,
                    padding: '6px 14px',
                  }}
                >
                  2009
                </span>
              </div>

              {/* aged scratches (idle shimmer via opacity) */}
              <svg viewBox="0 0 540 244" width={540} height={244} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
                <polyline points="20,26 58,52 82,42" fill="none" stroke={COPPER} strokeWidth={3.5} opacity={0.55 + 0.25 * igeoGlow} />
                <polyline points="470,190 498,214 522,204" fill="none" stroke={COPPER} strokeWidth={3.5} opacity={0.8} />
                <polyline points="256,226 280,198 304,210" fill="none" stroke={COPPER} strokeWidth={3.5} opacity={0.7} />
                <polyline points="516,34 494,58" fill="none" stroke={COPPER} strokeWidth={3.5} opacity={0.8} />
              </svg>
            </div>
          </div>

          {/* 18-tick rail — 540px wide (<=570), starts on "why" (46), linear fills,
              all 18 ticks done by f72.25, labels + note 72 -> 80 */}
          <div style={{display: 'flex', gap: 8, width: NARROW_W, marginTop: 50}}>
            {Array.from({length: 18}, (_, i) => {
              const fill = lin(frame, railStart + i * tickStep, tickDur);
              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: 20,
                    borderRadius: 99,
                    backgroundColor: '#2B2B30',
                    overflow: 'hidden',
                    boxShadow: i === 17 && fill >= 1 ? `0 0 ${10 + 10 * endPulse}px rgba(255,138,61,0.55)` : 'none',
                  }}
                >
                  <div
                    style={{
                      width: `${fill * 100}%`,
                      height: '100%',
                      borderRadius: 99,
                      backgroundColor: i === 17 ? EMBER : CORAL,
                    }}
                  />
                </div>
              );
            })}
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              width: NARROW_W,
              marginTop: 22,
              opacity: labelIn, // 72 -> 80
            }}
          >
            <span style={{fontFamily: monoFontFamily, fontWeight: 600, fontSize: 30, letterSpacing: 2, color: MUTED}}>2009</span>
            <span
              style={{
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 34,
                letterSpacing: 2,
                color: EMBER,
                transform: `scale(${1 + 0.06 * endPulse * labelIn})`,
              }}
            >
              2026
            </span>
          </div>
          <div
            style={{
              marginTop: 26,
              height: 28,
              display: 'flex',
              alignItems: 'center',
              fontFamily: monoFontFamily,
              fontWeight: 600,
              fontSize: 20,
              letterSpacing: 3,
              color: MUTED,
              opacity: labelIn, // completes with labels at f80
              whiteSpace: 'nowrap',
            }}
          >
            17 YEARS IN MAINLINE
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
