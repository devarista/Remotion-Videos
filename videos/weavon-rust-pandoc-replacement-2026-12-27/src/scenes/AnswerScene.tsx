import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {easeProgress, enterAt} from '../../../../src/shared/motion';
import {BEATS, COLORS} from '../constants';
import {cue} from '../cues';
import {HeroBinarySlab} from './HeroBinarySlab';

/**
 * ANSWER — embedded-engine-cutaway. The copper TeX slot on the slab edge
 * expands ("INSTALL FIRST"), flashes FAIL, then morphs to the ember
 * EMBEDDED chip + Rust mark. Below, a PDF page stroke-draws on, glyph
 * groups and font chips fly in, and PATH / TIKZ strips land in copper.
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();
  const beatDuration = BEATS[4].durationInFrames;
  const cameraScale = 1.02 + 0.05 * easeProgress(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const c1 = cue('answer', 1);
  const c8 = cue('answer', 8);
  const c19 = cue('answer', 19);
  const c22 = cue('answer', 22);
  const c23 = cue('answer', 23);
  const c26 = cue('answer', 26);
  const c28 = cue('answer', 28);
  const c36 = cue('answer', 36);
  const c37 = cue('answer', 37);
  const c43 = cue('answer', 43);
  const c51 = cue('answer', 51);
  const c59 = cue('answer', 59);
  const c60 = cue('answer', 60);
  const c67 = cue('answer', 67);

  const slabIn = enterAt(frame, cue('answer', 0), 12);
  const slotIn = enterAt(frame, c1, 10);
  const expandP = easeProgress(frame, c8, Math.max(6, cue('answer', 13) - c8));
  const failOn = frame >= c19 && frame < c22;
  const embedded = frame >= c23;
  const pageDraw = easeProgress(frame, c28, Math.max(6, c36 - c28));
  const rustScale = 0.8 + 0.2 * enterAt(frame, c36, 12);
  const glyphIn = enterAt(frame, c37, 12);
  const fontsIn = enterAt(frame, c43, 12);
  const pathIn = enterAt(frame, c51, 12);
  const pathTick = enterAt(frame, c59, 8);
  const tikzIn = enterAt(frame, c60, 12);
  const exoticIn = enterAt(frame, c67, 12);

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${cameraScale})`,
          filter: `blur(${cameraBlur}px)`,
        }}
      >
        {/* Embedded-engine slab (x140 y700 w800). */}
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 700,
            opacity: slabIn,
            transform: `translateY(${(1 - slabIn) * 24}px)`,
          }}
        >
          <HeroBinarySlab
            state="embedded"
            width={800}
            label="weavon"
            tone="ember"
            gateState={embedded ? 'embedded' : 'empty'}
            lineProgress={slabIn}
          />
        </div>

        {/* Copper TeX slot expanding on the slab right edge: INSTALL FIRST. */}
        <div
          style={{
            position: 'absolute',
            left: 700,
            top: 640,
            width: 90 + expandP * 150,
            height: 44,
            borderRadius: 12,
            border: `2px dashed ${COLORS.copper}`,
            opacity: slotIn * (embedded ? 0 : 1),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: 1.5,
              color: COLORS.copper,
              opacity: expandP,
              whiteSpace: 'nowrap',
            }}
          >
            INSTALL FIRST
          </span>
        </div>

        {/* Coral FAIL flash (words 19-22). */}
        {failOn ? (
          <div
            style={{
              position: 'absolute',
              left: 640,
              top: 640,
              fontFamily: headingFontFamily,
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: 2,
              color: COLORS.negative,
              border: `2px solid ${COLORS.negative}`,
              borderRadius: 10,
              padding: '6px 14px',
            }}
          >
            FAIL
          </div>
        ) : null}

        {/* Embedded footer note. */}
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 1084,
            fontFamily: monoFontFamily,
            fontSize: 22,
            fontWeight: 700,
            color: COLORS.accent,
            opacity: enterAt(frame, c26, 10),
          }}
        >
          pdf-engine embedded
        </div>

        {/* PDF page outline — SVG stroke-draw (words 28-36). */}
        <div style={{position: 'absolute', left: 140, top: 1125, width: 520, height: 170}}>
          <svg width={520} height={170} viewBox="0 0 520 170" fill="none">
            <rect
              x={3}
              y={3}
              width={514}
              height={164}
              rx={14}
              stroke={COLORS.accent}
              strokeWidth={3}
              pathLength={100}
              strokeDasharray={100}
              strokeDashoffset={100 * (1 - pageDraw)}
            />
          </svg>
          {/* Rust mark lands as the page completes. */}
          <div
            style={{
              position: 'absolute',
              right: 18,
              top: 14,
              opacity: pageDraw,
              transform: `scale(${rustScale})`,
            }}
          >
            <DevIcon name="rust" size={40} />
          </div>
          {/* Three glyph groups: text lines, Σ, triangle. */}
          <div
            style={{
              position: 'absolute',
              left: 28,
              top: 30,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              opacity: glyphIn,
            }}
          >
            {[180, 140, 160].map((w, i) => (
              <div key={i} style={{width: w, height: 10, borderRadius: 5, backgroundColor: 'rgba(237,237,237,0.55)'}} />
            ))}
          </div>
          <div
            style={{
              position: 'absolute',
              left: 250,
              top: 58,
              fontFamily: headingFontFamily,
              fontSize: 44,
              fontWeight: 700,
              color: COLORS.text,
              opacity: glyphIn,
            }}
          >
            Σ
          </div>
          <svg
            width={52}
            height={44}
            viewBox="0 0 52 44"
            style={{position: 'absolute', left: 330, top: 66, opacity: glyphIn}}
          >
            <polygon points="26,4 48,40 4,40" fill="none" stroke={COLORS.text} strokeWidth={3} />
          </svg>
          {/* Font chips fly into the page and shrink (words 43-50). */}
          {['Aa', 'F', 'G', 'M'].map((g, i) => {
            const p = enterAt(frame, c43 + i * 2, 14);
            return (
              <div
                key={g}
                style={{
                  position: 'absolute',
                  left: 430 - p * 150,
                  top: 104 - p * 60,
                  width: 54,
                  height: 40,
                  borderRadius: 10,
                  backgroundColor: COLORS.surfaceHi,
                  border: '1px solid rgba(255,255,255,0.18)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: monoFontFamily,
                  fontSize: 20,
                  fontWeight: 700,
                  color: COLORS.text,
                  opacity: fontsIn * (1 - p * 0.4),
                  transform: `scale(${1 - 0.65 * p})`,
                }}
              >
                {g}
              </div>
            );
          })}
        </div>
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 1310,
            fontFamily: monoFontFamily,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 2,
            color: COLORS.accent,
            opacity: fontsIn,
          }}
        >
          FONTS EMBEDDED
        </div>

        {/* PATH strip + ember tick (words 51-59). */}
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 1350,
            width: 690,
            height: 46,
            borderRadius: 12,
            border: '1px solid rgba(255,255,255,0.16)',
            backgroundColor: COLORS.surface,
            display: 'flex',
            alignItems: 'center',
            padding: '0 18px',
            gap: 14,
            opacity: pathIn,
          }}
        >
          <span style={{fontFamily: monoFontFamily, fontSize: 20, fontWeight: 700, color: COLORS.text}}>
            PATH=""
          </span>
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 700,
              color: COLORS.accent,
              opacity: pathTick,
            }}
          >
            {'✓'}
          </span>
        </div>

        {/* Copper TIKZ strip (words 60-66). */}
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 1412,
            width: 690,
            height: 46,
            borderRadius: 12,
            border: `1px solid ${COLORS.copper}`,
            display: 'flex',
            alignItems: 'center',
            padding: '0 18px',
            opacity: tikzIn,
          }}
        >
          <span style={{fontFamily: monoFontFamily, fontSize: 20, fontWeight: 700, letterSpacing: 1.5, color: COLORS.copper}}>
            TIKZ → LUALATEX
          </span>
        </div>

        {/* Exotic fonts strip (words 67-74). */}
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 1474,
            width: 690,
            height: 46,
            borderRadius: 12,
            border: `1px solid ${COLORS.copper}`,
            display: 'flex',
            alignItems: 'center',
            padding: '0 18px',
            opacity: exoticIn,
          }}
        >
          <span style={{fontFamily: monoFontFamily, fontSize: 20, fontWeight: 700, letterSpacing: 1.5, color: COLORS.copper}}>
            EXOTIC → FONT PACK
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
