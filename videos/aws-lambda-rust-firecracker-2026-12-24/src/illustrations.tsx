import type {CSSProperties, FC} from 'react';
import {COLORS} from './constants';

interface ArtProps {
  style?: CSSProperties;
}

/**
 * Room-builder tile art (Delay 1 + Answer): the fake-PC builder — a monitor
 * shell with ports, slots and a power button being assembled. Neutral blue
 * is the first role of the analogy. No red.
 */
export const RoomBuilderArt: FC<ArtProps> = ({style}) => (
  <svg
    viewBox="0 0 320 190"
    width="100%"
    height="100%"
    fill="none"
    style={{display: 'block', overflow: 'visible', ...style}}
  >
    {/* monitor shell */}
    <rect x="70" y="34" width="180" height="108" rx="10" fill="#F4F6FB" stroke={COLORS.ink} strokeWidth="8" />
    <rect x="88" y="52" width="144" height="72" rx="6" fill={COLORS.accentSoft} stroke={COLORS.accent} strokeWidth="5" />
    {/* screen bars (building blocks inside) */}
    <rect x="102" y="66" width="34" height="16" rx="3" fill={COLORS.accent} opacity="0.85" />
    <rect x="144" y="66" width="34" height="16" rx="3" fill={COLORS.accent} opacity="0.55" />
    <rect x="186" y="66" width="34" height="16" rx="3" fill={COLORS.accent} opacity="0.35" />
    <rect x="102" y="92" width="118" height="14" rx="3" fill={COLORS.accent} opacity="0.25" />
    {/* stand + base */}
    <path d="M160 142 V160" stroke={COLORS.ink} strokeWidth="8" strokeLinecap="round" />
    <line x1="122" y1="164" x2="198" y2="164" stroke={COLORS.ink} strokeWidth="6" strokeLinecap="round" opacity="0.7" />
    {/* ports row (the hardware being built) */}
    <g>
      <rect x="104" y="150" width="16" height="10" rx="2" fill="#FFFFFF" stroke={COLORS.accent} strokeWidth="3" />
      <rect x="126" y="150" width="16" height="10" rx="2" fill="#FFFFFF" stroke={COLORS.accent} strokeWidth="3" />
      <circle cx="156" cy="155" r="5" fill={COLORS.accent} />
      <rect x="170" y="150" width="16" height="10" rx="2" fill="#FFFFFF" stroke={COLORS.accent} strokeWidth="3" />
      <rect x="192" y="150" width="16" height="10" rx="2" fill="#FFFFFF" stroke={COLORS.accent} strokeWidth="3" />
    </g>
    {/* power button */}
    <circle cx="160" cy="112" r="9" fill="#FFFFFF" stroke={COLORS.ink} strokeWidth="4" />
    <line x1="160" y1="105" x2="160" y2="114" stroke={COLORS.ink} strokeWidth="4" strokeLinecap="round" />
  </svg>
);

/**
 * Desk-runner tile art (Delay 1 + Answer): the worker — a bare desk with a
 * single glowing screen and a check shield. Green protector accent, no red.
 */
export const DeskRunnerArt: FC<ArtProps> = ({style}) => (
  <svg
    viewBox="0 0 320 190"
    width="100%"
    height="100%"
    fill="none"
    style={{display: 'block', overflow: 'visible', ...style}}
  >
    {/* desk */}
    <rect x="58" y="128" width="204" height="14" rx="4" fill="#EAFBF2" stroke={COLORS.pass} strokeWidth="6" />
    <line x1="82" y1="142" x2="74" y2="164" stroke={COLORS.ink} strokeWidth="6" strokeLinecap="round" />
    <line x1="238" y1="142" x2="246" y2="164" stroke={COLORS.ink} strokeWidth="6" strokeLinecap="round" />
    {/* single clean screen on the desk */}
    <rect x="112" y="52" width="96" height="66" rx="8" fill="#FFFFFF" stroke={COLORS.ink} strokeWidth="7" />
    <rect x="126" y="66" width="68" height="38" rx="4" fill={COLORS.passSoft} stroke={COLORS.pass} strokeWidth="4" />
    <path d="M148 85 L156 93 L176 74" stroke={COLORS.pass} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M160 118 V128" stroke={COLORS.ink} strokeWidth="7" strokeLinecap="round" />
    {/* keyboard */}
    <rect x="128" y="134" width="64" height="10" rx="3" fill="#FFFFFF" stroke={COLORS.pass} strokeWidth="4" />
    {/* shield check (protector role) */}
    <path d="M230 52 L254 62 V84 C254 99 243 108 230 114 C217 108 206 99 206 84 V62 Z" fill={COLORS.pass} stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
    <path d="M220 82 L227 89 L242 71" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    {/* chair hint */}
    <path d="M92 104 H104 V142" stroke={COLORS.ink} strokeWidth="5" strokeLinecap="round" opacity="0.5" />
  </svg>
);

/** Firecracker spark mark for the thumbnail footer (subject icon). */
export const FirecrackerMark: FC<{size?: number}> = ({size = 104}) => {
  const s = size;
  return (
    <div
      style={{
        width: s,
        height: s,
        borderRadius: Math.round(s * 0.24),
        backgroundColor: '#FFF1EB',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 12px 24px rgba(232,69,28,0.16)',
        flexShrink: 0,
      }}
    >
      <svg width={Math.round(s * 0.68)} height={Math.round(s * 0.68)} viewBox="0 0 100 100" fill="none">
        <path d="M50 12 C58 28 70 36 70 54 A20 20 0 1 1 30 54 C30 40 38 34 42 26 C44 32 47 35 50 36 C48 28 48 20 50 12 Z" fill={COLORS.rust} />
        <circle cx="50" cy="58" r="7" fill="#FFFFFF" opacity="0.9" />
        <rect x="38" y="76" width="24" height="8" rx="3" fill={COLORS.ink} opacity="0.35" />
      </svg>
    </div>
  );
};

/** Warning triangle mark for the Payoff caveat chip. */
export const CaveatMark: FC<{size?: number}> = ({size = 44}) => (
  <svg width={size} height={size} viewBox="0 0 72 72" fill="none" style={{display: 'block', flexShrink: 0}}>
    <rect x="4" y="4" width="64" height="64" rx="18" fill={COLORS.errorSoft} stroke={COLORS.error} strokeWidth="3" />
    <path d="M36 16 L58 55 H14 Z" fill="#FFFFFF" stroke={COLORS.error} strokeWidth="4" strokeLinejoin="round" />
    <line x1="36" y1="31" x2="36" y2="44" stroke={COLORS.error} strokeWidth="5" strokeLinecap="round" />
    <circle cx="36" cy="50.5" r="2.8" fill={COLORS.error} />
  </svg>
);
