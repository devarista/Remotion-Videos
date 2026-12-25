import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {
  easeProgress,
  enterAt,
  springPop,
} from '../../../../src/shared/motion';
import {BEATS, COLORS} from '../constants';
import {cue} from '../cues';
import {HeroBinarySlab} from './HeroBinarySlab';

/**
 * PAYOFF — benchmark-race (spectacle). The race slab leads, Apple Mac +
 * "1 MB" + "v0.2.0" chips land, then the ember WEAVON lane runs to 31%
 * (15.3×) and to 100% (49.7×) while the coral PANDOC 3.13 lane stalls at
 * 2%. Brackets split SMALL JOB / LONG JOB; the slim 9.26 MB silhouette
 * compresses over a fat ghost at the end.
 * Vertical stack is tightened vs the spec sketch so lanes clear the slab.
 */
export const PayoffScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const beatDuration = BEATS[5].durationInFrames;
  const cameraScale = 1.02 + 0.05 * easeProgress(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const c3 = cue('payoff', 3);
  const c8 = cue('payoff', 8);
  const c14 = cue('payoff', 14);
  const c16 = cue('payoff', 16);
  const c18 = cue('payoff', 18);
  const c21 = cue('payoff', 21);
  const c23 = cue('payoff', 23);
  const c27 = cue('payoff', 27);
  const c41 = cue('payoff', 41);
  const c47 = cue('payoff', 47);

  const slabIn = enterAt(frame, c3, 12);
  const appleIn = enterAt(frame, c8, 10);
  const chipIn = enterAt(frame, c14, 10);
  const verIn = enterAt(frame, c16, 10);

  const lane1 = 0.31 * easeProgress(frame, c18, 24);
  const lane2 = lane1 + 0.69 * easeProgress(frame, c21, 30);
  const emberP = Math.min(1, Math.max(lane1, lane2));
  const speedVal = 15.3 * enterAt(frame, c18, 24) + 34.4 * enterAt(frame, c21, 30);
  const coralP = 0.02 * easeProgress(frame, c23, 12);
  const badgeIn = enterAt(frame, c23, 10);
  const landPop = Math.max(0.6, springPop(frame, fps, c21 + 30));
  const bracketIn = enterAt(frame, c27, 12);
  const slimIn = enterAt(frame, c41, 12);
  const compressP = enterAt(frame, c47, 10);
  const slimW = 300 - 40 * compressP;

  const lane = (label: string, color: string, p: number, top: number, labelIn: number) => (
    <div style={{position: 'absolute', left: 140, top, width: 690}}>
      <div
        style={{
          fontFamily: monoFontFamily,
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: 2.5,
          color,
          opacity: labelIn,
          marginBottom: 10,
        }}
      >
        {label}
      </div>
      <div
        style={{
          height: 26,
          borderRadius: 13,
          backgroundColor: 'rgba(255,255,255,0.08)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: '100%',
            backgroundColor: color,
            transform: `scaleX(${p})`,
            transformOrigin: 'left center',
          }}
        />
      </div>
    </div>
  );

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
        {/* Chips row above the slab: Apple Mac (c8) · 1 MB (c14) · v0.2.0 (c16). */}
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 560,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <span style={{display: 'inline-flex', alignItems: 'center', gap: 10, opacity: appleIn}}>
            <DevIcon name="apple" size={22} />
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: 2,
                color: COLORS.text,
              }}
            >
              APPLE MAC
            </span>
          </span>
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 18,
              fontWeight: 700,
              color: COLORS.accent,
              backgroundColor: '#2A1B12',
              borderRadius: 999,
              padding: '6px 14px',
              opacity: chipIn,
              clipPath: `inset(0 ${(1 - chipIn) * 100}% 0 0)`,
            }}
          >
            1 MB
          </span>
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 18,
              fontWeight: 700,
              color: COLORS.muted,
              opacity: verIn,
              clipPath: `inset(0 ${(1 - verIn) * 100}% 0 0)`,
            }}
          >
            v0.2.0
          </span>
        </div>

        {/* Race slab. */}
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 610,
            opacity: slabIn,
            transform: `translateY(${(1 - slabIn) * 24}px)`,
          }}
        >
          <HeroBinarySlab
            state="race"
            width={800}
            label="weavon 0.2.0"
            sizeChip="1 MB FILES"
            tone="ember"
            lineProgress={slabIn}
          />
        </div>

        {/* Lanes (slab ends y970; lanes start below it). */}
        {lane('WEAVON', COLORS.accent, emberP, 1000, slabIn)}
        {lane('PANDOC 3.13', COLORS.negative, coralP, 1130, enterAt(frame, c3 + 6, 10))}

        {/* Speed counter + 49.7× badge. */}
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 1235,
            display: 'flex',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 64,
              fontWeight: 700,
              color: COLORS.accent,
              opacity: enterAt(frame, c18, 8),
              transform: `scale(${frame >= c21 + 30 ? landPop : 1})`,
              display: 'inline-block',
            }}
          >
            {speedVal.toFixed(1)}×
          </span>
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 22,
              fontWeight: 700,
              color: COLORS.accent,
              border: `2px solid ${COLORS.accent}`,
              borderRadius: 999,
              padding: '8px 16px',
              opacity: badgeIn,
            }}
          >
            49.7× FASTER
          </span>
        </div>

        {/* Brackets: SMALL JOB / LONG JOB. */}
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 1345,
            width: 690,
            display: 'flex',
            justifyContent: 'space-between',
            opacity: bracketIn,
          }}
        >
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 2,
              color: COLORS.muted,
              borderTop: `2px solid ${COLORS.muted}`,
              paddingTop: 8,
            }}
          >
            SMALL JOB
          </span>
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 2,
              color: COLORS.accent,
              borderTop: `2px solid ${COLORS.accent}`,
              paddingTop: 8,
            }}
          >
            LONG JOB
          </span>
        </div>

        {/* Slim 9.26 MB silhouette over a fat coral ghost (words 41-50). */}
        <div style={{position: 'absolute', left: 140, top: 1405, opacity: slimIn}}>
          <div style={{position: 'absolute', left: 22, top: 10, opacity: 0.25}}>
            <HeroBinarySlab
              state="fat"
              width={compressP * 120 + 180}
              label="pandoc"
              sizeChip="195 MB"
              tone="coral"
              lineProgress={0.5}
              showCursor={false}
            />
          </div>
          <HeroBinarySlab
            state="resolve"
            width={slimW}
            label="weavon"
            sizeChip="9.26 MB"
            tone="ember"
            lineProgress={slimIn}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
