import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {monoFontFamily} from '../../../../src/shared/fonts';
import {
  countUp,
  easeProgress,
  enterAt,
  springPop,
} from '../../../../src/shared/motion';
import {BEATS, COLORS} from '../constants';
import {cue} from '../cues';
import {HeroBinarySlab} from './HeroBinarySlab';

const GRID_COLS = 10;
const GRID_ROWS = 3;

/**
 * DELAY 2 — compat-grid. The wide compat slab drops in chips ("SAME
 * COMMANDS"), two chevrons flip weavon→pandoc in the nameplate, three
 * checks land, then the 10x3 test grid counts 65,937 → 65,891 matched
 * (29/30 dots ember) with 46 coral failure ticks and a copper verdict.
 */
export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const beatDuration = BEATS[2].durationInFrames;
  const cameraScale = 1.02 + 0.05 * easeProgress(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const c7 = cue('delay2', 7);
  const c16 = cue('delay2', 16);
  const c20 = cue('delay2', 20);
  const c26 = cue('delay2', 26);
  const c29 = cue('delay2', 29);
  const c35 = cue('delay2', 35);
  const c40 = cue('delay2', 40);
  const c52 = cue('delay2', 52);

  const slabIn = enterAt(frame, cue('delay2', 0), 12);
  const chev1 = enterAt(frame, c7, 8);
  const chev2 = enterAt(frame, cue('delay2', 11), 8);
  const nameFlip = enterAt(frame, c16, 10);
  const name2Flip = enterAt(frame, c20, 10);
  const checksIn = enterAt(frame, c26, 10);

  const totalTests = Math.round(countUp(frame, c29, 22, 65937));
  const matchedP = enterAt(frame, c35, 18);
  const matched = Math.round(65937 - 46 * matchedP);
  const emberDots = Math.round(29 * matchedP);
  const ticksIn = enterAt(frame, c40, 12);
  const popScale = Math.max(0.6, springPop(frame, fps, c40));
  const verdictIn = enterAt(frame, c52, 12);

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
        {/* Wide compat slab. */}
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 700,
            opacity: slabIn,
            transform: `translateY(${(1 - slabIn) * 30}px) scaleY(${0.92 + 0.08 * slabIn})`,
            transformOrigin: 'top center',
          }}
        >
          <HeroBinarySlab
            state="compat"
            width={800}
            label="pandoc"
            sizeChip="DROP-IN"
            tailChip="SAME COMMANDS"
            tone="ember"
            lineProgress={slabIn}
          />
        </div>

        {/* Two chevrons beside the slab label area. */}
        <div
          style={{
            position: 'absolute',
            left: 150,
            top: 646,
            display: 'flex',
            gap: 18,
            fontFamily: monoFontFamily,
            fontSize: 34,
            fontWeight: 700,
            color: COLORS.accent,
          }}
        >
          <span style={{opacity: chev1, transform: `rotate(${chev1 * 90}deg)`}}>{'›'}</span>
          <span style={{opacity: chev2, transform: `rotate(${chev2 * 90}deg)`}}>{'›'}</span>
        </div>

        {/* Nameplate flip: weavon → pandoc. */}
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 1082,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            opacity: Math.max(nameFlip, name2Flip),
          }}
        >
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 2,
              color: COLORS.accent,
              textDecoration: name2Flip > 0.5 ? 'line-through' : 'none',
            }}
          >
            weavon
          </span>
          <span style={{fontFamily: monoFontFamily, fontSize: 18, color: COLORS.muted}}>{'→'}</span>
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 2,
              color: COLORS.text,
              opacity: nameFlip,
            }}
          >
            pandoc
          </span>
          <span style={{display: 'flex', gap: 10, marginLeft: 16, opacity: checksIn}}>
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 26,
                  fontWeight: 700,
                  color: COLORS.accent,
                  opacity: ticksIn > 0 ? 1 : checksIn,
                  transform: `translateY(${(1 - checksIn) * 8}px)`,
                }}
              >
                {'✓'}
              </span>
            ))}
          </span>
        </div>

        {/* Test grid 10x3 — dots clip-reveal staggered from word 29. */}
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 1130,
            display: 'grid',
            gridTemplateColumns: `repeat(${GRID_COLS}, 56px)`,
            gap: 16,
          }}
        >
          {Array.from({length: GRID_COLS * GRID_ROWS}, (_, i) => {
            const p = enterAt(frame, c29 + i * 1, 8);
            const isEmber = i < emberDots;
            return (
              <div
                key={i}
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 999,
                  backgroundColor: isEmber ? COLORS.accent : 'rgba(255,255,255,0.14)',
                  opacity: p,
                  transform: `scale(${0.4 + 0.6 * p})`,
                }}
              />
            );
          })}
        </div>

        {/* Counters. */}
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 1408,
            display: 'flex',
            alignItems: 'baseline',
            gap: 22,
          }}
        >
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 34,
              fontWeight: 700,
              color: COLORS.accent,
              opacity: enterAt(frame, c29, 10),
            }}
          >
            {totalTests.toLocaleString('en-US')}
          </span>
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 34,
              fontWeight: 700,
              color: COLORS.text,
              opacity: matchedP,
            }}
          >
            {matched.toLocaleString('en-US')} matched
          </span>
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 44,
              fontWeight: 700,
              color: COLORS.negative,
              opacity: ticksIn,
              transform: `scale(${popScale})`,
              display: 'inline-block',
            }}
          >
            46
          </span>
        </div>

        {/* 46 coral failure ticks. */}
        <div style={{position: 'absolute', left: 140, top: 1462, display: 'flex', gap: 9, opacity: ticksIn}}>
          {Array.from({length: 46}, (_, i) => (
            <div
              key={i}
              style={{
                width: 5,
                height: 18,
                borderRadius: 3,
                backgroundColor: COLORS.negative,
                transform: `rotate(18deg)`,
              }}
            />
          ))}
        </div>

        {/* Copper verdict. */}
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 1502,
            fontFamily: monoFontFamily,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 2,
            color: COLORS.copper,
            opacity: verdictIn,
          }}
        >
          WORDS/ERRORS DIFFER
        </div>
      </div>
    </AbsoluteFill>
  );
};
