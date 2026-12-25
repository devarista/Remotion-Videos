import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {monoFontFamily} from '../../../../src/shared/fonts';
import {countUp, easeProgress, enterAt} from '../../../../src/shared/motion';
import {BEATS, COLORS} from '../constants';
import {cue} from '../cues';
import {HERO_GEOMETRY, HeroBinarySlab} from './HeroBinarySlab';

/** Slab rendered height for a given width (560x252 base box). */
const H = (w: number): number => (252 * w) / 560;

/**
 * HOOK — binary-scale-compare. The fat coral Pandoc slab mask-reveals on
 * "195 MB"; the slim ember Weavon slab slides out from behind it on the
 * 9.3 MB reveal, counts up under a leader line, then a scanline sweep
 * crosses it while the fat slab dims.
 */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();
  const beatDuration = BEATS[0].durationInFrames;
  const cameraScale = 1.02 + 0.05 * easeProgress(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const c195 = cue('hook', 2);
  const fatIn = enterAt(frame, c195, 18);
  const fatCount = Math.round(2 + 193 * fatIn);

  const slimAt = 77; // local frame (~"9.3 MB" word lands here)
  const slimIn = easeProgress(frame, slimAt, 14);
  const slimCount = countUp(frame, 94, 16, 9.3);
  const leaderIn = enterAt(frame, 94, 12);
  const scanP = easeProgress(frame, 143, 21);
  const fatDim = 1 - 0.55 * enterAt(frame, 143, 10);

  const fat = HERO_GEOMETRY.fat;
  const slim = HERO_GEOMETRY.slim;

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
        {/* Fat Pandoc slab — mask reveal from the left on "195 MB". */}
        <div
          style={{
            position: 'absolute',
            left: fat.x,
            top: fat.y,
            opacity: fatDim * (fatIn > 0 ? 1 : 0),
            clipPath: `inset(0 ${(1 - fatIn) * 100}% 0 0)`,
          }}
        >
          <HeroBinarySlab
            state="fat"
            width={fat.w}
            label="pandoc"
            sizeChip={`${fatCount} MB`}
            tone="coral"
            lineProgress={fatIn}
          />
        </div>

        {/* Slim Weavon slab — slides out from behind the fat slab. */}
        <div
          style={{
            position: 'absolute',
            left: slim.x,
            top: slim.y + Math.sin(frame / 16) * 6,
            opacity: slimIn,
            transform: `translateX(${-(1 - slimIn) * 220}px)`,
            overflow: 'hidden',
            borderRadius: 18,
          }}
        >
          <HeroBinarySlab
            state="slim"
            width={slim.w}
            label="weavon"
            sizeChip="9.3 MB"
            tone="ember"
            compact
            lineProgress={slimIn}
          />
          {/* Scanline sweep across the slim slab (f143-164). */}
          {frame >= 143 && frame <= 164 ? (
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                width: 54,
                left: -54 + scanP * (slim.w + 54),
                background:
                  'linear-gradient(90deg, transparent, rgba(255,138,61,0.35), transparent)',
              }}
            />
          ) : null}
        </div>

        {/* Leader line + ember count-up above the slim slab. */}
        <div
          style={{
            position: 'absolute',
            left: slim.x + 150,
            top: slim.y - 96,
            width: 3,
            height: 84,
            backgroundColor: COLORS.accent,
            opacity: leaderIn,
            transform: `scaleY(${leaderIn})`,
            transformOrigin: 'bottom center',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: slim.x + 108,
            top: slim.y - 156,
            fontFamily: monoFontFamily,
            fontSize: 44,
            fontWeight: 700,
            color: COLORS.accent,
            opacity: leaderIn,
            whiteSpace: 'nowrap',
          }}
        >
          {slimCount.toFixed(1)} MB
        </div>
        <div style={{position: 'absolute', left: fat.x, top: fat.y + H(fat.w) + 26}}>
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 2,
              color: COLORS.muted,
              opacity: fatIn,
            }}
          >
            THE OLD WAY
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
