import type {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {GitPullRequest} from '@phosphor-icons/react';
import {headingFontFamily, monoFontFamily} from '../../../src/shared/fonts';

/**
 * Static 1-frame Shorts/TikTok cover (`<slug>-thumbnail`).
 * Dark-cinematic poster (new format, no reference-card house format):
 * Charcoal & Ember palette (video-matched): #121212 ground, flat grid +
 * static ember/copper radial glows, giant ember 4.6x macro numeral,
 * two-line headline, mono stat subline and a small tilted glass PR-card
 * mock at bottom-right.
 * Modelled reference: Fireship/terminal macro-number poster.
 * Topic skin: LinearB review-queue data (8.1M PRs; manual 84.4% merged vs
 * AI 32.7%; AI PRs wait 4.6x longer for review).
 */
export const Thumbnail: FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#121212', overflow: 'hidden'}}>
      {/* Flat grid lines. */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
      {/* Ember glow top-right + copper glow bottom-left (static). */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(900px 800px at 92% 0%, rgba(255,138,61,0.18), rgba(255,138,61,0) 65%), radial-gradient(900px 820px at 0% 100%, rgba(201,133,91,0.14), rgba(201,133,91,0) 65%)',
        }}
      />

      {/* Kicker. */}
      <div
        style={{
          position: 'absolute',
          left: 102,
          top: 300,
          fontFamily: monoFontFamily,
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: 6,
          color: '#A3A3A3',
          whiteSpace: 'nowrap',
        }}
      >
        LINEARB 2026 BENCHMARKS
      </div>

      {/* Giant macro numeral. */}
      <div
        style={{
          position: 'absolute',
          left: 102,
          top: 360,
          fontFamily: headingFontFamily,
          fontSize: 340,
          fontWeight: 700,
          lineHeight: 1,
          letterSpacing: -6,
          color: '#FF8A3D',
        }}
      >
        4.6×
      </div>

      {/* Headline. */}
      <div
        style={{
          position: 'absolute',
          left: 102,
          top: 740,
          fontFamily: headingFontFamily,
          fontSize: 92,
          fontWeight: 700,
          lineHeight: 1.08,
          letterSpacing: -1,
        }}
      >
        <div style={{color: '#EDEDED'}}>AI PRs WAIT</div>
        <div style={{color: '#EA868E'}}>FOR REVIEW</div>
      </div>

      {/* Stat subline. */}
      <div
        style={{
          position: 'absolute',
          left: 102,
          top: 990,
          fontFamily: monoFontFamily,
          fontSize: 27,
          fontWeight: 600,
          letterSpacing: 2,
          color: '#A3A3A3',
          whiteSpace: 'nowrap',
        }}
      >
        32.7% MERGED · 84.4% WERE HUMAN · 8.1M PRs
      </div>

      {/* Mini glass PR-card mock, tilted, bottom-right. */}
      <div
        style={{
          position: 'absolute',
          left: 560,
          top: 1280,
          width: 380,
          boxSizing: 'border-box',
          padding: '26px 28px',
          backgroundColor: '#1E1E1E',
          border: '1px solid rgba(255,255,255,0.18)',
          borderRadius: 20,
          transform: 'rotate(-4deg)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <GitPullRequest size={34} color="#FF8A3D" weight="bold" />
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 36,
              fontWeight: 700,
              color: '#EDEDED',
            }}
          >
            PR #4821
          </span>
        </div>
        <div
          style={{
            marginTop: 18,
            width: '70%',
            height: 22,
            borderRadius: 6,
            backgroundColor: '#EA868E',
          }}
        />
        <div
          style={{
            marginTop: 14,
            fontFamily: monoFontFamily,
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: 3,
            color: '#C9855B',
          }}
        >
          WAITING 4.6× LONGER
        </div>
      </div>
    </AbsoluteFill>
  );
};
