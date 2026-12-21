import type {CSSProperties, FC} from 'react';

/**
 * Local, video-specific bespoke marks for this Short (paste palette):
 * slate #1e293b body, danger red #ef4444, defense green #10b981, neutral
 * blue #3b82f6, amber #f59e0b. Clean geometric shapes, no gradients,
 * no electric blue, no brown. Strokes 2px at base size, rounded caps/joins.
 */
export const INK2 = '#1e293b';
export const RED2 = '#ef4444';
export const GREEN2 = '#10b981';
export const BLUE2 = '#3b82f6';
export const AMBER2 = '#f59e0b';

/**
 * Fire extinguisher — flat geometric: slate body, red collar/label,
 * slate-curved hose (no electric blue). `bold` thickens strokes for
 * tiny renders (thumbnail badge).
 */
export const ExtinguisherGlyph: FC<{
  width?: number;
  bold?: number;
  style?: CSSProperties;
}> = ({width = 200, bold = 0, style}) => {
  const b = Math.max(0, Math.min(1, bold));
  const hoseSw = 10 + 10 * b;
  const labelSw = 5 + 5 * b;
  return (
    <svg
      width={width}
      height={(width * 260) / 200}
      viewBox="0 0 200 260"
      fill="none"
      style={{display: 'block', overflow: 'visible', ...style}}
      aria-hidden="true"
    >
      <ellipse cx="100" cy="248" rx="68" ry="8" fill={INK2} opacity="0.12" />
      {/* hose — smooth slate curve on the left */}
      <path
        d="M64 96 C30 112 28 150 42 186 C48 202 58 212 68 214"
        stroke="#334155"
        strokeWidth={hoseSw}
        strokeLinecap="round"
        fill="none"
      />
      {/* body — slate capsule */}
      <rect x="62" y="78" width="76" height="168" rx="24" fill={INK2} />
      {/* neck */}
      <rect x="90" y="54" width="20" height="26" fill="#334155" />
      {/* valve handles */}
      <rect x="66" y="44" width="50" height="12" rx="6" fill={RED2} />
      <rect x="90" y="22" width="20" height="22" rx="4" fill="#334155" transform="rotate(18 100 33)" />
      {/* nozzle — red */}
      <polygon points="100,24 134,48 106,56" fill={RED2} stroke={RED2} strokeWidth="3" strokeLinejoin="round" />
      {/* collar band */}
      <rect x="62" y="78" width="76" height="18" rx="9" fill={RED2} />
      {/* label — red outline, white face, slate lines */}
      <rect x="76" y="120" width="48" height="62" rx="8" fill="#FFFFFF" stroke={RED2} strokeWidth={labelSw} />
      <line x1="86" y1="134" x2="114" y2="134" stroke={INK2} strokeWidth="5" strokeLinecap="round" />
      <line x1="86" y1="147" x2="114" y2="147" stroke={INK2} strokeWidth="5" strokeLinecap="round" opacity="0.55" />
      <line x1="86" y1="160" x2="104" y2="160" stroke={INK2} strokeWidth="5" strokeLinecap="round" opacity="0.35" />
      {/* base */}
      <rect x="62" y="234" width="76" height="12" rx="6" fill={RED2} />
    </svg>
  );
};

/** Small flame badge linking the extinguisher to the arsonist tag. */
export const FlameBadge: FC<{
  size?: number;
  style?: CSSProperties;
}> = ({size = 44, style}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    style={{display: 'block', overflow: 'visible', ...style}}
    aria-hidden="true"
  >
    <rect x="2" y="2" width="44" height="44" rx="12" fill={RED2} />
    <path
      d="M24 8 C31 16 34 21 34 27 C34 33 29.5 37 24 37 C18.5 37 14 33 14 27 C14 21 17 16 24 8 Z"
      fill="#FFFFFF"
    />
    <path
      d="M24 20 C27.5 24 29 26.5 29 29.5 C29 32.5 26.8 34.5 24 34.5 C21.2 34.5 19 32.5 19 29.5 C19 26.5 20.5 24 24 20 Z"
      fill={AMBER2}
    />
  </svg>
);

/**
 * Brick fireplace/hearth — flat vector: slate surround, arched firebox,
 * base sill, masonry lines, animated multi-layer flickering flame.
 * `heat` 0..1 grows the flame; `flick` is a per-frame 0..1 wobble so the
 * layers shimmer without freezing.
 */
