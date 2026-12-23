import type {FC, ReactNode} from 'react';
import {useCurrentFrame} from 'remotion';

/**
 * Dark editor panel that fills the main stage (Pipeline v4 layout: the
 * 1080×1920 stage is a full-bleed benchmark-lab editor window, not the
 * legacy spring SceneCard stack). House chrome (masthead, Green Box
 * captions, progress) stays in the shared Layout on the cream canvas;
 * this panel is the beat's stage surface inside it.
 *
 * Inner coordinates: the Layout stage content box is 826×1087 px
 * (876/1.06 × 1152/1.06).
 */
export const PANEL_WIDTH = 826;
export const PANEL_HEIGHT = 1040;

export const DARK = {
  bg: '#0B0E14',
  border: '#26304A',
  gridLine: 'rgba(148,170,220,0.07)',
  paper: '#E6EDF3',
  muted: '#9AA7BD',
  faint: '#5B6B85',
  violet: '#8B7CF6',
  blue: '#7C97FF',
  green: '#18B46B',
  greenBright: '#2BD98A',
  red: '#EF4444',
  rust: '#F0512A',
} as const;

interface StagePanelProps {
  /** 0→1 entrance (cue-synced by the scene). 0 = not yet spoken. */
  enter: number;
  title: ReactNode;
  right?: ReactNode;
  children: ReactNode;
}

export const StagePanel: FC<StagePanelProps> = ({enter, title, right, children}) => {
  const frame = useCurrentFrame();
  // Living canvas: the panel grid drifts deterministically (same 0.22px/f
  // house rate as the canvas grid in Video.tsx) so no frame feels frozen.
  const gridX = (frame * 0.22) % 44;
  const gridY = (frame * 0.11) % 44;
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: PANEL_WIDTH,
        height: PANEL_HEIGHT,
        borderRadius: 28,
        backgroundColor: DARK.bg,
        backgroundImage: `linear-gradient(${DARK.gridLine} 1px, transparent 1px), linear-gradient(90deg, ${DARK.gridLine} 1px, transparent 1px)`,
        backgroundSize: '44px 44px',
        backgroundPosition: `${gridX}px ${gridY}px`,
        border: `2px solid ${DARK.border}`,
        boxSizing: 'border-box',
        overflow: 'hidden',
        opacity: enter,
        boxShadow: '0 18px 44px rgba(13,15,20,0.28)',
      }}
    >
      <div
        style={{
          height: 76,
          boxSizing: 'border-box',
          borderBottom: '1px solid #1B2233',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          padding: '0 28px',
        }}
      >
        {title}
        <div style={{marginLeft: 'auto'}}>{right}</div>
      </div>
      <div style={{position: 'relative', height: PANEL_HEIGHT - 76, padding: 32, boxSizing: 'border-box'}}>
        {children}
      </div>
    </div>
  );
};
