import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {monoFontFamily} from '../../../../src/shared/fonts';
import {easeProgress, enterAt} from '../../../../src/shared/motion';
import {BEATS, COLORS} from '../constants';
import {cue} from '../cues';
import {HeroBinarySlab} from './HeroBinarySlab';

/**
 * DELAY 1 — file-cameo-conveyor. The notes.md slab clip-reveals on word 7,
 * its first lines stroke-draw on word 11, a connector feeds a ghost page
 * (HTML/PDF fill on word 22) and a dashed copper TeX slot with an ember
 * slash lands on the page edge at words 23-27.
 */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();
  const beatDuration = BEATS[1].durationInFrames;
  const cameraScale = 1.02 + 0.05 * easeProgress(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const c7 = cue('delay1', 7);
  const c11 = cue('delay1', 11);
  const c16 = cue('delay1', 16);
  const c22 = cue('delay1', 22);
  const c23 = cue('delay1', 23);
  const c27 = cue('delay1', 27);

  const slabIn = enterAt(frame, c7, 14);
  const lineP = 0.5 * easeProgress(frame, c11, 20);
  const connIn = easeProgress(frame, c16, 14);
  const pageIn = enterAt(frame, c16, 10);
  const fillIn = enterAt(frame, c22, 12);
  const texIn = enterAt(frame, c23, 12);
  const slashP = easeProgress(frame, c23, Math.max(6, c27 - c23));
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
        {/* notes.md cameo slab. */}
        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 740,
            opacity: slabIn,
            transform: `translateY(${(1 - slabIn) * 26}px)`,
            clipPath: `inset(0 ${(1 - slabIn) * 100}% 0 0)`,
          }}
        >
          <HeroBinarySlab
            state="cameo"
            width={520}
            label="notes.md"
            tailChip="PLAIN TEXT"
            tone="ember"
            lineProgress={lineP}
            lines={['# notes', 'text in — conversion starts', 'one file, no fuss', './convert notes.md']}
          />
        </div>

        {/* Connector from slab to ghost page. */}
        <div
          style={{
            position: 'absolute',
            left: 664,
            top: 838,
            width: 72,
            height: 3,
            backgroundColor: COLORS.accent,
            opacity: connIn,
            transform: `scaleX(${connIn})`,
            transformOrigin: 'left center',
          }}
        />

        {/* Ghost output page. */}
        <div
          style={{
            position: 'absolute',
            left: 740 + drift,
            top: 770,
            width: 180,
            height: 120,
            borderRadius: 12,
            border: `2px solid ${COLORS.accent}`,
            backgroundColor: 'rgba(255,138,61,0.07)',
            opacity: pageIn,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 18,
              fontWeight: 700,
              color: COLORS.accent,
              opacity: fillIn,
            }}
          >
            HTML
          </span>
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 18,
              fontWeight: 700,
              color: COLORS.accent,
              opacity: fillIn,
            }}
          >
            PDF
          </span>
          {/* Dashed copper TeX slot ghost on the page edge + ember slash. */}
          <div
            style={{
              position: 'absolute',
              right: -14,
              top: 26,
              width: 44,
              height: 68,
              borderRadius: 8,
              border: `2px dashed ${COLORS.copper}`,
              opacity: texIn,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width={26} height={26} viewBox="0 0 26 26">
              <path
                d="M5 21 L21 5"
                stroke={COLORS.accent}
                strokeWidth={3}
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray={100}
                strokeDashoffset={100 * (1 - slashP)}
              />
            </svg>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: 140,
            top: 1030,
            fontFamily: monoFontFamily,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 2,
            color: COLORS.muted,
            opacity: enterAt(frame, c11, 12),
          }}
        >
          ONE FILE IN → PDF OUT
        </div>
      </div>
    </AbsoluteFill>
  );
};
