import type {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {headingFontFamily, monoFontFamily} from '../../../src/shared/fonts';
import {PixelBuddy} from '../../../src/shared/components/PixelBuddy';
import {DevIcon} from '../../../src/shared/components/DevIcon';

/**
 * Static 1-frame YouTube / Shorts cover composition (`<slug>-thumbnail`).
 * House Style v3.16 reference format + v3.17 topic-recolored skin:
 * reference geometry (card left 134 / top 520 / width 812, safe middle band)
 * recreated in the Romacs dark-terminal palette — near-black canvas with
 * rust + violet washes, deep-navy card. Modelled reference: macro-number
 * poster (giant "181×" verdict) on a reference-card frame; thumbnail_roll
 * family for this slug is `macro-number` (2/9).
 *
 * Copy derives from this video's approved hook: "Emacs froze for 11
 * seconds. The Rust rewrite answered in 10 milliseconds." (181x = syntax
 * parsing on a 40K-line C file, author benchmark.)
 * Thumbnail archetype: reference-card (topic skin: dark terminal / Rust).
 */
export const Thumbnail: FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#0B0E14', overflow: 'hidden'}}>
      {/* 44px graph-paper grid on the topic canvas */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(230,237,243,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(230,237,243,0.055) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
      {/* Rust wash top-right, violet wash bottom-left */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(760px 700px at 88% 14%, rgba(240,81,42,0.30), rgba(240,81,42,0) 68%), radial-gradient(780px 780px at 6% 86%, rgba(139,124,246,0.24), rgba(139,124,246,0) 70%)',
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
          backgroundColor: '#121A2C',
          border: '2px solid #26304A',
          borderRadius: 28,
          boxShadow: '0 30px 70px rgba(0,0,0,0.45), 0 8px 20px rgba(0,0,0,0.30)',
        }}
      >
        {/* 1 — kicker */}
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: 4,
              backgroundColor: '#F0512A',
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
              color: '#E6EDF3',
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
            color: '#E6EDF3',
            whiteSpace: 'nowrap',
          }}
        >
          <div>EMACS</div>
          <div style={{color: '#EF4444'}}>FROZE.</div>
          <div style={{color: '#F0512A'}}>181×</div>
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
              backgroundColor: '#EFE7FA',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 12px 24px rgba(0,0,0,0.35)',
              flexShrink: 0,
            }}
          >
            <DevIcon name="emacs" size={72} />
          </div>
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 41,
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: '-0.015em',
              color: '#9AA7BD',
              whiteSpace: 'nowrap',
            }}
          >
            Why{' '}
            <span style={{fontWeight: 700, color: '#E6EDF3'}}>
              freezes <span style={{color: '#2BD98A'}}>nearly vanish.</span>
            </span>
          </div>
        </div>

        {/* 4 — PixelBuddy perched on the top-right edge */}
        <PixelBuddy size={100} tilt={-4} style={{top: -44, right: 26, zIndex: 3}} />
      </div>
    </AbsoluteFill>
  );
};
