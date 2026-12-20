import type {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from './constants';
import {headingFontFamily, monoFontFamily} from '../../../src/shared/fonts';
import {PixelBuddy} from '../../../src/shared/components/PixelBuddy';

/**
 * Static 1-frame TikTok / Shorts cover composition (`<slug>-thumbnail`).
 * Scaffold only: rewrite the kicker / 3-line headline / payoff from the
 * approved hook + verdict and follow House Style §G before export.
 */
export const Thumbnail: FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.canvas,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 102,
      }}
    >
      <div
        style={{
          position: 'relative',
          width: 812,
          padding: '64px 56px 62px',
          backgroundColor: COLORS.card,
          border: `2px solid ${COLORS.cardBorder}`,
          borderRadius: 28,
          boxShadow: '0 30px 70px rgba(13,15,20,.10), 0 8px 20px rgba(13,15,20,.05)',
        }}
      >
        <div
          style={{
            fontFamily: monoFontFamily,
            fontWeight: 600,
            fontSize: 24,
            lineHeight: '26px',
            letterSpacing: 4.6,
            color: COLORS.accent,
          }}
        >
          THE TECH PROFESSOR
        </div>
        <div
          style={{
            marginTop: 48,
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 92,
            lineHeight: 0.95,
            letterSpacing: '-0.045em',
            color: COLORS.ink,
          }}
        >
          Thumbnail
          <br />
          scaffold.
        </div>
        <div
          style={{
            marginTop: 50,
            fontFamily: headingFontFamily,
            fontWeight: 500,
            fontSize: 41,
            color: COLORS.secondary,
          }}
        >
          Rewrite headline + payoff.
        </div>
        <div style={{position: 'absolute', top: -44, right: 26}}>
          <PixelBuddy size={100} tilt={-4} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
