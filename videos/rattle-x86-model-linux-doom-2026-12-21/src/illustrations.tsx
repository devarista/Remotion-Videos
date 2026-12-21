import type {CSSProperties, FC} from 'react';
import {LinuxLogo} from '@phosphor-icons/react';
import {COLORS} from './constants';
import {headingFontFamily, monoFontFamily} from '../../../src/shared/fonts';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/**
 * Bespoke ink x86 CPU chip. A pale-blue proof grid and math glyphs fill the
 * die as `mathProgress` goes 0 → 1 ("pure math"); before that the die is a
 * plain dark processor with an `x86` mark. Recurring motif for Hook, Payoff
 * and Closing. Original vector art (no external assets).
 */
export const MathChip: FC<{
  size?: number;
  mathProgress?: number;
  glow?: number;
  style?: CSSProperties;
}> = ({size = 280, mathProgress = 1, glow = 1, style}) => {
  const p = clamp01(mathProgress);
  const glowPx = 10 + 14 * glow * p;
  const pins = Array.from({length: 6}, (_, i) => 46 + i * 30);
  const glyphs = [
    {x: 82, y: 98, t: '∀'},
    {x: 120, y: 98, t: '→'},
    {x: 82, y: 142, t: 'λ'},
    {x: 120, y: 142, t: '≡'},
  ];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      style={{
        overflow: 'visible',
        filter: `drop-shadow(0 ${8 * p}px ${glowPx}px rgba(47,91,255,${0.12 + 0.2 * glow * p}))`,
        ...style,
      }}
    >
      {/* pins */}
      {pins.map((v) => (
        <g key={v} fill="#2B303D">
          <rect x={v} y="12" width="9" height="26" rx="3" />
          <rect x={v} y="202" width="9" height="26" rx="3" />
          <rect x="12" y={v} width="26" height="9" rx="3" />
          <rect x="202" y={v} width="26" height="9" rx="3" />
        </g>
      ))}
      {/* package */}
      <rect x="36" y="36" width="168" height="168" rx="22" fill="#14171F" />
      <rect
        x="36"
        y="36"
        width="168"
        height="168"
        rx="22"
        stroke="#2B303D"
        strokeWidth="3"
      />
      {/* die */}
      <rect x="58" y="58" width="124" height="124" rx="14" fill="#0D0F14" />
      <rect
        x="58"
        y="58"
        width="124"
        height="124"
        rx="14"
        stroke={COLORS.accentBright}
        strokeOpacity={0.35 + 0.5 * p}
        strokeWidth="2.5"
      />
      {/* math rule grid + glyphs */}
      <g opacity={p}>
        {Array.from({length: 4}, (_, i) => (
          <g key={i} stroke={COLORS.accentBright} strokeOpacity="0.42" strokeWidth="1.6">
            <line x1={72 + i * 32} y1="68" x2={72 + i * 32} y2="172" />
            <line x1="68" y1={80 + i * 28} x2="172" y2={80 + i * 28} />
          </g>
        ))}
        <rect
          x="68"
          y="68"
          width="104"
          height="104"
          rx="8"
          fill={COLORS.accent}
          fillOpacity={0.16 + 0.12 * p}
          stroke={COLORS.accentBright}
          strokeWidth="2.5"
        />
        {glyphs.map((g) => (
          <text
            key={g.t}
            x={g.x}
            y={g.y}
            textAnchor="middle"
            fontFamily={monoFontFamily}
            fontWeight={700}
            fontSize="27"
            fill="#FFFFFF"
          >
            {g.t}
          </text>
        ))}
      </g>
      {/* pre-math x86 mark (fades as math fills the die) */}
      <g opacity={1 - p}>
        <text
          x="120"
          y="116"
          textAnchor="middle"
          fontFamily={headingFontFamily}
          fontWeight={700}
          fontSize="34"
          letterSpacing="-1"
          fill="#FFFFFF"
        >
          x86
        </text>
        <text
          x="120"
          y="142"
          textAnchor="middle"
          fontFamily={monoFontFamily}
          fontWeight={600}
          fontSize="16"
          fill={COLORS.accentBright}
        >
          CPU
        </text>
      </g>
      {/* corner registration dots */}
      {[
        [66, 66],
        [174, 66],
        [66, 174],
        [174, 174],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3" fill={COLORS.accentBright} opacity={0.5 + 0.5 * p} />
      ))}
    </svg>
  );
};

/**
 * Original on-palette 320×200-style pixel-art FPS frame (no copied sprites):
 * ink sky, blue horizon, blocky orange imp, crosshair, bottom gun barrel and
 * HUD bars. Recurring motif for Doom in Hook, Delay 2, Rehook and Payoff.
 */
