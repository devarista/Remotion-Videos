import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  countUp,
  easeProgress,
  enterAt,
  springPop,
} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
import {cue} from '../cues';
import {PhysicalPrCard} from './PhysicalPrCard';

const LIME = '#FF8A3D';
const RED = '#EA868E';
const MUTED = '#A3A3A3';
const INK = '#EDEDED';

/** 560x252 base box scaled down to a rendered width. */
const H = (w: number): number => (252 * w) / 560;

interface TwinColumnProps {
  /** Column width — the AI column widens when its slab grows. */
  width: number;
  label: string;
  labelP: number;
  leaderP: number;
  counterText: string;
  counterColor: string;
  counterOpacity: number;
  barP: number;
  barColor: string;
  barOpacity: number;
  owner: 'none' | 'attached';
  diffP: number;
  tiltDeg: number;
  dimmed?: boolean;
}

/**
 * One side of the twin comparison: spaced callout label, vertical leader
 * line with endpoint dot down to the slab, giant counter and race bar.
 */
const TwinColumn: FC<TwinColumnProps> = ({
  width,
  label,
  labelP,
  leaderP,
  counterText,
  counterColor,
  counterOpacity,
  barP,
  barColor,
  barOpacity,
  owner,
  diffP,
  tiltDeg,
  dimmed,
}) => (
  <div
    style={{
      width,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      flexShrink: 0,
    }}
  >
    {/* callout label */}
    <div
      style={{
        opacity: labelP,
        transform: `translateY(${(1 - labelP) * 14}px)`,
        fontFamily: monoFontFamily,
        fontWeight: 700,
        fontSize: 27,
        letterSpacing: 6,
        color: INK,
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </div>
    {/* leader line: 2px vertical stroke drawn top-down, dot lands on slab */}
    <div style={{position: 'relative', width: 2, height: 54, marginTop: 12}}>
      <div
        style={{
          width: 2,
          height: 54,
          backgroundColor: 'rgba(232,234,232,0.85)',
          transform: `scaleY(${leaderP})`,
          transformOrigin: 'top center',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: -5,
          width: 10,
          height: 10,
          borderRadius: '50%',
          backgroundColor: '#EDEDED',
          opacity: leaderP,
          transform: 'translateX(-50%)',
        }}
      />
    </div>
    {/* slab — parent wrapper carries the perspective for the tilt contract */}
    <div
      style={{
        marginTop: 10,
        width,
        height: H(width),
        perspective: 900,
        opacity: dimmed ? 0.82 : 1,
      }}
    >
      <PhysicalPrCard
        diffProgress={diffP}
        owner={owner}
        state="open"
        width={width}
        tiltY={tiltDeg}
      />
    </div>
    {/* giant counter */}
    <div
      style={{
        marginTop: 26,
        opacity: counterOpacity,
        fontFamily: headingFontFamily,
        fontWeight: 700,
        fontSize: 84,
        lineHeight: '84px',
        color: counterColor,
        fontVariantNumeric: 'tabular-nums',
        whiteSpace: 'nowrap',
      }}
    >
      {counterText}
    </div>
    {/* race bar */}
    <div
      style={{
        marginTop: 18,
        width: '100%',
        height: 18,
        borderRadius: 999,
        backgroundColor: '#26262A',
        opacity: barOpacity,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 999,
          backgroundColor: barColor,
          transform: `scaleX(${barP})`,
          transformOrigin: 'left center',
        }}
      />
    </div>
  </div>
);

/**
 * DELAY 2 (v3 reference style) — twin metallic slabs side by side like two
 * cylinders in the example. Manual (84.4%, lime) vs AI (32.7%, red): each
 * gets a callout label + leader line on its cue word, a count-up counter
 * on its number word, and a race bar from its label cue. On "larger" the
 * AI slab physically grows 350 -> 470 and the ~2.6x chip stamps in.
 */
export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const beatDur = BEATS[2].durationInFrames;

  const cTitle = cue('delay2', 0);
  const c844 = cue('delay2', 5);
  const cManual = cue('delay2', 7);
  const cAi = cue('delay2', 12);
  const c327 = cue('delay2', 15);
  const c26 = cue('delay2', 20);
  const cLarger = cue('delay2', 22);

  // camera: slow push-in over the whole beat + rack-focus blur-in
  const camP = easeProgress(frame, 0, beatDur);
  const blurIn = enterAt(frame, 0, 10);

  const titleIn = enterAt(frame, cTitle, 12);
  const manualLabelIn = enterAt(frame, cManual, 12);
  const manualLeaderP = easeProgress(frame, cManual, 14);
  const aiLabelIn = enterAt(frame, cAi, 12);
  const aiLeaderP = easeProgress(frame, cAi, 14);

  const manualVal = countUp(
    frame,
    c844,
    Math.round(0.7 * fps),
    84.4,
  );
  const manualBarP = 0.844 * easeProgress(frame, cManual, 27);
  const aiVal = countUp(frame, c327, Math.round(0.7 * fps), 32.7);
  const aiBarP = 0.327 * easeProgress(frame, cAi, 27);

  const growP = easeProgress(frame, cLarger, 15);
  // Constant total: AI grows +110 while manual shrinks -110, pair stays centered.
  const aiW = Math.round(350 + growP * 110);
  const manualW = Math.round(350 - growP * 110);

  const chipPop = springPop(frame, fps, c26, 14, 240, 0.6);

  return (
    <AbsoluteFill style={{backgroundColor: 'transparent'}}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 1450,
          transform: `scale(${1.02 + 0.05 * camP})`,
          transformOrigin: 'center 42%',
          filter: `blur(${10 * (1 - blurIn)}px)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 380,
            left: 0,
            width: 1080,
            height: 1070,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-start',
            boxSizing: 'border-box',
            padding: '230px 100px 0',
          }}
        >
          {/* title */}
          <div
            style={{
              alignSelf: 'stretch',
              opacity: titleIn,
              transform: `translateY(${(1 - titleIn) * 12}px)`,
              fontFamily: monoFontFamily,
              fontWeight: 700,
              fontSize: 24,
              letterSpacing: 5,
              color: MUTED,
            }}
          >
            MERGED WITHIN 30 DAYS
          </div>

          {/* twin slabs — fixed 900 row so the manual slab never shifts
              while the AI slab grows rightward into free space */}
          <div
            style={{
              marginTop: 34,
              width: 740,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              gap: 40,
            }}
          >
            <TwinColumn
              width={manualW}
              label="MANUAL PRs"
              labelP={manualLabelIn}
              leaderP={manualLeaderP}
              counterText={`${manualVal.toFixed(1)}%`}
              counterColor={LIME}
              counterOpacity={enterAt(frame, c844, 8)}
              barP={manualBarP}
              barColor={LIME}
              barOpacity={enterAt(frame, cManual, 8)}
              owner="attached"
              diffP={easeProgress(frame, c844, 18)}
              tiltDeg={Math.sin(frame / 24) * 1.5}
            />
            <div style={{position: 'relative', flexShrink: 0}}>
              <TwinColumn
                width={aiW}
                label="AI PRs"
                labelP={aiLabelIn}
                leaderP={aiLeaderP}
                counterText={`${aiVal.toFixed(1)}%`}
                counterColor={RED}
                counterOpacity={enterAt(frame, c327, 8)}
                barP={aiBarP}
                barColor={RED}
                barOpacity={enterAt(frame, cAi, 8)}
                owner="none"
                diffP={easeProgress(frame, cAi, 18)}
                tiltDeg={Math.sin(frame / 24 + 1.2) * 1.5}
                dimmed
              />
              {/* ~2.6x chip near the AI slab */}
              <div
                style={{
                  position: 'absolute',
                  top: 44,
                  right: -16,
                  opacity: Math.min(1, chipPop * 2.2),
                  transform: `scale(${Math.max(0.001, chipPop)})`,
                  transformOrigin: 'center center',
                  fontFamily: monoFontFamily,
                  fontWeight: 700,
                  fontSize: 20,
                  letterSpacing: 2,
                  color: RED,
                  backgroundColor: 'rgba(18,24,31,0.85)',
                  border: `2px solid ${RED}`,
                  borderRadius: 999,
                  padding: '8px 16px',
                  whiteSpace: 'nowrap',
                }}
              >
                ~2.6× LARGER
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
