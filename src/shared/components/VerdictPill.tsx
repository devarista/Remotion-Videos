import type {FC} from 'react';
import {TrendUp} from '@phosphor-icons/react';
import {COLORS} from '../theme';
import {headingFontFamily} from '../fonts';

interface VerdictPillProps {
  scale?: number;
  glow?: number;
}

/**
 * Hook verdict pill ("Rust still won"). Shared by Hook and Closing so the
 * final frame of the video is pixel-identical to Frame 0 for a seamless loop.
 */
export const VerdictPill: FC<VerdictPillProps> = ({scale = 1, glow = 0}) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        backgroundColor: COLORS.accent,
        color: '#FFFFFF',
        borderRadius: 999,
        padding: '24px 46px',
        transform: `scale(${scale})`,
        boxShadow: `0 14px 34px rgba(47,91,255,${0.28 + 0.25 * glow})`,
      }}
    >
      <TrendUp size={46} weight="fill" color="#FFFFFF" style={{display: 'block'}} />
      <span
        style={{
          fontFamily: headingFontFamily,
          fontSize: 46,
          fontWeight: 800,
          lineHeight: 1.15,
          whiteSpace: 'nowrap',
        }}
      >
        Rust still won
      </span>
    </div>
  );
};