export const PixelDoomFrame: FC<{
  width?: number;
  height?: number;
  /** Scene-local frame since the frame mounted (omit for a still, e.g. badges). */
  frame?: number;
  style?: CSSProperties;
}> = ({width = 112, height = 70, frame = -1, style}) => {
  // Retro game tick (~4 fps): the imp idles between two 1px poses and the
  // muzzle flash alternates once the frame is on screen. Pure frame-driven.
  const tick = frame < 0 ? 0 : Math.floor(frame / 7) % 2;
  return (
  <svg
    width={width}
    height={height}
    viewBox="0 0 160 100"
    shapeRendering="crispEdges"
    style={{display: 'block', borderRadius: 6, ...style}}
  >
    <rect width="160" height="100" fill="#0D0F14" />
    {/* sky bands */}
    <rect x="0" y="0" width="160" height="10" fill="#141826" />
    <rect x="0" y="10" width="160" height="8" fill="#1B2238" />
    <rect x="0" y="18" width="160" height="6" fill="#243155" />
    {/* stars */}
    {[
      [14, 6],
      [38, 12],
      [72, 5],
      [104, 11],
      [132, 7],
      [150, 14],
    ].map(([x, y]) => (
      <rect key={`${x}-${y}`} x={x} y={y} width="2" height="2" fill="#DCE4FF" />
    ))}
    {/* horizon + perspective floor */}
    <rect x="0" y="24" width="160" height="4" fill={COLORS.rust} />
    <rect x="0" y="28" width="160" height="72" fill="#171B28" />
    <polygon points="0,28 160,28 116,100 44,100" fill="#1E2436" />
    <polygon points="30,28 60,28 70,100 28,100" fill="#232B41" />
    <polygon points="100,28 130,28 132,100 90,100" fill="#232B41" />
    {/* blocky orange imp (two-frame idle) */}
    <g fill={COLORS.rust} transform={`translate(${tick} ${tick ? 1 : 0})`}>
      <rect x="66" y="34" width="28" height="8" />
      <rect x="62" y="42" width="36" height="20" />
      <rect x="58" y="50" width="6" height="12" />
      <rect x="96" y="50" width="6" height="12" />
      <rect x="66" y="62" width="8" height="8" />
      <rect x="86" y="62" width="8" height="8" />
    </g>
    <g fill="#FFFFFF">
      <rect x="68" y="44" width="6" height="4" />
      <rect x="86" y="44" width="6" height="4" />
    </g>
    <g fill="#14171F">
      <rect x="70" y="44" width="2" height="4" />
      <rect x="88" y="44" width="2" height="4" />
    </g>
    <rect x="74" y="54" width="12" height="4" fill="#FFD9CC" />
    {/* crosshair */}
    <g fill="#DCE4FF">
      <rect x="79" y="46" width="2" height="10" />
      <rect x="75" y="50" width="10" height="2" />
    </g>
    {/* gun barrel */}
    <g fill="#2B303D">
      <rect x="66" y="76" width="28" height="24" />
      <rect x="72" y="68" width="16" height="10" />
    </g>
    <rect x="72" y="68" width="16" height="3" fill={COLORS.accentBright} />
    {/* two-frame muzzle flash */}
    <g fill={COLORS.rustBright} opacity={tick ? 1 : 0}>
      <rect x="74" y="59" width="12" height="5" />
      <rect x="68" y="62" width="24" height="5" />
      <rect x="78" y="54" width="4" height="4" />
    </g>
    <rect x="58" y="84" width="8" height="16" fill="#3A4152" />
    <rect x="94" y="84" width="8" height="16" fill="#3A4152" />
    {/* HUD */}
    <rect x="0" y="90" width="160" height="10" fill="#0A0C11" />
    <rect x="4" y="92" width="34" height="6" fill={COLORS.rust} />
    <rect x="4" y="92" width="24" height="6" fill={COLORS.rustBright} />
    <rect x="122" y="92" width="34" height="6" fill="#2F5BFF" />
    <rect x="122" y="92" width="22" height="6" fill={COLORS.accentBright} />
  </svg>
  );
};

/** Official Linux penguin mark in a warm rounded badge (Phosphor, local bundle). */
export const LinuxBadge: FC<{size?: number; dim?: number}> = ({size = 64, dim = 1}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.26),
      backgroundColor: '#FFF3D6',
      border: '2px solid rgba(240,201,110,0.75)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      opacity: dim,
    }}
  >
    <LinuxLogo size={Math.round(size * 0.62)} weight="fill" color={COLORS.ink} />
  </div>
);

/** Doom-style retro game mark in a warm orange rounded badge. */
export const DoomBadge: FC<{size?: number; dim?: number}> = ({size = 64, dim = 1}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.26),
      backgroundColor: '#FFF1EB',
      border: '2px solid rgba(232,69,28,0.4)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      opacity: dim,
      overflow: 'hidden',
    }}
  >
    <PixelDoomFrame
      width={Math.round(size * 0.72)}
      height={Math.round(size * 0.45)}
      style={{borderRadius: 3}}
    />
  </div>
);
