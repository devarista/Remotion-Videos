import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {easeProgress, enterAt} from '../../../../src/shared/motion';
import {BEATS, COLORS} from '../constants';
import {cue} from '../cues';
import {HeroBinarySlab} from './HeroBinarySlab';

/**
 * REHOOK — empty-gate-silhouette. The "pandoc → ?" slab sits dimmed, then a
 * dashed copper TeX gate with a giant ember "?" opens beneath it and an
 * ember sweep crosses the empty slot.
 */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();
  const beatDuration = BEATS[3].durationInFrames;
  const cameraScale = 1.02 + 0.05 * easeProgress(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const c0 = cue('rehook', 0);
  const c3 = cue('rehook', 3);
  const c4 = cue('rehook', 4);
  const c7 = cue('rehook', 7);

  const slabOpacity = 0.55 + 0.45 * enterAt(frame, c3, 10);
  const gateIn = enterAt(frame, c3, 12);
  const qIn = enterAt(frame, c3 + 2, 10);
  const sweepP = easeProgress(frame, c4, Math.max(6, c7 - c4));
  const drift = Math.sin(frame / 20) * 2;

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
        <div
          style={{
            position: 'absolute',
            left: 190,
            top: 800,
            opacity: slabOpacity * enterAt(frame, c0, 6),
          }}
        >
          <HeroBinarySlab
            state="gate"
            width={700}
            label="pandoc → ?"
            gateState="empty"
            tone="copper"
            lineProgress={0.6}
          />
        </div>

        {/* Dashed copper TeX gate with the giant "?". */}
        <div
          style={{
            position: 'absolute',
            left: 190 + drift,
            top: 1130,
            width: 700,
            height: 150,
            borderRadius: 18,
            border: `2px dashed ${COLORS.copper}`,
            opacity: gateIn,
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 120,
              fontWeight: 700,
              lineHeight: 1,
              color: COLORS.accent,
              opacity: qIn,
              transform: `scale(${0.7 + 0.3 * qIn})`,
            }}
          >
            ?
          </span>
          {/* Ember sweep across the empty slot. */}
          {frame >= c4 && frame <= c7 + 4 ? (
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                width: 90,
                left: -90 + sweepP * 790,
                background:
                  'linear-gradient(90deg, transparent, rgba(255,138,61,0.30), transparent)',
              }}
            />
          ) : null}
        </div>

        <div
          style={{
            position: 'absolute',
            left: 190,
            top: 1310,
            fontFamily: monoFontFamily,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 2,
            color: COLORS.copper,
            opacity: gateIn,
          }}
        >
          TeX — MISSING
        </div>
      </div>
    </AbsoluteFill>
  );
};
