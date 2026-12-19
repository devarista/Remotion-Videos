import type {CSSProperties, FC, ReactNode} from 'react';
import type {Icon} from '@phosphor-icons/react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CARD_BORDER, CARD_SHADOW, COLORS} from '../theme';
import {headingFontFamily, monoFontFamily} from '../fonts';
import {PixelBuddy} from './PixelBuddy';
import {WINDOW_BAR_H, WindowBar} from './WindowBar';

/** Inner (pre-1.06-scale) stage dimensions. */
export const INNER_W = 876 / 1.06;
export const INNER_H = 1152 / 1.06;

/** Padding (inner px) kept between the deepest revealed block and the card's bottom edge. */
const CARD_BOTTOM_PAD = 28;
/** Chrome around the content canvas: title bar + 2px top border + 2px bottom border. */
const CARD_CHROME_H = WINDOW_BAR_H + 4;

/**
 * One narrated growth step: from scene-local frame `at` on, the window opens
 * deep enough to reveal a content block whose bottom edge sits at `bottom`
 * (inner px, content-canvas coordinates below the title bar).
 */
export interface CardRevealStep {
  at: number;
  bottom: number;
}

const REVEAL_SPRING = {damping: 200, stiffness: 120, mass: 0.7} as const;

/**
 * Window height (inner px) at `frame`. Each step contributes its delta as a
 * damped spring starting exactly on its cue, so the window grows — or shrinks,
 * when a step lowers `bottom` — without state or overshoot.
 */
export const cardHeightAt = (
  frame: number,
  fps: number,
  steps: readonly CardRevealStep[],
): number => {
  let contentH = 0;
  let prev = 0;
  for (const step of steps) {
    const p = spring({frame, fps, delay: step.at, config: REVEAL_SPRING});
    contentH += (step.bottom - prev) * p;
    prev = step.bottom;
  }
  return CARD_CHROME_H + CARD_BOTTOM_PAD + contentH;
};

export type SceneTone = 'orange' | 'green' | 'blue' | 'red' | 'ink';

export const TONE: Record<
  SceneTone,
  {bg: string; fg: string; border: string; solid: string}
> = {
  orange: {
    bg: '#FFF1EB',
    fg: COLORS.rust,
    border: 'rgba(232,69,28,0.30)',
    solid: COLORS.rust,
  },
  green: {
    bg: COLORS.passSoft,
    fg: '#0E8A54',
    border: 'rgba(24,180,107,0.34)',
    solid: COLORS.pass,
  },
  blue: {
    bg: COLORS.accentSoft,
    fg: COLORS.accent,
    border: 'rgba(47,91,255,0.30)',
    solid: COLORS.accent,
  },
  red: {
    bg: COLORS.errorSoft,
    fg: '#D92D2D',
    border: 'rgba(239,68,68,0.34)',
    solid: COLORS.error,
  },
  ink: {
    bg: '#F4F2EC',
    fg: COLORS.ink,
    border: 'rgba(13,15,20,0.12)',
    solid: COLORS.ink,
  },
};

interface SceneCardProps {
  title: string;
  children: ReactNode;
  /** Narrated growth steps; the window hugs revealed content and stays vertically centered. */
  reveal: readonly CardRevealStep[];
  buddyHop?: number;
  buddyTilt?: number;
  buddySize?: number;
  style?: CSSProperties;
  contentStyle?: CSSProperties;
}

/**
 * White House Style v3.1 macOS window card inside the 876×1152 stage. It
 * starts as a slim title-bar window vertically centered in the stage and
 * expands around that center as each `reveal` step's cue arrives, clipping its
 * content canvas (`overflow: hidden`) so only revealed blocks show.
 *
 * The mascot is an absolute sibling on the anchor wrapper, so it rides the
 * card's entrance style and top edge yet is never clipped by the card.
 */
export const SceneCard: FC<SceneCardProps> = ({
  title,
  children,
  reveal,
  buddyHop = 0,
  buddyTilt = 0,
  buddySize = 94,
  style,
  contentStyle,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const cardH = cardHeightAt(frame, fps, reveal);
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        width: '100%',
        top: (INNER_H - cardH) / 2,
        height: cardH,
        ...style,
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          backgroundColor: COLORS.card,
          border: CARD_BORDER,
          borderRadius: 28,
          boxShadow: CARD_SHADOW,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <WindowBar title={title} />
        <div style={{position: 'relative', flex: 1, ...contentStyle}}>{children}</div>
      </div>
      <PixelBuddy
        hop={buddyHop}
        tilt={buddyTilt}
        size={buddySize}
        style={{top: -28, right: 26, zIndex: 20}}
      />
    </div>
  );
};

interface ToneBadgeProps {
  icon: Icon;
  tone: SceneTone;
  size?: number;
  radius?: number;
  solid?: boolean;
}

/** Rounded-square Phosphor badge with a scene-tone fill (orange variant etc.). */
export const ToneBadge: FC<ToneBadgeProps> = ({
  icon: Glyph,
  tone,
  size = 56,
  radius,
  solid = true,
}) => {
  const t = TONE[tone];
  return (
    <div
      style={{
        width: size,
        height: size,
        flex: '0 0 auto',
        borderRadius: radius ?? Math.round(size * 0.28),
        backgroundColor: solid ? t.solid : t.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: solid ? '#FFFFFF' : t.fg,
      }}
    >
      <Glyph size={Math.round(size * 0.56)} weight="fill" color="currentColor" />
    </div>
  );
};

