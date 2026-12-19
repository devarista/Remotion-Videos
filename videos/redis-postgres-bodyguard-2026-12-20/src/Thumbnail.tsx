import type {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {Lightning} from '@phosphor-icons/react';
import {COLORS} from './constants';
import {headingFontFamily, monoFontFamily} from '../../../src/shared/fonts';
import {PixelBuddy} from '../../../src/shared/components/PixelBuddy';

/**
 * Static 1-frame YouTube / Shorts cover composition (`<slug>-thumbnail`).
 * House Style §G: cream canvas + 44px graph grid + soft rust top-right /
 * blue bottom-left washes; centered 812px white card (left 134 / top 520);
 * exactly four poster elements — kicker, 3-line headline, subject badge +
 * `Why …` payoff, and PixelBuddy.
 *
 * Copy derives from this video's approved hook + analogy/verdict:
 * Hook — "Postgres defaults to 100 connections. One Redis handles over
 * 100,000 operations a second."; Answer — "Postgres is the vault. Redis is
 * the bodyguard… Vault keeps the truth. Bodyguard brings the speed."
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

      {/* poster card — symmetric 134px gutters, ends ≈ y 1302 */}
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

        {/* 2 — 3-line headline (regular Inter 700, 152px / 0.93 / −0.045em) */}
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
          <div>
            <span style={{color: COLORS.rust}}>Redis</span> is
          </div>
          <div>not</div>
          <div style={{color: COLORS.accent}}>the vault.</div>
        </div>

        {/* 3 — subject badge + payoff */}
        <div
          style={{
            marginTop: 50,
            display: 'flex',
            alignItems: 'center',
            gap: 34,
          }}
        >
          <div
            style={{
              width: 104,
              height: 104,
              borderRadius: 22,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.22)',
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 12px 24px rgba(47,91,255,0.16)',
              flexShrink: 0,
            }}
          >
            <Lightning size={58} weight="fill" color={COLORS.accent} />
          </div>
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 41,
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: '-0.015em',
              color: COLORS.secondary,
              whiteSpace: 'nowrap',
            }}
          >
            Why{' '}
            <span style={{fontWeight: 700, color: COLORS.ink}}>
              speed needs a vault.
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
