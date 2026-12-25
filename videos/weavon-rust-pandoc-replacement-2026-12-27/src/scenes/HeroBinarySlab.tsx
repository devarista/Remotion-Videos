import type {FC} from 'react';
import {useCurrentFrame} from 'remotion';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {COLORS} from '../constants';

export type HeroState =
  | 'fat'
  | 'slim'
  | 'cameo'
  | 'compat'
  | 'gate'
  | 'embedded'
  | 'race'
  | 'resolve';

export interface HeroGeometry {
  x: number;
  y: number;
  w: number;
}

/** Canonical hero placements (spec HERO_GEOMETRY). */
export const HERO_GEOMETRY: Record<'fat' | 'slim' | 'wide', HeroGeometry> = {
  fat: {x: 102, y: 780, w: 420},
  slim: {x: 578, y: 890, w: 340},
  wide: {x: 140, y: 700, w: 800},
};

const TONE_COLOR: Record<'ember' | 'coral' | 'copper', string> = {
  ember: COLORS.accent,
  coral: COLORS.negative,
  copper: COLORS.copper,
};

const CHIP_STYLE: Record<'ember' | 'coral' | 'copper', {color: string; backgroundColor: string}> = {
  ember: {color: COLORS.accent, backgroundColor: '#2A1B12'},
  coral: {color: COLORS.negative, backgroundColor: '#2A1618'},
  copper: {color: COLORS.copper, backgroundColor: '#2A1E14'},
};

const LINE_WIDTHS = [410, 290, 460, 230];
const LINE_SIGNS = ['+', '−', '>', '#'] as const;
const DEFAULT_LINES = [
  'pandoc input.md -o output.pdf',
  'markdown -> html / pdf',
  'one file in, one file out',
  './binary --help',
];

export interface HeroBinarySlabProps {
  state: HeroState;
  width?: number;
  label: string;
  sizeChip?: string;
  tailChip?: string;
  /** 0..1 stroke/bar progress across the 4 body lines. */
  lineProgress?: number;
  lines?: string[];
  gateState?: 'empty' | 'embedded';
  tone?: 'ember' | 'coral' | 'copper';
  tiltX?: number;
  tiltY?: number;
  showCursor?: boolean;
  /** Small-width rendering: body lines become bars (text would scale below readable size). */
  compact?: boolean;
}

/**
 * One physical binary slab carried across all seven beats (LinearB v3.1):
 * a 560x252 metallic box scaled to `width`, stroke-drawn body lines, a
 * blinking ember cursor and an optional TeX gate slot on the right.
 */
