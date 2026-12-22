import type {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from './constants';
import {headingFontFamily, monoFontFamily} from '../../../src/shared/fonts';
import {PixelBuddy} from '../../../src/shared/components/PixelBuddy';
import {DevIcon} from '../../../src/shared/components/DevIcon';

/**
 * House Style §G light-card poster (1080×1920). Exactly 4 elements:
 * kicker, 3-line marker headline, Ferris footer + payoff, PixelBuddy.
 * Card left 134 / top 520 / width 812 (134px gutters both sides).
 * Headline: L1 subject + Ferris mark, L2 twist, L3 blue verdict — 152px,
 * fresh copy from the approved hook/verdict. No screenshots, chips, CTA.
 */
export const Thumbnail: FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.canvas, overflow: 'hidden'}}>
      {/* graph paper, 44px */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(${COLORS.grid} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.grid} 1px, transparent 1px)`,
          backgroundSize: '44px 44px',
        }}
      />
      {/* soft washes: rusty top-right, blue bottom-left */}
      <div
        style={{
          position: 'absolute',
          width: 760,
          height: 700,
          right: -120,
          top: -180,
          borderRadius: 999,
          background: 'radial-gradient(circle, rgba(232,69,28,0.14) 0%, rgba(232,69,28,0) 68%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 780,
          height: 780,
          left: -160,
          bottom: -140,
          borderRadius: 999,
          background: 'radial-gradient(circle, rgba(47,91,255,0.11) 0%, rgba(47,91,255,0) 70%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 134,
          top: 520,
          width: 812,
          boxSizing: 'border-box',
          padding: '64px 56px 62px',
          backgroundColor: COLORS.card,
          border: `2px solid ${COLORS.cardBorder}`,
          borderRadius: 28,
          boxShadow: '0 30px 70px rgba(13,15,20,0.10), 0 8px 20px rgba(13,15,20,0.05)',
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <span style={{width: 18, height: 18, borderRadius: 4, backgroundColor: COLORS.accent, flexShrink: 0}} />
          <span
            style={{
              fontFamily: monoFontFamily,
              fontWeight: 600,
              fontSize: 24,
              lineHeight: '26px',
              letterSpacing: 4.6,
              color: COLORS.accent,
              whiteSpace: 'nowrap',
            }}
          >
            THE TECH PROFESSOR
          </span>
        </div>
        <div
          style={{
            marginTop: 48,
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 152,
            lineHeight: 0.93,
            letterSpacing: '-0.045em',
            color: COLORS.ink,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 22, whiteSpace: 'nowrap'}}>
            <DevIcon name="rust" size={118} />
            <span>is</span>
          </div>
          <div style={{whiteSpace: 'nowrap'}}>
            <span style={{color: COLORS.rust}}>125</span> ms.
          </div>
          <div style={{whiteSpace: 'nowrap', color: COLORS.accent}}>&lt;5 MiB.</div>
        </div>
        <div style={{marginTop: 50, display: 'flex', alignItems: 'center', gap: 34}}>
          <DevIcon name="rust" size={104} />
          <div
            style={{
              fontFamily: headingFontFamily,
              fontWeight: 400,
              fontSize: 41,
              lineHeight: 1.15,
              letterSpacing: '-0.015em',
              color: COLORS.secondary,
              whiteSpace: 'nowrap',
            }}
          >
            Why <span style={{fontWeight: 700, color: COLORS.ink}}>150 per second?</span>
          </div>
        </div>
        <div style={{position: 'absolute', top: -44, right: 26, zIndex: 3}}>
          <PixelBuddy size={100} tilt={-4} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
