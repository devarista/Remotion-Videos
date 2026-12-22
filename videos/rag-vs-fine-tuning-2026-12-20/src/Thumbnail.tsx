import type {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from './constants';
import {headingFontFamily, monoFontFamily} from '../../../src/shared/fonts';
import {PixelBuddy} from '../../../src/shared/components/PixelBuddy';
import {DevIcon} from '../../../src/shared/components/DevIcon';

/**
 * v3.16 cover — reference-format rebuild (user-supplied reference:
 * redis-postgres-bodyguard thumbnail.png, measured 2026-12-22).
 * Same format as the rust-android cover: cream canvas + 44px grid +
 * washes; centered white card left 134 / top 520 / width 812; kicker;
 * 3-line Inter 700/152px headline, one accent token per line; footer
 * badge + `Why …` payoff; PixelBuddy top-right edge. Card in the
 * cross-platform safe middle band (YT Shorts/TikTok/Reels).
 *
 * Fresh topic copy (approved script facts only): Hook "OpenAI's own
 * cookbook says fine-tuning is the wrong way to teach facts." Answer
 * "RAG is facts; fine-tuning is form." Headline: Don't / fine-tune /
 * facts. Footer: OpenAI mark + "Why RAG wins on facts."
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

        {/* 2 — 3-line headline */}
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
          <div>Don&apos;t</div>
          <div style={{color: COLORS.rust}}>fine-tune</div>
          <div style={{color: COLORS.accent}}>facts.</div>
        </div>

        {/* 3 — authority mark + payoff (reference footer row) */}
        <div
          style={{
            marginTop: 50,
            display: 'flex',
            alignItems: 'center',
            gap: 34,
          }}
        >
          <DevIcon name="openai" size={104} />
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
              RAG wins on facts.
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
