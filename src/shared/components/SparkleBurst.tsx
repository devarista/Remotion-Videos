import type {FC} from 'react';
import {Sparkle} from '@phosphor-icons/react';
import {EASE_BACK, EASE_IN_OUT, EASE_OUT, tween} from '../motion';

export interface Spark {
  /** Base offset from the parent center (px). */
  x: number;
  y: number;
  /** Extra travel during the burst (px). */
  dx: number;
  dy: number;
  /** Icon size (px). */
  s: number;
  color: string;
  /** Per-sparkle delay in frames. */
  d?: number;
  /** Base rotation (deg). */
  rot?: number;
}

interface SparkleBurstProps {
  /** Frames since the impact cue, or null when idle. */
  t: number | null;
  items: Spark[];
  /** Total burst duration in frames. */
  dur?: number;
}

/**
 * One-shot sparkle burst on impact: stars overshoot in with EASE_BACK while
 * radiating outward on a strong ease-out, then shrink away. Place inside a
 * position:relative container; coordinates are relative to its center.
 */
export const SparkleBurst: FC<SparkleBurstProps> = ({t, items, dur = 16}) => {
  if (t === null) {
    return null;
  }
  return (
    <>
      {items.map((sp, i) => {
        const tt = t - (sp.d ?? 0);
        if (tt < 0 || tt > dur) {
          return null;
        }
        const move = tween(tt, 0, dur, 0, 1, EASE_OUT);
        const inScale = tween(tt, 0, 5, 0.2, 1, EASE_BACK);
        const out = tween(tt, dur - 7, 7, 0, 1, EASE_IN_OUT);
        const scale = inScale * (1 - out);
        const opacity = 1 - tween(tt, dur - 8, 8, 0, 1, EASE_IN_OUT);
        if (scale <= 0.01) {
          return null;
        }
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              pointerEvents: 'none',
              zIndex: 6,
              opacity,
              transform: `translate(${sp.x + sp.dx * move - sp.s / 2}px, ${
                sp.y + sp.dy * move - sp.s / 2
              }px) rotate(${(sp.rot ?? 0) + move * 45}deg) scale(${scale})`,
            }}
          >
            <Sparkle
              size={sp.s}
              weight="fill"
              color={sp.color}
              style={{display: 'block'}}
            />
          </div>
        );
      })}
    </>
  );
};
