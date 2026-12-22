import type {CSSProperties, FC} from 'react';
import {COLORS} from './constants';
import {headingFontFamily, monoFontFamily} from '../../../src/shared/fonts';

/**
 * Local, video-specific mark for the thumbnail: a rounded badge for the
 * subject (Gemini Decision 2's $0 output price). Orange = hero stat inside
 * the House Style palette; crisp flat shapes, no gradients.
 */
export const ZeroOutputBadge: FC<{size?: number; style?: CSSProperties}> = ({
  size = 104,
  style,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.23),
      backgroundColor: '#FFF1EB',
      border: '2px solid rgba(232,69,28,0.32)',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: Math.round(size * 0.02),
      boxShadow: '0 12px 24px rgba(232,69,28,0.16)',
      flexShrink: 0,
      ...style,
    }}
  >
    <span
      style={{
        fontFamily: headingFontFamily,
        fontSize: Math.round(size * 0.47),
        fontWeight: 700,
        letterSpacing: '-0.05em',
        lineHeight: 1,
        color: COLORS.rust,
      }}
    >
      $0
    </span>
    <span
      style={{
        fontFamily: monoFontFamily,
        fontSize: Math.round(size * 0.155),
        fontWeight: 700,
        letterSpacing: 1.2,
        lineHeight: 1,
        color: COLORS.rust,
      }}
    >
      OUTPUT
    </span>
  </div>
);
