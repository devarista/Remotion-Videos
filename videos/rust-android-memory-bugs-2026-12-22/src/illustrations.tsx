import type {CSSProperties, FC} from 'react';
import {COLORS} from './constants';
import {headingFontFamily} from '../../../src/shared/fonts';

interface ArtProps {
  style?: CSSProperties;
}

/**
 * Old-rooms tile art (Delay 1 + Answer): a kept, lived-in old house — warm
 * ink outline, blue-tinted windows, armchair + lamp inside. No red; neutral
 * blue is the first role of the analogy.
 */
export const OldRoomsArt: FC<ArtProps> = ({style}) => (
  <svg
    viewBox="0 0 320 190"
    width="100%"
    height="100%"
    fill="none"
    style={{display: 'block', overflow: 'visible', ...style}}
  >
    {/* ground line */}
    <line x1="18" y1="164" x2="302" y2="164" stroke={COLORS.ink} strokeWidth="5" strokeLinecap="round" opacity="0.18" />
    {/* roof */}
    <path d="M62 80 L160 26 L258 80" stroke={COLORS.ink} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M82 80 H238 V164 H82 Z" fill="#F4F6FB" stroke={COLORS.ink} strokeWidth="8" strokeLinejoin="round" />
    {/* chimney */}
    <path d="M214 52 V24 H238 V62" fill="#E3E7F0" stroke={COLORS.ink} strokeWidth="7" strokeLinejoin="round" />
    {/* armchair inside left window */}
    <rect x="102" y="96" width="58" height="52" rx="8" fill={COLORS.accentSoft} stroke={COLORS.accent} strokeWidth="6" />
    <line x1="102" y1="124" x2="160" y2="124" stroke={COLORS.accent} strokeWidth="5" opacity="0.6" />
    {/* lamp */}
    <line x1="196" y1="112" x2="196" y2="150" stroke={COLORS.ink} strokeWidth="6" strokeLinecap="round" />
    <path d="M180 112 H212 L206 92 H186 Z" fill="#DCE4FF" stroke={COLORS.accent} strokeWidth="5" strokeLinejoin="round" />
    {/* warm window glow */}
    <circle cx="196" cy="101" r="7" fill={COLORS.accent} opacity="0.35" />
    {/* door */}
    <rect x="196" y="126" width="30" height="38" rx="4" fill="#FFFFFF" stroke={COLORS.ink} strokeWidth="6" />
    <circle cx="218" cy="146" r="3" fill={COLORS.ink} />
  </svg>
);

/**
 * New-wing tile art (Delay 1 + Answer): a newer extension built cleanly beside
 * the old house — green blueprint lines, fresh shield check on the roof. The
 * protector / new-build role, green accent, no red.
 */
export const NewWingArt: FC<ArtProps> = ({style}) => (
  <svg
    viewBox="0 0 320 190"
    width="100%"
    height="100%"
    fill="none"
    style={{display: 'block', overflow: 'visible', ...style}}
  >
    {/* blueprint grid backdrop */}
    <g opacity="0.5">
      {[48, 88, 128, 168, 208, 248, 288].map((x) => (
        <line key={x} x1={x} y1="26" x2={x} y2="164" stroke={COLORS.pass} strokeWidth="2" strokeDasharray="4 7" />
      ))}
      {[58, 96, 134].map((y) => (
        <line key={y} x1="40" y1={y} x2="300" y2={y} stroke={COLORS.pass} strokeWidth="2" strokeDasharray="4 7" />
      ))}
    </g>
    {/* new wing frame */}
    <path d="M96 164 V70 L164 34 L232 70 V164" stroke={COLORS.pass} strokeWidth="9" strokeLinejoin="round" />
    <path d="M116 164 V82 H212 V164" fill="#EAFBF2" stroke={COLORS.ink} strokeWidth="6" strokeLinejoin="round" opacity="0.92" />
    {/* big clean window */}
    <rect x="136" y="96" width="56" height="46" rx="6" fill="#FFFFFF" stroke={COLORS.pass} strokeWidth="6" />
    <line x1="164" y1="96" x2="164" y2="142" stroke={COLORS.pass} strokeWidth="4" opacity="0.7" />
    <line x1="136" y1="119" x2="192" y2="119" stroke={COLORS.pass} strokeWidth="4" opacity="0.7" />
    {/* shield on the gable */}
    <path d="M164 46 L188 56 V76 C188 90 177 98 164 103 C151 98 140 90 140 76 V56 Z" fill={COLORS.pass} stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
    <path d="M154 74 L161 81 L177 63" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Light green Android mark badge for the thumbnail footer (subject icon). */
export const AndroidMark: FC<{size?: number}> = ({size = 104}) => {
  const s = size;
  return (
    <div
      style={{
        width: s,
        height: s,
        borderRadius: Math.round(s * 0.24),
        backgroundColor: '#E4F7EC',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 12px 24px rgba(24,180,107,0.16)',
        flexShrink: 0,
      }}
    >
      <svg width={Math.round(s * 0.68)} height={Math.round(s * 0.68)} viewBox="0 0 100 100" fill="none">
        <path d="M18 56 C18 34 32 22 50 22 C68 22 82 34 82 56 Z" fill="#18B46B" />
        <line x1="32" y1="22" x2="24" y2="10" stroke="#18B46B" strokeWidth="5" strokeLinecap="round" />
        <line x1="68" y1="22" x2="76" y2="10" stroke="#18B46B" strokeWidth="5" strokeLinecap="round" />
        <circle cx="38" cy="40" r="4.5" fill="#FFFFFF" />
        <circle cx="62" cy="40" r="4.5" fill="#FFFFFF" />
        <rect x="18" y="58" width="64" height="28" rx="6" fill="#18B46B" />
        <rect x="24" y="62" width="12" height="18" rx="3" fill="#EAFBF2" opacity="0.9" />
        <rect x="44" y="62" width="12" height="18" rx="3" fill="#EAFBF2" opacity="0.9" />
        <rect x="64" y="62" width="12" height="18" rx="3" fill="#EAFBF2" opacity="0.9" />
      </svg>
    </div>
  );
};

interface CveGlyphProps {
  size?: number;
  color?: string;
  style?: CSSProperties;
}

/** Small bug-in-a-shield-ish warning mark for the caveat card. */
export const CaveatGlyph: FC<CveGlyphProps> = ({size = 72, color = COLORS.error, style}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 72 72"
    fill="none"
    style={{display: 'block', flexShrink: 0, ...style}}
  >
    <rect x="4" y="4" width="64" height="64" rx="18" fill={COLORS.errorSoft} stroke={color} strokeWidth="3" />
    <path d="M36 16 L58 55 H14 Z" fill="#FFFFFF" stroke={color} strokeWidth="4" strokeLinejoin="round" />
    <line x1="36" y1="31" x2="36" y2="44" stroke={color} strokeWidth="5" strokeLinecap="round" />
    <circle cx="36" cy="50.5" r="2.8" fill={color} />
  </svg>
);

/** Text helper export kept local so scenes can render <text> in illustrations. */
export const SVG_TEXT_FONT = headingFontFamily;
