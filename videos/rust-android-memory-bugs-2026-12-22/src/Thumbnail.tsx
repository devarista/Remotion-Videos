import type {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from './constants';
import {headingFontFamily, monoFontFamily} from '../../../src/shared/fonts';
import {PixelBuddy} from '../../../src/shared/components/PixelBuddy';
import {DevIcon} from '../../../src/shared/components/DevIcon';

/**
 * v3.16 cover — reference-format rebuild (user-supplied reference:
 * redis-postgres-bodyguard thumbnail.png, measured 2026-12-22).
 * Format: cream canvas + 44px grid + soft rust/blue washes; centered white
 * card left 134 / top 520 / width 812 (render y 522..1299, x 136..943),
 * radius 28, shadow; kicker; 3-line Inter 700/152px headline with ONE
 * accent token per line; footer badge + `Why …` payoff; PixelBuddy on the
 * card's top-right edge. Card sits in the cross-platform safe middle band
 * (clear of YT Shorts top 288 / bottom 672, TikTok 240/660, Reels grid
 * crops) — the reference position, verified against platform specs.
 *
 * Fresh topic copy (approved script facts only): Hook "Google didn't
 * rewrite Android. Its memory-bug rate still fell over 1,000-fold."
 * Delay 2: C/C++ ~1,000 bugs/MLOC vs Rust 0.2. Headline keeps the
 * reference cadence: [Ferris] fixed / Android / bugs.
 * (Language name stays an icon per v3.13.) Footer payoff: 1,000x drop.
 */
export const Thumbnail: FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.canvas, overflow: 'hidden'}}>
      {/* 44px graph-paper grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(${COLORS.grid} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.grid} 1px, transparent 1px)`,
          backgroundSize: '44px 44px',
        }}
      />
      {/* soft atmospheric washes: warm top-right, cool bottom-left */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(760px 700px at 88% 14%, rgba(232,69,28,0.14), rgba(232,69,28,0) 68%), radial-gradient(780px 780px at 6% 86%, rgba(47,91,255,0.11), rgba(47,91,255,0) 70%)',
        }}
      />

      {/* poster card — reference geometry: left 134 / top 520 / width 812 */}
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
          boxShadow:
            '0 30px 70px rgba(13,15,20,0.10), 0 8px 20px rgba(13,15,20,0.05)',
        }}
      >
        {/* 1 — kicker */}
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: 4,
              backgroundColor: COLORS.accent,
              display: 'inline-block',
            }}
          />
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 600,
              lineHeight: '26px',
              letterSpacing: 4.6,
              color: COLORS.accent,
              whiteSpace: 'nowrap',
            }}
          >
            THE TECH PROFESSOR
          </span>
        </div>

        {/* 2 — 3-line headline (Ferris mark, never the word) */}
        <div
          style={{
            marginTop: 48,
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 152,
            lineHeight: 0.93,
            letterSpacing: '-0.045em',
            color: COLORS.ink,
            whiteSpace: 'nowrap',
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 18, height: 142}}>
            <DevIcon name="rust" size={126} />
            <span>fixed</span>
          </div>
          <div style={{color: COLORS.rust}}>Android</div>
          <div style={{color: COLORS.accent}}>bugs.</div>
        </div>

        {/* 3 — subject marks + payoff */}
        <div
          style={{
            marginTop: 50,
            display: 'flex',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <DevIcon name="cplusplus" size={88} />
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 40,
              fontWeight: 700,
              color: COLORS.secondary,
            }}
          >
            →
          </span>
          <DevIcon name="rust" size={88} />
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 41,
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: '-0.015em',
              color: COLORS.secondary,
              whiteSpace: 'nowrap',
              marginLeft: 14,
            }}
          >
            Why{' '}
            <span style={{fontWeight: 700, color: COLORS.ink}}>
              1,000x fewer bugs.
            </span>
          </div>
        </div>

        {/* 4 — PixelBuddy perched on the top-right edge (reference spot) */}
        <PixelBuddy
          size={100}
          tilt={-4}
          style={{top: -44, right: 26, zIndex: 3}}
        />
      </div>
    </AbsoluteFill>
  );
};
