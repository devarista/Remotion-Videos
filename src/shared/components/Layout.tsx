import type {FC, ReactNode} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {
  BRAND,
  COLORS,
  GREEN_BOX,
  MAIN_STAGE,
  RED_TOP,
  SAFE_X,
} from '../theme';
import {headingFontFamily, monoFontFamily} from '../fonts';
import {useVideoSpec} from '../video';
import {CaptionTrack} from './CaptionTrack';

interface LayoutProps {
  beatIndex: number;
  children: ReactNode;
}

/**
 * Shared 1080 × 1920 chrome (platform-safe):
 * - Top UI strip: y 0..220 — only the 6px accent progress bar at y 0.
 * - Brand masthead: @the_techprofessor at left 102 / top 224 (above the caption,
 *   far from the bottom channel/caption/audio-bar zone).
 * - Green Box (caption): y 264..448, x 102..978 (symmetric 102px gutters).
 * - Purple zone (main stage): y 468..1620 — laid out at 876/1.06 × 1152/1.06
 *   and scaled 1.06 so cards + labels fill the vertical canvas.
 * - Bottom safe margin: y 1620..1920 — intentionally empty.
 */
export const Layout: FC<LayoutProps> = ({beatIndex, children}) => {
  const frame = useCurrentFrame(); // sequence-local inside <Sequence>
  const spec = useVideoSpec();
  const beat = spec.beats[beatIndex];
  const globalFrame = beat.startFrame + frame;

  const progress = interpolate(
    globalFrame,
    [0, Math.max(1, spec.totalFrames - 1)],
    [0, 1],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  const stageScale = MAIN_STAGE.scale;

  return (
    <AbsoluteFill style={{fontFamily: headingFontFamily}}>
      {/* Top strip: 6px accent progress bar at y 0, nothing else */}
      <div
        style={{
          position: 'absolute',
          top: RED_TOP.top,
          left: 0,
          right: 0,
          height: RED_TOP.progressBarHeight,
          backgroundColor: COLORS.grid,
        }}
      >
        <div
          style={{
            height: RED_TOP.progressBarHeight,
            width: `${progress * 100}%`,
            backgroundColor: COLORS.accent,
          }}
        />
      </div>

      {/* Brand masthead — top of the safe content area */}
      <div
        style={{
          position: 'absolute',
          left: BRAND.left,
          top: BRAND.top,
          fontFamily: monoFontFamily,
          fontSize: 28,
          fontWeight: 600,
          letterSpacing: 0.5,
          lineHeight: '34px',
          color: COLORS.secondary,
          opacity: 0.75,
        }}
      >
        @the_techprofessor
      </div>

      {/* Green Box: kinetic headline */}
      <div
        style={{
          position: 'absolute',
          top: GREEN_BOX.top,
          left: GREEN_BOX.left,
          width: GREEN_BOX.width,
          height: GREEN_BOX.height,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        <CaptionTrack beatIndex={beatIndex} />
      </div>

      {/* Purple zone: expanded main stage, uniformly scaled so cards fill the canvas */}
      <div
        style={{
          position: 'absolute',
          top: MAIN_STAGE.top,
          left: MAIN_STAGE.left,
          width: MAIN_STAGE.width,
          height: MAIN_STAGE.height,
        }}
      >
        <div
          style={{
            position: 'relative',
            width: MAIN_STAGE.width / stageScale,
            height: MAIN_STAGE.height / stageScale,
            transform: `scale(${stageScale})`,
            transformOrigin: 'top left',
          }}
        >
          {children}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const SAFE_WIDTH = SAFE_X.width;
