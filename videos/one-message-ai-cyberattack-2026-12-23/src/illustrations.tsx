import type {CSSProperties, FC} from 'react';
import {COLORS} from './constants';

/**
 * Local, video-specific bespoke marks for this Short. Crisp geometric vector
 * shapes on the House Style palette: red = attacker/flaw/tax (negative only),
 * blue = neutral facts/UI, green = defender fix, rust/orange = hero units only.
 */

/**
 * Fire extinguisher glyph: ink body, red top/nozzle, blue hose.
 * `scale` lets a scene recolour the nozzle red when the metaphor flips.
 */
export const ExtinguisherGlyph: FC<{
  width?: number;
  /** 0..1 stroke emphasis for tiny renders (thumbnail badge). */
  bold?: number;
  style?: CSSProperties;
}> = ({width = 200, bold = 0, style}) => {
  const b = Math.max(0, Math.min(1, bold));
  const bodySw = 4 + 4 * b;
  const hoseSw = 10 + 6 * b;
  return (
  <svg
    width={width}
    height={(width * 260) / 200}
    viewBox="0 0 200 260"
    fill="none"
    style={{display: 'block', overflow: 'visible', ...style}}
    aria-hidden="true"
  >
    <ellipse cx="100" cy="248" rx="70" ry="8" fill={COLORS.ink} opacity="0.10" />
    {/* body */}
    <rect
      x="62"
      y="76"
      width="76"
      height="168"
      rx="26"
      fill="#151821"
      stroke="#2A2E3A"
      strokeWidth={bodySw}
    />
    {/* hose on the left */}
    <path
      d="M62 92 C28 108 26 150 40 186 C46 202 58 212 66 214"
      stroke={COLORS.accent}
      strokeWidth={hoseSw}
      strokeLinecap="round"
      fill="none"
    />
    {/* neck + valve + handles */}
    <rect x="90" y="48" width="20" height="30" fill="#2A2E3A" />
    <rect x="64" y="38" width="52" height="12" rx="6" fill={COLORS.accent} />
    <rect x="90" y="18" width="20" height="20" rx="4" fill="#2A2E3A" transform="rotate(20 100 28)" />
    {/* nozzle (red when red-hot) */}
    <polygon points="100,20 132,44 104,52" fill={COLORS.error} stroke="#C92A2A" strokeWidth="3" strokeLinejoin="round" />
    {/* label */}
    <rect x="76" y="118" width="48" height="62" rx="8" fill="#FFFFFF" />
    <line x1="86" y1="132" x2="114" y2="132" stroke={COLORS.secondary} strokeWidth="4" strokeLinecap="round" />
    <line x1="86" y1="144" x2="114" y2="144" stroke={COLORS.secondary} strokeWidth="4" strokeLinecap="round" opacity="0.6" />
    <line x1="86" y1="156" x2="106" y2="156" stroke={COLORS.secondary} strokeWidth="4" strokeLinecap="round" opacity="0.35" />
    {/* contact shadow ticks */}
    <rect x="62" y="236" width="76" height="6" rx="3" fill={COLORS.accent} opacity="0.25" />
  </svg>
  );
};

/**
 * Hearth/fireplace glyph: ink brick surround, warm fire inside.
 * `heat` 0..1 drives flame height/opacity and glow.
 */
export const HearthGlyph: FC<{
  width?: number;
  heat?: number;
  style?: CSSProperties;
}> = ({width = 240, heat = 0, style}) => {
  const h = Math.max(0, Math.min(1, heat));
  const flameH = 34 + 58 * h;
  return (
    <svg
      width={width}
      height={width}
      viewBox="0 0 240 240"
      fill="none"
      style={{display: 'block', overflow: 'visible', ...style}}
      aria-hidden="true"
    >
      <ellipse cx="120" cy="226" rx="96" ry="9" fill={COLORS.ink} opacity="0.10" />
      {/* brick surround */}
      <rect x="34" y="26" width="172" height="190" rx="14" fill="#151821" stroke="#2A2E3A" strokeWidth="4" />
      <rect x="34" y="26" width="172" height="26" rx="14" fill="#232836" />
      {/* firebox */}
      <rect x="62" y="86" width="116" height="112" rx="10" fill="#0B0D12" />
      {/* logs */}
      <rect x="84" y="182" width="72" height="12" rx="6" fill="#3A2E24" transform="rotate(-8 120 188)" />
      <rect x="84" y="182" width="72" height="12" rx="6" fill="#4A3A2A" transform="rotate(8 120 188)" />
      {/* flame */}
      <path
        d={`M120 ${198 - flameH} C${150} ${198 - flameH * 0.55} ${158} ${198 - flameH * 0.28} 158 198 L82 198 C82 ${198 - flameH * 0.28} ${90} ${198 - flameH * 0.55} 120 ${198 - flameH} Z`}
        fill={COLORS.rust}
        opacity={0.45 + 0.55 * h}
      />
      <path
        d={`M120 ${198 - flameH * 0.62} C${136} ${198 - flameH * 0.38} ${140} ${198 - flameH * 0.18} 140 198 L100 198 C100 ${198 - flameH * 0.18} ${104} ${198 - flameH * 0.38} 120 ${198 - flameH * 0.62} Z`}
        fill={COLORS.rustBright}
        opacity={0.5 + 0.5 * h}
      />
      {/* chimney opening */}
      <rect x="94" y="52" width="52" height="34" rx="6" fill="#0B0D12" />
      {/* brick courses */}
      <line x1="44" y1="66" x2="196" y2="66" stroke="#2A2E3A" strokeWidth="3" />
      <line x1="44" y1="106" x2="196" y2="106" stroke="#2A2E3A" strokeWidth="3" opacity="0.6" />
    </svg>
  );
};

/** Flaming match glyph for the payoff beat ("the fire is burning"). */
export const FlameMatchGlyph: FC<{
  width?: number;
  style?: CSSProperties;
}> = ({width = 160, style}) => (
  <svg
    width={width}
    height={(width * 220) / 160}
    viewBox="0 0 160 220"
    fill="none"
    style={{display: 'block', overflow: 'visible', ...style}}
    aria-hidden="true"
  >
    <ellipse cx="80" cy="208" rx="52" ry="7" fill={COLORS.ink} opacity="0.10" />
    {/* stick */}
    <rect x="72" y="78" width="16" height="124" rx="8" fill="#C9A882" />
    <rect x="72" y="78" width="16" height="124" rx="8" fill="none" stroke="#A8875F" strokeWidth="2" />
    {/* flame head */}
    <path
      d="M80 6 C104 34 112 52 112 72 C112 88 97 96 80 96 C63 96 48 88 48 72 C48 52 56 34 80 6 Z"
      fill={COLORS.rust}
      stroke={COLORS.rust}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M80 44 C92 58 96 66 96 76 C96 84 89 88 80 88 C71 88 64 84 64 76 C64 66 68 58 80 44 Z"
      fill={COLORS.rustBright}
    />
    {/* struck sparks */}
    <circle cx="40" cy="30" r="4" fill={COLORS.rustBright} />
    <circle cx="122" cy="24" r="3" fill={COLORS.rustBright} opacity="0.7" />
    <circle cx="128" cy="58" r="3" fill={COLORS.rustBright} opacity="0.5" />
  </svg>
);
