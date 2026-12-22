import type {CSSProperties, FC} from 'react';
import {COLORS} from '../theme';
import {headingFontFamily} from '../fonts';
import {DevIcon} from './DevIcon';
import type {DevIconName} from './DevIcon';

/**
 * Graphics-card illustration (House Style v3.13): a named GPU (RTX 4090,
 * Radeon RX 7900, …) or GPU vendor (NVIDIA, AMD) in the narration gets a
 * board-style illustration in the main stage on its word cue — vendor mark +
 * fan/cooler board + model line. Captions keep the spoken words; this card
 * is illustration-only and never enters the Green Box.
 */
export interface GpuCardProps {
  /** Vendor mark slug ('nvidia' | 'amd'). Omit for a generic board. */
  vendor?: Extract<DevIconName, 'nvidia' | 'amd'>;
  /** Model line, e.g. 'RTX 4090' or 'Radeon RX 7900 XTX'. */
  model: string;
  width?: number;
  /** Fan spin 0..1 (idle drift while the line is read; gate by entrance cue). */
  fanSpin?: number;
  style?: CSSProperties;
}

export const GpuCard: FC<GpuCardProps> = ({
  vendor,
  model,
  width = 380,
  fanSpin = 0,
  style,
}) => {
  const h = Math.round(width * 0.52);
  const fan = Math.round(width * 0.3);
  const rot = (fanSpin * 360) % 360;
  return (
    <div
      style={{
        width,
        height: h,
        borderRadius: Math.round(width * 0.09),
        backgroundColor: '#151821',
        border: '2px solid #2A2E3A',
        boxShadow: '0 14px 28px rgba(13,15,20,0.18)',
        padding: Math.round(width * 0.06),
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        flexShrink: 0,
        ...style,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
        {vendor ? <DevIcon name={vendor} size={Math.round(width * 0.16)} /> : null}
        <div
          style={{
            fontFamily: headingFontFamily,
            fontSize: Math.round(width * 0.085),
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1,
            color: '#FFFFFF',
            whiteSpace: 'nowrap',
          }}
        >
          {model}
        </div>
      </div>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        {/* twin-fan cooler */}
        <div style={{display: 'flex', gap: Math.round(width * 0.05)}}>
          {[0, 1].map((i) => (
            <svg
              key={i}
              width={fan}
              height={fan}
              viewBox="0 0 100 100"
              style={{transform: `rotate(${rot + i * 40}deg)`, transformOrigin: 'center center'}}
            >
              <circle cx="50" cy="50" r="46" fill="none" stroke="#3A3F4D" strokeWidth="6" />
              {[0, 72, 144, 216, 288].map((a) => (
                <path
                  key={a}
                  d="M50 50 L50 12 Q62 22 58 44 Z"
                  fill={COLORS.accentBright}
                  opacity="0.85"
                  transform={`rotate(${a} 50 50)`}
                />
              ))}
              <circle cx="50" cy="50" r="11" fill={COLORS.rustBright} />
            </svg>
          ))}
        </div>
        <div
          style={{
            fontFamily: headingFontFamily,
            fontSize: Math.round(width * 0.06),
            fontWeight: 700,
            letterSpacing: '0.08em',
            color: COLORS.rustBright,
            whiteSpace: 'nowrap',
          }}
        >
          GPU
        </div>
      </div>
    </div>
  );
};
