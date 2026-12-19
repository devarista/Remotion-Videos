import type {FC} from 'react';
import {COLORS} from '../theme';
import {headingFontFamily, monoFontFamily} from '../fonts';

interface WindowBarProps {
  title: string;
  right?: string;
}

/** Rendered title-bar height in inner px: 40px bar + 1.5px hairline. */
export const WINDOW_BAR_H = 41.5;

/**
 * Light app-window title bar (reference-style UI chrome): traffic-light
 * dots, optically centered bold title, optional mono right label.
 */
export const WindowBar: FC<WindowBarProps> = ({title, right}) => {
  return (
    <div
      style={{
        position: 'relative',
        height: 40,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        padding: '0 18px',
        backgroundColor: '#F8F6F0',
        borderBottom: `1.5px solid ${COLORS.cardBorder}`,
      }}
    >
      <div style={{display: 'flex', gap: 7, zIndex: 1}}>
        {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
          <div
            key={c}
            style={{width: 11, height: 11, borderRadius: 6, backgroundColor: c}}
          />
        ))}
      </div>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: headingFontFamily,
          fontSize: 22,
          fontWeight: 700,
          color: COLORS.ink,
          whiteSpace: 'nowrap',
        }}
      >
        {title}
      </div>
      {right ? (
        <div
          style={{
            marginLeft: 'auto',
            zIndex: 1,
            fontFamily: monoFontFamily,
            fontSize: 18,
            fontWeight: 600,
            color: COLORS.secondary,
            whiteSpace: 'nowrap',
          }}
        >
          {right}
        </div>
      ) : null}
    </div>
  );
};
