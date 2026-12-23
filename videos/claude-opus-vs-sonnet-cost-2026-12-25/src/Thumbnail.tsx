import type {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from './constants';
import {headingFontFamily, monoFontFamily} from '../../../src/shared/fonts';
import {PixelBuddy} from '../../../src/shared/components/PixelBuddy';
import {Robot} from '@phosphor-icons/react';

/**
 * Static 1-frame YouTube / Shorts cover composition (`<slug>-thumbnail`).
 * House Style v3.16 reference format + v3.17 topic-recolored skin:
 * reference geometry (card left 134 / top 520 / width 812, safe middle band)
 * recreated in the Anthropic/clay topic palette — deep warm-ink canvas with
 * clay + blue washes, warm-paper card. Modelled reference: Fireship-style
 * bold price contrast (macro "$4 vs $2" verdict) on a reference-card frame.
 *
 * Copy derives from this video's approved hook: "Stop paying double for
 * Opus. Sonnet does the same work." (Opus $4 vs Sonnet $2 per 1M input
 * tokens; 65 vs 59 Intelligence Index — Anthropic, Dec 21 2026.)
 * Thumbnail archetype: reference-card (topic skin: Anthropic clay/ink).
 */
export const Thumbnail: FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#171310', overflow: 'hidden'}}>
      {/* 44px graph-paper grid on the topic canvas */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,248,240,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,248,240,0.055) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
      {/* Anthropic clay wash top-right, blue wash bottom-left */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(760px 700px at 88% 14%, rgba(217,119,87,0.30), rgba(217,119,87,0) 68%), radial-gradient(780px 780px at 6% 86%, rgba(47,91,255,0.22), rgba(47,91,255,0) 70%)',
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
          backgroundColor: '#FFF9F2',
          border: '2px solid #EAD9C8',
          borderRadius: 28,
          boxShadow:
            '0 30px 70px rgba(0,0,0,0.38), 0 8px 20px rgba(0,0,0,0.22)',
        }}
      >
        {/* 1 — kicker */}
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: 4,
              backgroundColor: '#D97757',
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
              color: '#B85C3E',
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
          <div>STOP</div>
          <div>PAYING</div>
          <div style={{color: '#B85C3E'}}>DOUBLE.</div>
        </div>

        {/* 3 — subject mark + payoff */}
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
              backgroundColor: '#D97757',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 12px 24px rgba(217,119,87,0.35)',
              flexShrink: 0,
            }}
          >
            <Robot size={60} weight="fill" color="#FFFFFF" />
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
              <span style={{color: COLORS.accent}}>$2</span> beats Opus $4.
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
