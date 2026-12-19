import type {CSSProperties, FC} from 'react';
import {COLORS} from '../theme';

interface DoodleCircleProps {
  /** 0..1 hand-drawn draw-on progress. */
  progress: number;
  width: number;
  height: number;
  strokeWidth?: number;
  color?: string;
  rotate?: number;
  style?: CSSProperties;
  opacity?: number;
}

const SAMPLES = 120;

/** Organic marker ellipse point at normalized sweep t (0..1), in viewBox units. */
const pointAt = (
  t: number,
  rx: number,
  ry: number,
  phase: number,
): readonly [number, number] => {
  const ang = t * Math.PI * 2;
  const wobble =
    1 +
    0.016 * Math.sin(ang * 3 + phase) +
    0.01 * Math.sin(ang * 5 + phase * 1.7);
  return [
    100 + rx * wobble * Math.cos(ang),
    70 + ry * wobble * Math.sin(ang),
  ] as const;
};

/**
 * Polyline path covering sweep fraction `p` of the marker ellipse.
 * Sampling points in JS (instead of stroke-dasharray) keeps the draw-on
 * exact under preserveAspectRatio="none" non-uniform scaling.
 */
const buildArc = (p: number, pass: 0 | 1): string => {
  const rx = pass === 0 ? 92 : 93;
  const ry = pass === 0 ? 61 : 62;
  const phase = pass === 0 ? 0.6 : 2.4;
  const steps = Math.max(2, Math.ceil(SAMPLES * p));
  const parts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * p;
    const [x, y] = pointAt(t, rx, ry, phase);
    parts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return parts.join(' ');
};

/**
 * Hand-drawn blue doodle ellipse (reference-style annotation). Draws on by
 * revealing more of an organic sampled ellipse path; a second slightly
 * offset sketch pass appears after the first half for a marker-drawn feel.
 * Non-scaling stroke keeps the marker weight constant at any size.
 */
export const DoodleCircle: FC<DoodleCircleProps> = ({
  progress,
  width,
  height,
  strokeWidth = 5,
  color = COLORS.accent,
  rotate = -4,
  style,
  opacity = 0.95,
}) => {
  const p = Math.max(0, Math.min(1, progress));
  if (p <= 0) {
    return null;
  }
  const second = Math.max(0, Math.min(1, (p - 0.5) / 0.5));
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 140"
      preserveAspectRatio="none"
      fill="none"
      style={{
        position: 'absolute',
        pointerEvents: 'none',
        overflow: 'visible',
        opacity,
        ...style,
      }}
    >
      <g transform={`rotate(${rotate} 100 70)`}>
        <path
          d={buildArc(p, 0)}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        {second > 0 ? (
          <path
            d={buildArc(second, 1)}
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            opacity={0.5}
            transform="rotate(3 100 70) translate(2.5 1.5)"
          />
        ) : null}
      </g>
    </svg>
  );
};
