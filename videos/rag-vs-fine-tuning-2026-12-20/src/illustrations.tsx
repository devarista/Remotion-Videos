import type {CSSProperties, FC} from 'react';
import {interpolateColors} from 'remotion';
import {COLORS} from './constants';

interface GlyphProps {
  width?: number;
  height?: number;
  style?: CSSProperties;
}

interface OpenBookGlyphProps extends GlyphProps {
  /** 0..1 — highlights the right page and draws the arrow up to the exam sheet. */
  highlight?: number;
  /** 0..1 pulse that pops the arrowhead on the "first" cue. */
  arrowPulse?: number;
}

/**
 * Open-book exam (RAG): exam sheet on top, open book below. The right page
 * highlights in blue and an arrow lifts to the question sheet as `highlight`
 * goes 0 → 1 ("the model reads the right page first").
 */
export const OpenBookGlyph: FC<OpenBookGlyphProps> = ({
  width = 190,
  height = 171,
  style,
  highlight = 0,
  arrowPulse = 0,
}) => {
  const h = Math.max(0, Math.min(1, highlight));
  const pulseScale = 1 + 0.35 * Math.max(0, Math.min(1, arrowPulse));
  const pageFill = interpolateColors(h, [0, 1], ['#FFFFFF', COLORS.highlight]);
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 180"
      fill="none"
      style={{display: 'block', overflow: 'visible', ...style}}
      aria-hidden="true"
    >
      {/* exam sheet */}
      <rect x="54" y="4" width="92" height="70" rx="10" fill="#FFFFFF" stroke={COLORS.ink} strokeWidth="6" />
      <line x1="70" y1="24" x2="128" y2="24" stroke={COLORS.ink} strokeWidth="5" strokeLinecap="round" opacity="0.75" />
      <line x1="70" y1="40" x2="112" y2="40" stroke={COLORS.ink} strokeWidth="5" strokeLinecap="round" opacity="0.5" />
      <line x1="70" y1="56" x2="122" y2="56" stroke={COLORS.ink} strokeWidth="5" strokeLinecap="round" opacity="0.5" />
      {/* arrow: highlighted page -> exam sheet */}
      <g opacity={h}>
        <line x1="140" y1="98" x2="140" y2="80" stroke={COLORS.accent} strokeWidth="7" strokeLinecap="round" />
        <path
          d="M131 84 L149 84 L140 66 Z"
          fill={COLORS.accent}
          transform={`translate(140 82) scale(${pulseScale}) translate(-140 -82)`}
        />
      </g>
      {/* open book */}
      <path
        d="M10 94 Q54 78 100 94 L100 170 Q54 154 10 170 Z"
        fill="#FFFFFF"
        stroke={COLORS.ink}
        strokeWidth="7"
        strokeLinejoin="round"
      />
      <path
        d="M100 94 Q146 78 190 94 L190 170 Q146 154 100 170 Z"
        fill={pageFill}
        stroke={COLORS.ink}
        strokeWidth="7"
        strokeLinejoin="round"
      />
      {/* page text lines */}
      <line x1="26" y1="122" x2="80" y2="122" stroke={COLORS.ink} strokeWidth="5" strokeLinecap="round" opacity="0.45" />
      <line x1="26" y1="140" x2="66" y2="140" stroke={COLORS.ink} strokeWidth="5" strokeLinecap="round" opacity="0.45" />
      <line x1="120" y1="122" x2="176" y2="122" stroke={COLORS.ink} strokeWidth="5" strokeLinecap="round" opacity="0.45" />
      <line x1="120" y1="140" x2="162" y2="140" stroke={COLORS.ink} strokeWidth="5" strokeLinecap="round" opacity="0.45" />
    </svg>
  );
};

interface WeightsGlyphProps extends GlyphProps {
  /** 0..1 — draws the habit-loop arrow arc around the weight slabs. */
  loop?: number;
}

/**
 * Weights + habit loop (fine-tuning): stacked weight slabs inside a practiced
 * loop arrow ("studying a week early — it builds a habit, not a lookup").
 */
export const WeightsGlyph: FC<WeightsGlyphProps> = ({
  width = 200,
  height = 180,
  style,
  loop = 0,
}) => {
  const p = Math.max(0, Math.min(1, loop));
  const R = 80;
  const ang = Math.PI + Math.PI * p;
  const endX = 100 + R * Math.cos(ang);
  const endY = 92 + R * Math.sin(ang);
  // arrowhead at the bottom-right end of the top arc
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 180"
      fill="none"
      style={{display: 'block', overflow: 'visible', ...style}}
      aria-hidden="true"
    >
      {/* weight slabs */}
      <rect x="46" y="108" width="108" height="24" rx="9" fill="#F4F2EC" stroke={COLORS.ink} strokeWidth="6" />
      <rect x="36" y="80" width="128" height="24" rx="9" fill="#FFFFFF" stroke={COLORS.ink} strokeWidth="6" />
      <rect x="44" y="52" width="112" height="24" rx="9" fill="#F4F2EC" stroke={COLORS.ink} strokeWidth="6" />
      {/* slab details */}
      <circle cx="62" cy="120" r="4" fill={COLORS.secondary} />
      <circle cx="80" cy="120" r="4" fill={COLORS.secondary} />
      <circle cx="138" cy="120" r="4" fill={COLORS.secondary} />
      <circle cx="56" cy="92" r="4" fill={COLORS.secondary} />
      <circle cx="100" cy="92" r="4" fill={COLORS.secondary} />
      <circle cx="144" cy="92" r="4" fill={COLORS.secondary} />
      <circle cx="70" cy="64" r="4" fill={COLORS.secondary} />
      <circle cx="130" cy="64" r="4" fill={COLORS.secondary} />
      {/* habit-loop arrow arc (drawn with progress) */}
      {p > 0 ? (
        <path
          d={`M 20 92 A ${R} ${R} 0 0 1 ${endX.toFixed(2)} ${endY.toFixed(2)}`}
          fill="none"
          stroke={COLORS.ink}
          strokeWidth="7"
          strokeLinecap="round"
        />
      ) : null}
      {p > 0.86 ? (
        <path
          d="M170 84 L190 84 L180 103 Z"
          fill={COLORS.ink}
          opacity={Math.min(1, (p - 0.86) / 0.14)}
        />
      ) : null}
    </svg>
  );
};
