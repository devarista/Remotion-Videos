import type {FC, ReactNode} from 'react';
import {COLORS} from '../theme';
import {headingFontFamily} from '../fonts';

interface StampProps {
  scale?: number;
  rotate?: number;
  children: ReactNode;
}

/**
 * Solid pass-green stamp card. Fully opaque: it slams in with a spring
 * scale (no translucent ghost pass) and never overlaps a logo beneath it.
 */
export const Stamp: FC<StampProps> = ({scale = 1, rotate = -5, children}) => {
  return (
    <div
      style={{
        display: 'inline-block',
        border: `5px solid ${COLORS.pass}`,
        borderRadius: 18,
        padding: '16px 34px',
        color: COLORS.pass,
        backgroundColor: COLORS.card,
        fontFamily: headingFontFamily,
        fontWeight: 900,
        letterSpacing: 0.4,
        textTransform: 'uppercase',
        textAlign: 'center',
        whiteSpace: 'nowrap',
        boxShadow: '0 16px 34px rgba(13,15,20,0.16)',
        transform: `rotate(${rotate}deg) scale(${scale})`,
      }}
    >
      {children}
    </div>
  );
};
