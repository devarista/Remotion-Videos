import type {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from './constants';
import {headingFontFamily, monoFontFamily} from '../../../src/shared/fonts';
import {PixelBuddy} from '../../../src/shared/components/PixelBuddy';
import {DevIcon} from '../../../src/shared/components/DevIcon';

/**
 * v3.17 cover — reference FORMAT, topic-RECOLORED (user correction: follow
 * the reference format/position, recreate colors+copy from the topic —
 * never clone the reference skin). Format kept (safe middle band for
 * Shorts/Reels/TikTok): 1080x1920, centered card left 134 / top 520 /
 * width 812, radius 28; kicker; 3-line Inter 700 headline; footer badge +
 * Why-payoff; PixelBuddy top-right edge.
 *
 * Topic skin — Android/Rust memory safety: Android green world
 * (#3DDC84-derived deep greens), Ferris/Rust orange accent, bug-red for
 * the old C/C++ density. Canvas deep green-black graph paper, NO cream,
 * NO rust/blue washes. Card deep ink-green (not white) with green border;
 * headline white/teal with orange verdict; kicker + buddy ride the card.
 * Copy (script facts only): hook "Google didn't rewrite Android. Its
 * memory-bug rate still fell over 1,000-fold."; ~1,000 vs 0.2 per MLOC.
 */
const INK = '#0B1512';
const INK2 = '#122019';
const GRID = 'rgba(61,220,132,0.14)';
const CARD_EDGE = 'rgba(61,220,132,0.35)';
const ANDROID = '#3DDC84';
const ANDROID_DEEP = '#1DB954';
const TEAL = '#2DD4BF';
const PAPER = '#F2FBF6';

export const Thumbnail: FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: INK, overflow: 'hidden'}}>
      {/* android-green graph world */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(${GRID} 1px, transparent 1px), linear-gradient(90deg, ${GRID} 1px, transparent 1px)`,
          backgroundSize: '44px 44px',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(760px 700px at 88% 14%, rgba(61,220,132,0.20), rgba(61,220,132,0) 68%), radial-gradient(780px 780px at 6% 86%, rgba(232,69,28,0.16), rgba(232,69,28,0) 70%)',
        }}
      />

      {/* poster card — reference geometry, topic skin */}
      <div
        style={{
          position: 'absolute',
          left: 134,
          top: 520,
          width: 812,
          boxSizing: 'border-box',
          padding: '64px 56px 62px',
          backgroundColor: INK2,
          border: `2px solid ${CARD_EDGE}`,
          borderRadius: 28,
          boxShadow:
            '0 30px 70px rgba(0,0,0,0.55), 0 8px 20px rgba(0,0,0,0.35)',
        }}
      >
        {/* 1 — kicker (android green) */}
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: 4,
              backgroundColor: ANDROID,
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
              color: ANDROID,
              whiteSpace: 'nowrap',
            }}
          >
            THE TECH PROFESSOR
          </span>
        </div>

        {/* 2 — 3-line headline: white/teal + rust-orange verdict */}
        <div
          style={{
            marginTop: 48,
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 152,
            lineHeight: 0.93,
            letterSpacing: '-0.045em',
            color: PAPER,
            whiteSpace: 'nowrap',
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 18, height: 142}}>
            <DevIcon name="rust" size={126} />
            <span>fixed</span>
          </div>
          <div style={{color: TEAL}}>Android</div>
          <div style={{color: COLORS.rustBright}}>bugs.</div>
        </div>

        {/* 3 — bug-density proof strip + payoff (topic hero inside card) */}
        <div
          style={{
            marginTop: 44,
            display: 'flex',
            alignItems: 'flex-end',
            gap: 28,
          }}
        >
          {/* C++ density bar (tall, red) vs Rust sliver (tiny, orange) */}
          <div style={{display: 'flex', alignItems: 'flex-end', gap: 14}}>
            <div style={{textAlign: 'center'}}>
              <div
                style={{
                  width: 44,
                  height: 150,
                  borderRadius: 10,
                  backgroundColor: COLORS.error,
                  margin: '0 auto',
                }}
              />
              <div
                style={{
                  marginTop: 10,
                  fontFamily: headingFontFamily,
                  fontWeight: 700,
                  fontSize: 30,
                  color: PAPER,
                }}
              >
                1,000
              </div>
            </div>
            <div style={{textAlign: 'center'}}>
              <div
                style={{
                  width: 44,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: COLORS.rustBright,
                  margin: '0 auto',
                }}
              />
              <div
                style={{
                  marginTop: 10,
                  fontFamily: headingFontFamily,
                  fontWeight: 700,
                  fontSize: 30,
                  color: COLORS.rustBright,
                }}
              >
                0.2
              </div>
            </div>
          </div>
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 41,
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: '-0.015em',
              color: 'rgba(242,251,246,0.75)',
              whiteSpace: 'nowrap',
              paddingBottom: 4,
            }}
          >
            Why{' '}
            <span style={{fontWeight: 700, color: PAPER}}>
              no rewrite needed.
            </span>
          </div>
        </div>

        {/* 4 — PixelBuddy perched on the top-right edge */}
        <PixelBuddy
          size={100}
          tilt={-4}
          style={{top: -44, right: 26, zIndex: 3}}
        />
      </div>
    </AbsoluteFill>
  );
};
