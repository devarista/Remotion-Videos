import type {FC} from 'react';
import {COLORS} from './constants';

interface GlyphProps {
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

interface VaultGlyphProps extends GlyphProps {
  /** Dial rotation in degrees (Delay 1 spins it into place on "remembers"). */
  dialTurn?: number;
}

/**
 * Vault (Postgres) — flat geometric safe door with a combination dial.
 * Reused identically in Delay 1 (the analogy seed), the Answer beat (named)
 * and the Closing tableau so the metaphor stays one continuous object.
 */
export const VaultGlyph: FC<VaultGlyphProps> = ({
  width = 190,
  height = 171,
  style,
  dialTurn = 0,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 200 180"
    fill="none"
    style={{display: 'block', overflow: 'visible', ...style}}
    aria-hidden="true"
  >
    {/* feet */}
    <rect x="42" y="150" width="26" height="14" rx="5" fill={COLORS.ink} />
    <rect x="132" y="150" width="26" height="14" rx="5" fill={COLORS.ink} />
    {/* body */}
    <rect
      x="16"
      y="16"
      width="168"
      height="138"
      rx="28"
      fill="#FFFFFF"
      stroke={COLORS.ink}
      strokeWidth="8"
    />
    {/* door panel */}
    <rect
      x="38"
      y="36"
      width="126"
      height="98"
      rx="18"
      fill={COLORS.accentSoft}
      stroke={COLORS.ink}
      strokeWidth="6"
    />
    {/* hinges */}
    <rect x="30" y="56" width="12" height="18" rx="5" fill={COLORS.ink} />
    <rect x="30" y="96" width="12" height="18" rx="5" fill={COLORS.ink} />
    {/* dial wheel (rotates into place on the "remembers" cue in Delay 1) */}
    <g transform={`rotate(${dialTurn} 101 85)`}>
      <circle
        cx="101"
        cy="85"
        r="29"
        fill="#FFFFFF"
        stroke={COLORS.accent}
        strokeWidth="8"
      />
      <circle cx="101" cy="85" r="8" fill={COLORS.accent} />
      <line x1="101" y1="62" x2="101" y2="72" stroke={COLORS.accent} strokeWidth="6" strokeLinecap="round" />
      <line x1="101" y1="98" x2="101" y2="108" stroke={COLORS.accent} strokeWidth="6" strokeLinecap="round" />
      <line x1="78" y1="85" x2="88" y2="85" stroke={COLORS.accent} strokeWidth="6" strokeLinecap="round" />
      <line x1="114" y1="85" x2="124" y2="85" stroke={COLORS.accent} strokeWidth="6" strokeLinecap="round" />
    </g>
    {/* handle */}
    <rect x="142" y="76" width="14" height="18" rx="7" fill={COLORS.ink} />
  </svg>
);

/**
 * Bodyguard (Redis) — friendly doorman with a bolt shield beside a roped
 * post. Same flat stroke language as VaultGlyph; reused across beats.
 */
export const BodyguardGlyph: FC<GlyphProps> = ({
  width = 200,
  height = 180,
  style,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 200 180"
    fill="none"
    style={{display: 'block', overflow: 'visible', ...style}}
    aria-hidden="true"
  >
    {/* rope post */}
    <ellipse cx="171" cy="160" rx="18" ry="6" fill={COLORS.ink} />
    <line x1="171" y1="104" x2="171" y2="158" stroke={COLORS.ink} strokeWidth="7" strokeLinecap="round" />
    <circle cx="171" cy="96" r="11" fill="#FFFFFF" stroke={COLORS.ink} strokeWidth="6" />
    {/* velvet rope */}
    <path
      d="M118 124 Q140 138 158 118"
      stroke={COLORS.ink}
      strokeWidth="5"
      strokeLinecap="round"
    />
    {/* body */}
    <rect
      x="52"
      y="70"
      width="58"
      height="78"
      rx="24"
      fill="#DDF5E9"
      stroke={COLORS.ink}
      strokeWidth="7"
    />
    <circle cx="81" cy="94" r="6" fill={COLORS.pass} />
    <line x1="58" y1="118" x2="104" y2="118" stroke={COLORS.ink} strokeWidth="5" />
    {/* head */}
    <circle cx="81" cy="44" r="24" fill="#FFFFFF" stroke={COLORS.ink} strokeWidth="7" />
    {/* security cap */}
    <path d="M58 36 A23 23 0 0 1 104 36 Z" fill={COLORS.pass} stroke={COLORS.ink} strokeWidth="6" strokeLinejoin="round" />
    <rect x="53" y="33" width="56" height="8" rx="4" fill={COLORS.pass} stroke={COLORS.ink} strokeWidth="5" />
    {/* eyes + smile */}
    <circle cx="73" cy="49" r="3.4" fill={COLORS.ink} />
    <circle cx="89" cy="49" r="3.4" fill={COLORS.ink} />
    <path d="M75 57 Q81 62 87 57" stroke={COLORS.ink} strokeWidth="4" strokeLinecap="round" />
    {/* bolt shield */}
    <path
      d="M116 72 H160 V106 Q160 134 138 148 Q116 134 116 106 Z"
      fill="#FFFFFF"
      stroke={COLORS.pass}
      strokeWidth="8"
      strokeLinejoin="round"
    />
    <path
      d="M145 85 L126 113 L137 113 L132 133 L152 103 L141 103 Z"
      fill={COLORS.pass}
    />
  </svg>
);
