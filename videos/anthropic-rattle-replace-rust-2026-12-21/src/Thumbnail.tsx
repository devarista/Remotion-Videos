import type {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from './constants';
import {headingFontFamily, monoFontFamily} from '../../../src/shared/fonts';
import {PixelBuddy} from '../../../src/shared/components/PixelBuddy';
import {DevIcon} from '../../../src/shared/components/DevIcon';
import {RattleBadge} from './illustrations';

/**
 * Static 1-frame cover (`<slug>-thumbnail`), House Style §G.
 * Exactly four elements: kicker, 3-line headline, Rattle badge + `Why …`
 * payoff, PixelBuddy. Copy comes from the approved hook/verdict:
 * Rust/Ferris is still shipping in production while Rattle's own README says
 * don't ship it ("Why Rattle can't ship.").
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
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              height: 142,
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                borderRadius: 26,
                boxShadow: '0 12px 24px rgba(232,69,28,0.16)',
                flexShrink: 0,
              }}
            >
              <DevIcon name="rust" size={112} />
            </span>
            <span>is</span>
          </div>
          <div>still</div>
          <div style={{color: COLORS.accent}}>shipping.</div>
        </div>

        {/* 3 — Rattle badge + payoff */}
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
              borderRadius: 24,
              boxShadow: '0 12px 24px rgba(47,91,255,0.16)',
              flexShrink: 0,
              display: 'flex',
            }}
          >
            <RattleBadge size={104} />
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
              Rattle can't ship.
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