export const HearthGlyph: FC<{
  width?: number;
  heat?: number;
  flick?: number;
  style?: CSSProperties;
}> = ({width = 240, heat = 0, flick = 0, style}) => {
  const h = Math.max(0, Math.min(1, heat));
  const f = Math.max(0, Math.min(1, flick));
  const flameH = (30 + 62 * h) * (0.92 + 0.16 * f);
  const baseY = 196;
  return (
    <svg
      width={width}
      height={width}
      viewBox="0 0 240 240"
      fill="none"
      style={{display: 'block', overflow: 'visible', ...style}}
      aria-hidden="true"
    >
      <ellipse cx="120" cy="228" rx="98" ry="8" fill={INK2} opacity="0.12" />
      {/* surround */}
      <path
        d="M36 216 V64 Q36 36 64 36 H176 Q204 36 204 64 V216 Z"
        fill={INK2}
      />
      {/* masonry courses */}
      <line x1="36" y1="76" x2="204" y2="76" stroke="#334155" strokeWidth="3" />
      <line x1="36" y1="116" x2="204" y2="116" stroke="#334155" strokeWidth="3" opacity="0.7" />
      <line x1="36" y1="156" x2="204" y2="156" stroke="#334155" strokeWidth="3" opacity="0.7" />
      <line x1="86" y1="36" x2="86" y2="76" stroke="#334155" strokeWidth="3" />
      <line x1="154" y1="36" x2="154" y2="76" stroke="#334155" strokeWidth="3" />
      <line x1="66" y1="76" x2="66" y2="116" stroke="#334155" strokeWidth="3" opacity="0.7" />
      <line x1="174" y1="76" x2="174" y2="116" stroke="#334155" strokeWidth="3" opacity="0.7" />
      <line x1="52" y1="116" x2="52" y2="156" stroke="#334155" strokeWidth="3" opacity="0.7" />
      <line x1="188" y1="116" x2="188" y2="156" stroke="#334155" strokeWidth="3" opacity="0.7" />
      {/* arched firebox */}
      <path
        d="M78 196 V122 Q78 86 120 86 Q162 86 162 122 V196 Z"
        fill="#0f172a"
      />
      {/* flame — 3 layers */}
      <path
        d={`M120 ${baseY - flameH} C146 ${baseY - flameH * 0.5} 158 ${baseY - flameH * 0.26} 158 ${baseY} L82 ${baseY} C82 ${baseY - flameH * 0.26} 94 ${baseY - flameH * 0.5} 120 ${baseY - flameH} Z`}
        fill={RED2}
        opacity={0.5 + 0.5 * h}
      />
      <path
        d={`M120 ${baseY - flameH * 0.66} C136 ${baseY - flameH * 0.4} 142 ${baseY - flameH * 0.18} 142 ${baseY} L98 ${baseY} C98 ${baseY - flameH * 0.18} 104 ${baseY - flameH * 0.4} 120 ${baseY - flameH * 0.66} Z`}
        fill={AMBER2}
        opacity={0.55 + 0.45 * h}
      />
      <path
        d={`M120 ${baseY - flameH * 0.34} C128 ${baseY - flameH * 0.2} 131 ${baseY - flameH * 0.1} 131 ${baseY} L109 ${baseY} C109 ${baseY - flameH * 0.1} 112 ${baseY - flameH * 0.2} 120 ${baseY - flameH * 0.34} Z`}
        fill="#fde68a"
        opacity={0.6 + 0.4 * h}
      />
      {/* logs — slate */}
      <rect x="86" y="184" width="68" height="11" rx="5.5" fill="#334155" transform="rotate(-7 120 189)" />
      <rect x="86" y="184" width="68" height="11" rx="5.5" fill={INK2} transform="rotate(7 120 189)" />
      {/* base sill */}
      <rect x="24" y="208" width="192" height="14" rx="7" fill="#334155" />
      <rect x="24" y="208" width="192" height="5" rx="2.5" fill="#475569" />
    </svg>
  );
};

/** Animated 3-flame cluster replacing the matchstick ("fire already burning"). */
export const FlameCluster: FC<{
  width?: number;
  /** 0..1 global flame growth. */
  heat?: number;
  /** Per-frame 0..1 flicker phase from the parent. */
  flick?: number;
  style?: CSSProperties;
}> = ({width = 120, heat = 0, flick = 0, style}) => {
  const h = Math.max(0, Math.min(1, heat));
  const f = Math.max(0, Math.min(1, flick));
  const flames = [
    {cx: 34, w: 26, h: 34, delay: 0},
    {cx: 62, w: 32, h: 48, delay: 0.33},
    {cx: 90, w: 26, h: 38, delay: 0.66},
  ];
  return (
    <svg
      width={width}
      height={(width * 64) / 124}
      viewBox="0 0 124 64"
      fill="none"
      style={{display: 'block', overflow: 'visible', ...style}}
      aria-hidden="true"
    >
      {/* burning bar base */}
      <rect x="10" y="52" width="104" height="8" rx="4" fill={INK2} />
      <rect x="10" y="52" width="104" height="3" rx="1.5" fill={AMBER2} opacity={0.4 + 0.6 * h} />
      {flames.map((fl, i) => {
        const wob = Math.sin((f + fl.delay) * Math.PI * 2);
        const fh = fl.h * (0.25 + 0.75 * h) * (1 + 0.14 * wob);
        const lean = 3 * wob;
        const baseY = 52;
        return (
          <g key={i}>
            <path
              d={`M${fl.cx - fl.w / 2} ${baseY} C${fl.cx - fl.w * 0.32} ${baseY - fh * 0.45} ${fl.cx + lean} ${baseY - fh * 0.72} ${fl.cx + lean} ${baseY - fh} C${fl.cx + lean + fl.w * 0.3} ${baseY - fh * 0.72} ${fl.cx + fl.w * 0.34} ${baseY - fh * 0.45} ${fl.cx + fl.w / 2} ${baseY} Z`}
              fill={RED2}
              opacity={0.45 + 0.55 * h}
            />
            <path
              d={`M${fl.cx - fl.w * 0.24} ${baseY} C${fl.cx - fl.w * 0.14} ${baseY - fh * 0.34} ${fl.cx + lean * 0.6} ${baseY - fh * 0.55} ${fl.cx + lean * 0.6} ${baseY - fh * 0.68} C${fl.cx + lean * 0.6 + fl.w * 0.14} ${baseY - fh * 0.48} ${fl.cx + fl.w * 0.16} ${baseY - fh * 0.3} ${fl.cx + fl.w * 0.24} ${baseY} Z`}
              fill={AMBER2}
              opacity={0.5 + 0.5 * h}
            />
          </g>
        );
      })}
    </svg>
  );
};
