import type {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from './constants';
import {headingFontFamily, monoFontFamily} from '../../../src/shared/fonts';
import {PixelBuddy} from '../../../src/shared/components/PixelBuddy';
import {DevIcon} from '../../../src/shared/components/DevIcon';

/**
 * v3.17 cover — reference FORMAT, topic-RECOLORED (user correction: follow
 * the reference format/position, recreate colors+copy from the topic —
 * never clone the reference skin). Format kept: 1080x1920, centered card
 * left 134 / top 520 / width 812 (Shorts/Reels/TikTok-safe middle band),
 * radius 28; kicker; 3-line Inter 700 headline; footer badge + Why-payoff;
 * PixelBuddy top-right edge.
 *
 * Topic skin — AI weights vs retrieval: deep navy-violet LLM world,
 * electric violet (#7C3AED family) for fine-tune, retrieval teal for RAG.
 * Canvas navy graph paper, NO cream, NO rust/blue washes. Card deep violet-
 * ink with violet border; headline white/violet/teal; the ✗/✓ verdict
 * pair rides the footer with the OpenAI authority mark.
 * Copy (script facts only): hook "OpenAI's own cookbook says fine-tuning
 * is the wrong way to teach facts."; answer "RAG is facts; fine-tuning
 * is form."
 */
const INK = '#0C0A1D';
const INK2 = '#171233';
const GRID = 'rgba(167,139,250,0.16)';
const CARD_EDGE = 'rgba(167,139,250,0.38)';
const VIOLET = '#A78BFA';
const VIOLET_DEEP = '#7C3AED';
const TEAL = '#2DD4BF';
const PAPER = '#F5F3FF';

const Seal: FC<{kind: 'x' | 'check'}> = ({kind}) => (
  <div
    style={{
      width: 88,
      height: 88,
      borderRadius: 44,
      backgroundColor: kind === 'x' ? COLORS.error : COLORS.pass,
      border: '4px solid #FFFFFF',
      boxShadow: '0 10px 22px rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#FFFFFF',
      fontFamily: headingFontFamily,
      fontWeight: 700,
      fontSize: 52,
      lineHeight: 1,
      flexShrink: 0,
    }}
  >
    {kind === 'x' ? '✗' : '✓'}
  </div>
);

export const Thumbnail: FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: INK, overflow: 'hidden'}}>
      {/* navy-violet graph world */}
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
            'radial-gradient(760px 700px at 88% 14%, rgba(124,58,237,0.28), rgba(124,58,237,0) 68%), radial-gradient(780px 780px at 6% 86%, rgba(45,212,191,0.18), rgba(45,212,191,0) 70%)',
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
        {/* 1 — kicker (violet) */}
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: 4,
              backgroundColor: VIOLET,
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
              color: VIOLET,
              whiteSpace: 'nowrap',
            }}
          >
            THE TECH PROFESSOR
          </span>
        </div>

        {/* 2 — 3-line headline: white / violet wrong-tool / teal verdict */}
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
          <div>Don&apos;t</div>
          <div style={{color: VIOLET}}>fine-tune</div>
          <div style={{color: TEAL}}>facts.</div>
        </div>

        {/* 3 — verdict seals + authority payoff (topic footer) */}
        <div
          style={{
            marginTop: 44,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <Seal kind="x" />
          <Seal kind="check" />
          <DevIcon name="openai" size={80} />
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 40,
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: '-0.015em',
              color: 'rgba(245,243,255,0.75)',
              whiteSpace: 'nowrap',
            }}
          >
            Why{' '}
            <span style={{fontWeight: 700, color: PAPER}}>
              RAG reads first.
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