interface ChipProps {
  children: ReactNode;
  tone?: SceneTone;
  mono?: boolean;
  size?: number;
  style?: CSSProperties;
}

export const Chip: FC<ChipProps> = ({
  children,
  tone = 'ink',
  mono = false,
  size = 20,
  style,
}) => {
  const t = TONE[tone];
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: `${Math.round(size * 0.42)}px ${Math.round(size * 0.78)}px`,
        borderRadius: 999,
        backgroundColor: t.bg,
        color: t.fg,
        border: `1.5px solid ${t.border}`,
        fontFamily: mono ? monoFontFamily : headingFontFamily,
        fontWeight: mono ? 700 : 700,
        fontSize: size,
        lineHeight: 1,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {children}
    </span>
  );
};

interface MeterBarProps {
  value: number;
  color: string;
  track?: string;
  height?: number;
  glow?: string;
  style?: CSSProperties;
}

/** Progress/write meter: pure scaleX fill (never `hit`/`ping` for progress). */
export const MeterBar: FC<MeterBarProps> = ({
  value,
  color,
  track = '#F0EDE6',
  height = 16,
  glow,
  style,
}) => {
  const v = Math.max(0, Math.min(1, value));
  return (
    <div
      style={{
        width: '100%',
        height,
        borderRadius: 999,
        backgroundColor: track,
        overflow: 'hidden',
        ...style,
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 999,
          backgroundColor: color,
          transformOrigin: 'left center',
          transform: `scaleX(${v})`,
          boxShadow: glow,
        }}
      />
    </div>
  );
};

interface FileGlyphProps {
  color?: string;
  fill?: string;
  width?: number;
  height?: number;
  lines?: number;
  style?: CSSProperties;
  opacity?: number;
}

/** Illustrated log file sheet with folded corner and ruled lines. */
export const FileGlyph: FC<FileGlyphProps> = ({
  color = COLORS.ink,
  fill = '#FFFFFF',
  width = 130,
  height = 162,
  lines = 4,
  style,
  opacity = 1,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 120 150"
    fill="none"
    style={{overflow: 'visible', opacity, ...style}}
  >
    <path
      d="M20 8 H78 L106 36 V136 Q106 143 99 143 H20 Q13 143 13 136 V15 Q13 8 20 8 Z"
      fill={fill}
      stroke={color}
      strokeWidth={6}
      strokeLinejoin="round"
    />
    <path
      d="M78 8 V36 H106"
      stroke={color}
      strokeWidth={6}
      strokeLinejoin="round"
    />
    {Array.from({length: lines}).map((_, i) => (
      <line
        key={i}
        x1={30}
        x2={i === lines - 1 ? 68 : 88}
        y1={62 + i * 17}
        y2={62 + i * 17}
        stroke={color}
        strokeWidth={6}
        strokeLinecap="round"
        opacity={i === 0 ? 1 : 0.55}
      />
    ))}
  </svg>
);

interface SsdGlyphProps {
  width?: number;
  height?: number;
  ledColor?: string;
  glow?: number;
  style?: CSSProperties;
}

/** Illustrated dark SSD drive with a live status LED. */
export const SsdGlyph: FC<SsdGlyphProps> = ({
  width = 250,
  height = 150,
  ledColor = COLORS.rustBright,
  glow = 0,
  style,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 240 144"
    fill="none"
    style={{overflow: 'visible', ...style}}
  >
    <rect x="8" y="12" width="224" height="120" rx="22" fill="#151821" />
    <rect
      x="8"
      y="12"
      width="224"
      height="120"
      rx="22"
      stroke="#2A2E3A"
      strokeWidth="3"
    />
    <rect x="28" y="34" width="58" height="9" rx="4.5" fill={ledColor} />
    <text
      x="27"
      y="92"
      fontFamily={headingFontFamily}
      fontWeight={700}
      fontSize="42"
      letterSpacing="-1.5"
      fill="#FFFFFF"
    >
      SSD
    </text>
    <rect x="28" y="106" width="84" height="6" rx="3" fill="#3A3F4D" />
    <circle cx="194" cy="62" r="9" fill="#2B303D" />
    <circle cx="166" cy="62" r="9" fill="#2B303D" />
    <circle
      cx="194"
      cy="62"
      r="9"
      fill={ledColor}
      opacity={0.35 + 0.65 * glow}
      style={{filter: `drop-shadow(0 0 ${8 + 10 * glow}px ${ledColor})`}}
    />
    <rect x="160" y="94" width="46" height="6" rx="3" fill="#3A3F4D" />
  </svg>
);

/** Small helper for consistent 3-dot terminal chrome. */
export const TerminalDots: FC<{colors?: string[]}> = ({
  colors = ['#FF6A3D', '#F5C24B', '#3DD68C'],
}) => (
  <div style={{display: 'flex', gap: 7}}>
    {colors.map((c) => (
      <span
        key={c}
        style={{width: 10, height: 10, borderRadius: 6, backgroundColor: c}}
      />
    ))}
  </div>
);
