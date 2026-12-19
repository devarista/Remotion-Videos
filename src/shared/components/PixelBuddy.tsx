import type {CSSProperties, FC} from 'react';

interface PixelBuddyProps {
  /** Vertical hop in px (0 = planted). */
  hop?: number;
  /** Tilt in degrees (0 = upright). */
  tilt?: number;
  /** Rendered width in px (height keeps 96:68 ratio). */
  size?: number;
  style?: CSSProperties;
}

/**
 * Terracotta pixel mascot (our playful guide, in the spirit of the reference's
 * blocky critter): chunky body, two white pixel eyes, side nubs, four legs.
 * Purely decorative — perched on card edges, never covering logos or text.
 */
export const PixelBuddy: FC<PixelBuddyProps> = ({
  hop = 0,
  tilt = 0,
  size = 92,
  style,
}) => {
  const height = Math.round((size * 68) / 96);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 96 68"
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        overflow: 'visible',
        transform: `translateY(${hop}px) rotate(${tilt}deg)`,
        transformOrigin: '50% 92%',
        ...style,
      }}
    >
      <g fill="#C9654A" shapeRendering="crispEdges">
        {/* ears */}
        <rect x="14" y="2" width="10" height="10" />
        <rect x="72" y="2" width="10" height="10" />
        {/* body */}
        <rect x="10" y="10" width="76" height="34" />
        {/* side nubs */}
        <rect x="0" y="24" width="10" height="12" />
        <rect x="86" y="24" width="10" height="12" />
        {/* legs */}
        <rect x="18" y="44" width="8" height="12" />
        <rect x="34" y="44" width="8" height="12" />
        <rect x="54" y="44" width="8" height="12" />
        <rect x="70" y="44" width="8" height="12" />
      </g>
      <g fill="#FAF9F6" shapeRendering="crispEdges">
        <rect x="28" y="18" width="8" height="10" />
        <rect x="60" y="18" width="8" height="10" />
      </g>
    </svg>
  );
};
