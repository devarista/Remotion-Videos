import type {CSSProperties, FC, ReactNode} from 'react';
import {COLORS} from '../theme';
import {headingFontFamily, monoFontFamily} from '../fonts';
import {PixelBuddy} from './PixelBuddy';
import {DevIcon} from './DevIcon';

/**
 * Shared atoms for topic-matched thumbnail posters (House Style v3.14 §G).
 * Every video designs a FRESH cover around its own topic inside the rolled
 * archetype family — never a copy of the previous video's layout, skin, or
 * palette. These atoms only carry the non-negotiable frame: 1080×1920 canvas,
 * platform-safe margins (keep copy inside x 102..978, clear y 0..220 top UI
 * strip and y 1620..1920 bottom platform bar), the brand kicker, and the
 * unclipped PixelBuddy perch. Everything else (background world, hero object,
 * composition, accent hue) is per-video design.
 */

export const THUMB_W = 1080;
export const THUMB_H = 1920;
/** Copy-safe horizontal inset (matches SAFE_X; cards may bleed wider decor only). */
export const THUMB_PAD_X = 102;
/** Top platform-UI strip height — keep headline copy below this. */
export const THUMB_TOP_SAFE = 220;
/** Bottom platform bar starts here — keep copy/buddy art above this. */
export const THUMB_BOTTOM_SAFE = 1620;

/** Brand kicker: blue square + THE TECH PROFESSOR (JetBrains Mono tracked). */
export const ThumbKicker: FC<{
  color?: string;
  squareColor?: string;
  style?: CSSProperties;
}> = ({color = COLORS.accent, squareColor, style}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      fontFamily: monoFontFamily,
      fontWeight: 600,
      fontSize: 26,
      lineHeight: '30px',
      letterSpacing: 5,
      color,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    <span
      style={{
        width: 20,
        height: 20,
        borderRadius: 5,
        backgroundColor: squareColor ?? color,
        flexShrink: 0,
      }}
    />
    THE TECH PROFESSOR
  </div>
);

/**
 * PixelBuddy perch for covers: absolute sibling riding a card edge or a
 * corner, never covering copy. Default = top-right of the poster area.
 * Always pass explicit left/top from the scene layout.
 */
export const ThumbBuddy: FC<{
  size?: number;
  tilt?: number;
  style?: CSSProperties;
}> = ({size = 110, tilt = -4, style}) => (
  <div style={{position: 'absolute', zIndex: 30, pointerEvents: 'none', ...style}}>
    <PixelBuddy size={size} tilt={tilt} />
  </div>
);

/** Full-bleed background world: solid/graph/grid/gradient wash + optional grain dots. */
export const ThumbBackdrop: FC<{
  background?: string;
  children?: ReactNode;
  style?: CSSProperties;
}> = ({background, children, style}) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      background: background ?? COLORS.canvas,
      overflow: 'hidden',
      ...style,
    }}
  >
    {children}
  </div>
);

/** Subject marks row (v3.13 badges): named brands/languages as DevIcons. */
export const ThumbMarks: FC<{
  names: Parameters<typeof DevIcon>[0]['name'][];
  size?: number;
  gap?: number;
  style?: CSSProperties;
}> = ({names, size = 104, gap = 18, style}) => (
  <div style={{display: 'flex', alignItems: 'center', gap, ...style}}>
    {names.map((name) => (
      <DevIcon key={name} name={name} size={size} />
    ))}
  </div>
);

/** Oversized poster headline block (Inter 700, topic copy, one accent token). */
export const ThumbHeadline: FC<{
  children: ReactNode;
  size?: number;
  color?: string;
  align?: 'left' | 'center';
  style?: CSSProperties;
}> = ({children, size = 152, color = COLORS.ink, align = 'left', style}) => (
  <div
    style={{
      fontFamily: headingFontFamily,
      fontWeight: 700,
      fontSize: size,
      lineHeight: 0.93,
      letterSpacing: '-0.045em',
      color,
      textAlign: align,
      ...style,
    }}
  >
    {children}
  </div>
);
