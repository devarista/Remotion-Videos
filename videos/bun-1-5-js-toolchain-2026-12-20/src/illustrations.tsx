import type {FC} from 'react';
import {COLORS} from './constants';
import {headingFontFamily} from '../../../src/shared/fonts';

/**
 * Orange rounded-square Bun mark: white "bun" wordmark on the brand orange
 * (used as the neutral hero badge in Hook, Rehook-adjacent beats, Closing).
 */
export const BunBadge: FC<{size?: number; variant?: 'solid' | 'light'}> = ({
  size = 64,
  variant = 'solid',
}) => {
  const bg = variant === 'solid' ? COLORS.rust : '#FFFFFF';
  const fg = variant === 'solid' ? '#FFFFFF' : COLORS.rust;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      style={{flexShrink: 0, display: 'block'}}
    >
      <rect
        x="2"
        y="2"
        width="96"
        height="96"
        rx="26"
        fill={bg}
        stroke={variant === 'light' ? 'rgba(255,255,255,0.6)' : 'none'}
        strokeWidth="3"
      />
      <text
        x="50"
        y="64"
        textAnchor="middle"
        fontFamily={headingFontFamily}
        fontWeight={800}
        fontSize="40"
        letterSpacing="-1"
        fill={fg}
      >
        bun
      </text>
    </svg>
  );
};
