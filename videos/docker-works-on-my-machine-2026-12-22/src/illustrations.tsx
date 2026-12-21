import type {CSSProperties, FC} from 'react';
import {COLORS} from './constants';
import {headingFontFamily, monoFontFamily} from '../../../src/shared/fonts';

/**
 * Local, video-specific bespoke marks for this Short (Docker has no shared
 * DevIcon). Crisp geometric vector shapes on the House Style palette:
 * blue accent = neutral UI/facts, ink = neutral hardware/kernel, no red.
 */

/** Shipping box (closed ↔ open crossfade) with an IMAGE label. */
export const ShippingBoxGlyph: FC<{
  width?: number;
  open?: number;
  label?: string;
  style?: CSSProperties;
}> = ({width = 220, open = 0, label = 'IMAGE', style}) => {
  const o = Math.max(0, Math.min(1, open));
  return (
    <svg
      width={width}
      height={(width * 200) / 240}
      viewBox="0 0 240 200"
      fill="none"
      style={{display: 'block', overflow: 'visible', ...style}}
      aria-hidden="true"
    >
      <ellipse cx="120" cy="186" rx="96" ry="9" fill={COLORS.ink} opacity="0.10" />
      {/* open interior + splayed flaps */}
      <g opacity={o}>
        <polygon
          points="58,50 76,30 164,30 182,50"
          fill="#EFF3FF"
          stroke={COLORS.accent}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <polygon
          points="28,78 58,50 182,50 212,78"
          fill={COLORS.highlight}
          stroke={COLORS.accent}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <polygon
          points="28,78 12,38 90,48 104,78"
          fill="#EFF3FF"
          stroke={COLORS.accent}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <polygon
          points="212,78 228,38 150,48 136,78"
          fill="#EFF3FF"
          stroke={COLORS.accent}
          strokeWidth="6"
          strokeLinejoin="round"
        />
      </g>
      {/* front body */}
      <path
        d="M28 78 H212 V166 Q212 178 200 178 H40 Q28 178 28 166 Z"
        fill="#EFF3FF"
        stroke={COLORS.accent}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {/* closed lid top + tape */}
      <g opacity={1 - o}>
        <polygon
          points="28,78 58,50 182,50 212,78"
          fill={COLORS.highlight}
          stroke={COLORS.accent}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <rect x="110" y="50" width="20" height="28" fill={COLORS.accent} />
        <rect x="110" y="78" width="20" height="100" fill={COLORS.accent} opacity="0.92" />
      </g>
      {/* label */}
      <rect
        x="44"
        y="118"
        width="86"
        height="44"
        rx="9"
        fill="#FFFFFF"
        stroke="rgba(47,91,255,0.36)"
        strokeWidth="3"
      />
      <text
        x="87"
        y="148"
        textAnchor="middle"
        fontFamily={monoFontFamily}
        fontWeight={700}
        fontSize="21"
        letterSpacing="1"
        fill={COLORS.accent}
      >
        {label}
      </text>
    </svg>
  );
};

/** Mini laptop glyph: ink shell, blue-tinted screen with code lines. */
export const LaptopGlyph: FC<{width?: number; style?: CSSProperties}> = ({
  width = 200,
  style,
}) => (
  <svg
    width={width}
    height={(width * 160) / 220}
    viewBox="0 0 220 160"
    fill="none"
    style={{display: 'block', overflow: 'visible', ...style}}
    aria-hidden="true"
  >
    <rect
      x="34"
      y="10"
      width="152"
      height="100"
      rx="14"
      fill="#FFFFFF"
      stroke={COLORS.ink}
      strokeWidth="7"
    />
    <rect x="47" y="23" width="126" height="74" rx="8" fill={COLORS.accentSoft} />
    <rect x="60" y="38" width="62" height="8" rx="4" fill={COLORS.accent} />
    <rect
      x="60"
      y="54"
      width="88"
      height="8"
      rx="4"
      fill={COLORS.accent}
      opacity="0.55"
    />
    <rect
      x="74"
      y="70"
      width="60"
      height="8"
      rx="4"
      fill={COLORS.accent}
      opacity="0.55"
    />
    <path
      d="M14 120 H206 L218 140 Q220 148 210 148 H10 Q0 148 2 140 Z"
      fill={COLORS.highlight}
      stroke={COLORS.ink}
      strokeWidth="7"
      strokeLinejoin="round"
    />
    <rect x="88" y="126" width="44" height="8" rx="4" fill={COLORS.ink} opacity="0.35" />
  </svg>
);

/** Server tower glyph: three ink server bars with blue status LEDs. */
export const ServerGlyph: FC<{width?: number; style?: CSSProperties}> = ({
  width = 92,
  style,
}) => (
  <svg
    width={width}
    height={width}
    viewBox="0 0 120 120"
    fill="none"
    style={{display: 'block', overflow: 'visible', ...style}}
    aria-hidden="true"
  >
    {[12, 46, 80].map((y, i) => (
      <g key={i}>
        <rect x="10" y={y} width="100" height="28" rx="8" fill={COLORS.ink} />
        <circle cx="26" cy={y + 14} r="5" fill={COLORS.accentBright} />
        <circle cx="40" cy={y + 14} r="5" fill={COLORS.accentBright} opacity="0.55" />
        <rect x="58" y={y + 10} width="40" height="8" rx="4" fill="#2A2E3A" />
      </g>
    ))}
  </svg>
);

/** Local Docker subject badge: blue whale carrying stacked containers. */
export const DockerBadge: FC<{size?: number; style?: CSSProperties}> = ({
  size = 104,
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 104 104"
    fill="none"
    style={{display: 'block', overflow: 'visible', ...style}}
    aria-hidden="true"
  >
    <rect
      x="2"
      y="2"
      width="100"
      height="100"
      rx="22"
      fill="#EFF3FF"
      stroke="rgba(47,91,255,0.28)"
      strokeWidth="3"
    />
    {/* containers stacked on the whale's back */}
    <g fill={COLORS.accent}>
      <rect x="24" y="42" width="12" height="9" rx="2" />
      <rect x="39" y="42" width="12" height="9" rx="2" />
      <rect x="54" y="42" width="12" height="9" rx="2" />
      <rect x="69" y="42" width="12" height="9" rx="2" />
      <rect x="31" y="31" width="12" height="9" rx="2" />
      <rect x="46" y="31" width="12" height="9" rx="2" />
      <rect x="61" y="31" width="12" height="9" rx="2" />
    </g>
    {/* whale body + tail */}
    <path
      d="M12 62 Q12 52 28 52 H84 Q94 52 93 65 Q92 82 68 86 H38 Q12 85 12 62 Z"
      fill={COLORS.accent}
    />
    <path d="M84 60 Q96 54 99 40 Q87 43 82 53 Z" fill={COLORS.accent} />
    <circle cx="76" cy="66" r="4.2" fill="#FFFFFF" />
  </svg>
);