export const HeroBinarySlab: FC<HeroBinarySlabProps> = ({
  state,
  width = 560,
  label,
  sizeChip,
  tailChip,
  lineProgress = 1,
  lines = DEFAULT_LINES,
  gateState,
  tone = 'ember',
  tiltX = 0,
  tiltY = 0,
  showCursor = true,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const scale = width / 560;
  const toneColor = TONE_COLOR[tone];
  const chip = CHIP_STYLE[tone];
  const cursorOpacity = frame % 36 < 20 ? 1 : 0;
  const drawP = Math.min(1, Math.max(0, lineProgress));

  return (
    <div style={{width, height: 252 * scale, position: 'relative', flexShrink: 0}}>
      {/* Underglow. */}
      <div
        style={{
          position: 'absolute',
          inset: 6,
          borderRadius: 22,
          background: `radial-gradient(ellipse at 50% 100%, ${toneColor}33, transparent 70%)`,
          filter: 'blur(6px)',
        }}
      />
      <div
        style={{
          width: 560,
          height: 252,
          transform: `scale(${scale}) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          transformOrigin: 'top left',
          position: 'relative',
          boxSizing: 'border-box',
          padding: '18px 24px',
          background: 'linear-gradient(145deg,#26262A,#171717 55%,#1E1E1E)',
          border: '1.5px solid rgba(255,255,255,0.14)',
          borderRadius: 18,
          boxShadow:
            '0 18px 40px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.12)',
          overflow: 'hidden',
        }}
      >
        {/* Header: glyph tile + label + size chip. */}
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              backgroundColor: COLORS.surfaceHi,
              border: '1px solid rgba(255,255,255,0.10)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <svg width={26} height={26} viewBox="0 0 26 26" fill="none">
              <rect
                x={3}
                y={3}
                width={20}
                height={20}
                rx={4}
                stroke={toneColor}
                strokeWidth={2}
                pathLength={100}
                strokeDasharray={100}
                strokeDashoffset={100 * (1 - Math.min(1, drawP * 2))}
              />
              <path
                d="M8 10h10M8 14h7M8 18h9"
                stroke={COLORS.text}
                strokeWidth={2}
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray={100}
                strokeDashoffset={100 * (1 - drawP)}
              />
            </svg>
          </div>
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 23,
              fontWeight: 700,
              color: COLORS.text,
              letterSpacing: 0.2,
              whiteSpace: 'nowrap',
            }}
          >
            {label}
          </span>
          {sizeChip ? (
            <span
              style={{
                marginLeft: 'auto',
                fontFamily: monoFontFamily,
                fontSize: 20,
                fontWeight: 700,
                padding: '6px 12px',
                borderRadius: 999,
                whiteSpace: 'nowrap',
                ...chip,
              }}
            >
              {sizeChip}
            </span>
          ) : null}
        </div>

        {/* Body lines: sign glyph + scaleX-clipped mono text. */}
        <div style={{marginTop: 14}}>
          {LINE_WIDTHS.map((w, i) => {
            const p = Math.min(1, Math.max(0, drawP * 4 - i));
            const text = lines[i] ?? DEFAULT_LINES[i];
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  height: 26,
                  overflow: 'hidden',
                }}
              >
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 18,
                    fontWeight: 700,
                    color: toneColor,
                    width: 16,
                    flexShrink: 0,
                    textAlign: 'center',
                  }}
                >
                  {LINE_SIGNS[i]}
                </span>
                <div
                  style={{
                    width: w,
                    transform: `scaleX(${p})`,
                    transformOrigin: 'left center',
                    overflow: 'hidden',
                  }}
                >
                  {compact ? (
                    <div
                      style={{
                        height: 10,
                        width: '100%',
                        borderRadius: 5,
                        backgroundColor: 'rgba(237,237,237,0.28)',
                      }}
                    />
                  ) : (
                    <span
                      style={{
                        fontFamily: monoFontFamily,
                        fontSize: 18,
                        fontWeight: 400,
                        color: '#C9C9C9',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {text}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
          {state === 'race' ? (
            <div style={{marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6}}>
              <div style={{height: 10, borderRadius: 5, backgroundColor: 'rgba(255,255,255,0.08)', overflow: 'hidden'}}>
                <div
                  style={{
                    height: '100%',
                    width: '100%',
                    backgroundColor: COLORS.accent,
                    transform: `scaleX(${drawP})`,
                    transformOrigin: 'left center',
                  }}
                />
              </div>
              <div style={{height: 10, borderRadius: 5, backgroundColor: 'rgba(255,255,255,0.08)', overflow: 'hidden'}}>
                <div
                  style={{
                    height: '100%',
                    width: '100%',
                    backgroundColor: COLORS.negative,
                    transform: `scaleX(${Math.min(1, Math.max(0, drawP - 0.55)) * 0.25})`,
                    transformOrigin: 'left center',
                  }}
                />
              </div>
            </div>
          ) : null}
          {showCursor ? (
            <span
              style={{
                display: 'inline-block',
                width: 11,
                height: 19,
                marginTop: 4,
                backgroundColor: COLORS.accent,
                opacity: cursorOpacity,
                verticalAlign: 'top',
              }}
            />
          ) : null}
        </div>

        {/* Footer: tail chip + gate slot. */}
        <div
          style={{
            position: 'absolute',
            left: 24,
            right: 24,
            bottom: 14,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          {tailChip ? (
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: 2,
                color: COLORS.muted,
                border: '1px solid rgba(255,255,255,0.14)',
                borderRadius: 999,
                padding: '5px 12px',
                whiteSpace: 'nowrap',
              }}
            >
              {tailChip}
            </span>
          ) : null}
          <span style={{flex: 1}} />
          {gateState === 'empty' ? (
            <span
              style={{
                width: 120,
                height: 48,
                borderRadius: 12,
                border: `2px dashed ${COLORS.copper}`,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: monoFontFamily,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: 2,
                color: COLORS.copper,
              }}
            >
              TeX ?
            </span>
          ) : gateState === 'embedded' ? (
            <span style={{display: 'inline-flex', alignItems: 'center', gap: 10}}>
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 17,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  color: '#1A0E04',
                  backgroundColor: COLORS.accent,
                  borderRadius: 999,
                  padding: '7px 14px',
                }}
              >
                EMBEDDED
              </span>
              <DevIcon name="rust" size={24} />
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
};

/** Alias matching the PhysicalPrCard naming pattern of the reference video. */
export const PhysicalBinarySlab = HeroBinarySlab;
