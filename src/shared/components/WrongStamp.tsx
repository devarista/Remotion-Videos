import type {CSSProperties, FC} from 'react';
import {COLORS} from '../theme';
import {headingFontFamily} from '../fonts';

interface WrongStampProps {
  /** Rendered width & height of the square stamp in inner-stage px. */
  size?: number;
  style?: CSSProperties;
}

/** 5-point star outline in unit coordinates (outer radius 1, inner 0.42). */
const STAR_POINTS = Array.from({length: 10}, (_, i) => {
  const r = i % 2 === 0 ? 1 : 0.42;
  const a = ((-90 + i * 36) * Math.PI) / 180;
  return `${(Math.cos(a) * r).toFixed(3)},${(Math.sin(a) * r).toFixed(3)}`;
}).join(' ');

/** Stars fanned above and below the tilted banner (240×240 stamp space). */
const STARS: Array<{x: number; y: number; r: number; rot: number}> = [
  {x: 80, y: 89, r: 4.6, rot: 8},
  {x: 97, y: 79, r: 5.6, rot: -8},
  {x: 118, y: 73.5, r: 7, rot: 4},
  {x: 139, y: 74.5, r: 5.6, rot: -12},
  {x: 150, y: 74.5, r: 3.6, rot: 16},
  {x: 94, y: 164.5, r: 3.8, rot: -10},
  {x: 110, y: 168, r: 5.6, rot: 6},
  {x: 129, y: 166, r: 7, rot: -4},
  {x: 148, y: 160, r: 5.6, rot: 10},
  {x: 163, y: 151, r: 4.4, rot: -8},
];

/** Small deterministic PRNG so the worn-ink speckles are identical every render. */
const mulberry32 = (seed: number): (() => number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

interface Speck {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rot: number;
}

const makeSpecks = (
  seed: number,
  count: number,
  maxRadius: number,
  size: (rnd: () => number) => {rx: number; ry: number},
): Speck[] => {
  const rnd = mulberry32(seed);
  const out: Speck[] = [];
  while (out.length < count) {
    const ang = rnd() * Math.PI * 2;
    const rad = Math.sqrt(rnd()) * maxRadius;
    const {rx, ry} = size(rnd);
    out.push({
      x: 120 + Math.cos(ang) * rad,
      y: 120 + Math.sin(ang) * rad,
      rx,
      ry,
      rot: rnd() * 180,
    });
  }
  return out;
};

/** Pinprick / chip holes scattered across the inked area. */
const WEAR_SPECKS = makeSpecks(107, 300, 114, (rnd) => {
  const r = 0.5 + Math.pow(rnd(), 2.4) * 2.3;
  return {rx: r, ry: r * (0.45 + rnd() * 0.55)};
});

/** Short scuffs (dry-ink streaks). */
const WEAR_SCUFFS = makeSpecks(421, 46, 104, (rnd) => ({
  rx: 1.2 + rnd() * 3.2,
  ry: 0.35 + rnd() * 0.55,
}));

/**
 * Big round rubber-stamp "WRONG": double outer ring, curved WRONG on the top
 * and bottom arcs, star fans above and below, and a tilted red banner with
 * white WRONG across the middle. Grunge comes from a wear mask (pinprick holes
 * + dry-ink scuffs cut out of the red art) and a low-frequency displacement
 * filter for rough stamp edges.
 */
export const WrongStamp: FC<WrongStampProps> = ({size = 210, style}) => {
  const c = COLORS.error;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      style={{display: 'block', overflow: 'visible', ...style}}
      aria-hidden="true"
    >
      <defs>
        <path id="wrong-stamp-arc-top" d="M 41.5,120 A 78.5,78.5 0 0 1 198.5,120" />
        <path id="wrong-stamp-arc-bottom" d="M 20.5,120 A 99.5,99.5 0 0 0 219.5,120" />
        {/* Wobbly, uneven stamp edges. */}
        <filter
          id="wrong-stamp-rough"
          x="-4%"
          y="-4%"
          width="108%"
          height="108%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.06"
            numOctaves="2"
            seed="4"
            result="warp"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="warp"
            scale="3.2"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        {/* White = keep, black = worn-away hole. */}
        <mask id="wrong-stamp-wear" maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="240">
          <rect x="0" y="0" width="240" height="240" fill="#FFFFFF" />
          {WEAR_SPECKS.map((s, i) => (
            <ellipse
              key={`p${i}`}
              cx={s.x}
              cy={s.y}
              rx={s.rx}
              ry={s.ry}
              transform={`rotate(${s.rot} ${s.x} ${s.y})`}
              fill="#000000"
            />
          ))}
          {WEAR_SCUFFS.map((s, i) => (
            <ellipse
              key={`s${i}`}
              cx={s.x}
              cy={s.y}
              rx={s.rx}
              ry={s.ry}
              transform={`rotate(${s.rot} ${s.x} ${s.y})`}
              fill="#000000"
            />
          ))}
        </mask>
      </defs>

      <g mask="url(#wrong-stamp-wear)">
        <g filter="url(#wrong-stamp-rough)">
          {/* Double outer ring + inner medallion ring */}
          <circle cx="120" cy="120" r="113" fill="none" stroke={c} strokeWidth="6" />
          <circle cx="120" cy="120" r="104.5" fill="none" stroke={c} strokeWidth="2.5" />
          <circle cx="120" cy="120" r="62" fill="none" stroke={c} strokeWidth="4" />

          {/* Curved WRONG along the top and bottom arcs */}
          <text
            fontFamily={headingFontFamily}
            fontSize={31}
            fontWeight={800}
            letterSpacing={4}
            fill={c}
          >
            <textPath href="#wrong-stamp-arc-top" startOffset="50%" textAnchor="middle">
              WRONG
            </textPath>
          </text>
          <text
            fontFamily={headingFontFamily}
            fontSize={31}
            fontWeight={800}
            letterSpacing={4}
            fill={c}
          >
            <textPath href="#wrong-stamp-arc-bottom" startOffset="50%" textAnchor="middle">
              WRONG
            </textPath>
          </text>

          {/* Star fans above and below the banner */}
          {STARS.map((s, i) => (
            <polygon
              key={i}
              points={STAR_POINTS}
              transform={`translate(${s.x} ${s.y}) rotate(${s.rot}) scale(${s.r})`}
              fill={c}
            />
          ))}

          {/* Tilted banner with white WRONG */}
          <g transform="rotate(-14 120 120)">
            <rect x="10" y="90" width="220" height="60" rx="11" fill={c} />
            <text
              x="120"
              y="120"
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily={headingFontFamily}
              fontSize={46}
              fontWeight={800}
              letterSpacing={2}
              fill="#FFFFFF"
            >
              WRONG
            </text>
          </g>
        </g>
      </g>
    </svg>
  );
};
