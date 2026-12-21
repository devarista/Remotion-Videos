import type {CSSProperties, FC} from 'react';
import {RustCrab} from '../../../src/shared/components/RustCrab';
import {COLORS} from './constants';

/**
 * Rattle subject badge — local, video-specific mark (Rattle has no Devicon).
 * Blue code braces around a proof check on the house soft-blue tint; shared
 * identity with the previous Rattle Shorts.
 */
export const RattleBadge: FC<{size?: number; dim?: boolean}> = ({
  size = 104,
  dim = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 104 104"
    fill="none"
    style={{display: 'block', overflow: 'visible', opacity: dim ? 0.42 : 1}}
    aria-hidden="true"
  >
    <rect
      x="1.5"
      y="1.5"
      width="101"
      height="101"
      rx="22"
      fill="#EFF3FF"
      stroke="rgba(47,91,255,0.28)"
      strokeWidth="3"
    />
    <path
      d="M38 27c-7 0-10 4-10 10v7c0 4-2 6-6 8 4 2 6 4 6 8v7c0 6 3 10 10 10"
      stroke={COLORS.accent}
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M66 27c7 0 10 4 10 10v7c0 4 2 6 6 8-4 2-6 4-6 8v7c0 6-3 10-10 10"
      stroke={COLORS.accent}
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="52" cy="52" r="17" fill={COLORS.pass} />
    <path
      d="M43.5 52.5l6 6.2 11-12.4"
      stroke="#FFFFFF"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Road car (Rust) — solid, finished orange hatchback for the analogy.
 * Facing right, white windows, ink wheels, cream headlight.
 */
export const RoadCarGlyph: FC<{width?: number; style?: CSSProperties}> = ({
  width = 250,
  style,
}) => (
  <svg
    width={width}
    height={(width * 124) / 260}
    viewBox="0 0 260 124"
    fill="none"
    style={{display: 'block', overflow: 'visible', ...style}}
    aria-hidden="true"
  >
    <ellipse cx="130" cy="114" rx="108" ry="8" fill={COLORS.ink} opacity="0.10" />
    <path
      d="M24 78 Q24 64 42 61 L70 57 L96 34 Q103 27 116 27 L170 27 Q183 27 191 36 L212 57 L230 60 Q242 63 242 76 L242 84 Q242 92 234 92 L28 92 Q24 92 24 84 Z"
      fill={COLORS.rust}
      stroke="#B93410"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    {/* windows */}
    <path
      d="M104 38 L116 34 L141 34 L141 57 L84 57 Z"
      fill="#FFF7F0"
      stroke="#B93410"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <path
      d="M150 34 L169 34 Q177 34 182 40 L196 56 L150 56 Z"
      fill="#FFF7F0"
      stroke="#B93410"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <line x1="146" y1="33" x2="146" y2="58" stroke="#B93410" strokeWidth="3.5" />
    {/* lights */}
    <rect x="228" y="68" width="15" height="9" rx="4.5" fill="#FFE08A" />
    <rect x="24" y="71" width="9" height="9" rx="3" fill="#FFB199" />
    {/* wheels */}
    <circle cx="80" cy="92" r="22" fill={COLORS.ink} />
    <circle cx="80" cy="92" r="9" fill="#F6F3EC" />
    <circle cx="80" cy="92" r="3.5" fill={COLORS.ink} />
    <circle cx="190" cy="92" r="22" fill={COLORS.ink} />
    <circle cx="190" cy="92" r="9" fill="#F6F3EC" />
    <circle cx="190" cy="92" r="3.5" fill={COLORS.ink} />
    {/* road */}
    <line
      x1="8"
      y1="119"
      x2="252"
      y2="119"
      stroke="rgba(13,15,20,0.22)"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <line
      x1="118"
      y1="119"
      x2="146"
      y2="119"
      stroke="#FFFFFF"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Concept car (Rattle) — blueprint-style wedge in accent blue with dashed
 * construction lines, matching the RoadCarGlyph's proportions and viewBox.
 */
export const ConceptCarGlyph: FC<{
  width?: number;
  style?: CSSProperties;
  draw?: number;
}> = ({width = 250, style, draw = 1}) => {
  const p = Math.max(0, Math.min(1, draw));
  return (
    <svg
      width={width}
      height={(width * 124) / 260}
      viewBox="0 0 260 124"
      fill="none"
      style={{
        display: 'block',
        overflow: 'visible',
        opacity: p,
        transform: `translateY(${(1 - p) * 8}px)`,
        ...style,
      }}
      aria-hidden="true"
    >
      {/* construction lines */}
      <line
        x1="14"
        y1="34"
        x2="246"
        y2="34"
        stroke={COLORS.accent}
        strokeWidth="1.8"
        strokeDasharray="7 7"
        opacity="0.34"
      />
      <line
        x1="80"
        y1="16"
        x2="80"
        y2="112"
        stroke={COLORS.accent}
        strokeWidth="1.8"
        strokeDasharray="7 7"
        opacity="0.28"
      />
      <line
        x1="190"
        y1="16"
        x2="190"
        y2="112"
        stroke={COLORS.accent}
        strokeWidth="1.8"
        strokeDasharray="7 7"
        opacity="0.28"
      />
      {/* wedge body */}
      <path
        d="M18 88 Q26 74 58 68 L104 48 Q122 38 148 40 L184 50 L224 64 Q242 69 244 82 L242 90 Q240 94 232 94 L30 94 Q20 94 18 88 Z"
        fill="#EFF3FF"
        stroke={COLORS.accent}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {/* canopy */}
      <path
        d="M96 63 L128 48 Q144 43 160 48 L190 62 Z"
        fill="#DCE4FF"
        stroke={COLORS.accent}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <line x1="144" y1="45" x2="144" y2="63" stroke={COLORS.accent} strokeWidth="3.4" />
      {/* wheels */}
      <circle cx="80" cy="92" r="22" fill="#FFFFFF" stroke={COLORS.accent} strokeWidth="5" />
      <circle cx="80" cy="92" r="9" fill="#DCE4FF" stroke={COLORS.accent} strokeWidth="3.5" />
      <circle cx="190" cy="92" r="22" fill="#FFFFFF" stroke={COLORS.accent} strokeWidth="5" />
      <circle cx="190" cy="92" r="9" fill="#DCE4FF" stroke={COLORS.accent} strokeWidth="3.5" />
      {/* headlight tick */}
      <line
        x1="230"
        y1="73"
        x2="241"
        y2="78"
        stroke={COLORS.accent}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
};

/** Small Ferris badge (peach tile + shared RustCrab) for inline language marks. */
export const FerrisTile: FC<{size?: number; style?: CSSProperties}> = ({
  size = 48,
  style,
}) => (
  <span
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.25),
      backgroundColor: '#FFE8DC',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      ...style,
    }}
  >
    <RustCrab size={Math.round(size * 0.68)} />
  </span>
);
