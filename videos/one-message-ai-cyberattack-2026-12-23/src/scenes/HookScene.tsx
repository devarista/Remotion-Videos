import type {FC} from 'react';
import {Wind} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  easeProgress,
  enterAt,
  hit,
  riseStyle,
  springPop,
  tween,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {ExtinguisherGlyph, FlameBadge} from '../illustrations';

/**
 * HOOK — "Jamie Dimon called AI defense buying a fire extinguisher from the arsonists."
 * Ink window: extinguisher glyph beside the quote; a red strike draws on
 * "fire extinguisher" and the red `from the arsonists` tag pops on "arsonists".
 * Orange = hero extinguisher/quote; red = arsonist tag only; ink = card.
 */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cJamie = cue('hook', 0); // "Jamie"
  const cDimon = cue('hook', 1); // "Dimon"
  const cCalled = cue('hook', 2); // "called"
  const cAi = cue('hook', 3); // "AI"
  const cDefense = cue('hook', 4); // "defense"
  const cBuying = cue('hook', 5); // "buying"
  const cFire = cue('hook', 7); // "fire"
  const cExtinguisher = cue('hook', 8); // "extinguisher"
  const cFrom = cue('hook', 9); // "from"
  const cArsonists = cue('hook', 11); // "arsonists."

  const shellIn = enterAt(frame, cJamie, 14);
  const glyphIn = enterAt(frame, cJamie, 12);
  const glyphPop = springPop(frame, fps, cDimon, 12, 230, 0.65);
  const quoteIn = enterAt(frame, cCalled, 12);
  const quotePop = springPop(frame, fps, cDefense, 11, 235, 0.65);
  const strikeP = easeProgress(frame, cFire, 20);
  const tankPulse = hit(frame, cExtinguisher, 7, 0.55);
  const tagIn = enterAt(frame, cFrom, 10);
  const tagPop = springPop(frame, fps, cArsonists, 11, 240, 0.65);
  const tagPulse = hit(frame, cArsonists, 8, 0.55);
  const sprayTone = tween(frame, cArsonists, 10, 0, 1);
  const badgeIn = enterAt(frame, cArsonists, 10);
  const badgePop = springPop(frame, fps, cArsonists, 11, 240, 0.65);
  const linkP = easeProgress(frame, cArsonists, 16);

  // extinguisher body shakes slightly on the arsonist cue
  const glyphShake =
    wiggle(frame, cArsonists, 3, 9, 0.9) * sprayTone;

  const buddyHop = -6 * hit(frame, cArsonists + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cArsonists, 6, 8, 0.85);

  return (
    <Layout beatIndex={0}>
      <SceneCard
        title="the insult"
        reveal={[
          {at: cJamie, bottom: 402},
          {at: cFrom, bottom: 514},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* extinguisher glyph — left */}
        <div
          style={{
            position: 'absolute',
            left: 30,
            top: 22,
            width: 210,
            height: 380,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: glyphIn,
            transform: `translateY(${(1 - glyphIn) * 16}px) scale(${
              (0.92 + 0.08 * glyphPop) * (1 + 0.03 * tankPulse)
            }) rotate(${glyphShake}deg)`,
            transformOrigin: 'center center',
          }}
        >
          <ExtinguisherGlyph width={180} />
        </div>

        {/* quote block — right */}
        <div
          style={{
            position: 'absolute',
            left: 262,
            top: 22,
            width: 520,
            height: 370,
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 10,
            opacity: quoteIn,
            transform: `translateY(${(1 - quoteIn) * 16}px)`,
          }}
        >
          <div
            style={{
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 1.4,
              color: COLORS.rust,
              lineHeight: 1,
              whiteSpace: 'nowrap',
              transform: `scale(${0.96 + 0.04 * quotePop})`,
              transformOrigin: 'left center',
            }}
          >
            JAMIE DIMON CALLED IT
          </div>
          <div
            style={{
              position: 'relative',
              fontFamily: headingFontFamily,
              fontSize: 44,
              fontWeight: 700,
              letterSpacing: '-0.025em',
              lineHeight: 1.12,
              color: COLORS.ink,
            }}
          >
            buying a fire extinguisher
            {/* red strike draws on "fire extinguisher" */}
            <div
              style={{
                position: 'absolute',
                left: -2,
                bottom: 8,
                width: 330,
                height: 6,
                borderRadius: 3,
                backgroundColor: COLORS.error,
                transformOrigin: 'left center',
                transform: `scaleX(${strikeP}) rotate(-1.5deg)`,
                opacity: strikeP > 0 ? 1 : 0,
              }}
            />
          </div>
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 44,
              fontWeight: 700,
              letterSpacing: '-0.025em',
              lineHeight: 1.12,
              color: COLORS.rust,
            }}
          >
            from the arsonists.
          </div>
        </div>

        {/* arsonist tag — bottom strip */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 410,
            width: 782,
            height: 92,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: COLORS.errorSoft,
            border: '2px solid rgba(239,68,68,0.40)',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '0 20px',
            opacity: tagIn,
            transform: `translateY(${(1 - tagIn) * 12}px) scale(${
              (0.96 + 0.04 * tagPop) * (1 + 0.02 * tagPulse)
            })`,
            transformOrigin: 'left center',
          }}
        >
          <span
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              backgroundColor: COLORS.error,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Wind size={30} weight="fill" color="#FFFFFF" />
          </span>
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: '#D92D2D',
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            the seller is the attacker
          </span>
          {/* flame badge links the extinguisher to the arsonist */}
          <span
            style={{
              marginLeft: 'auto',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              flexShrink: 0,
              opacity: badgeIn,
              transform: `translateY(${(1 - badgeIn) * 8}px) scale(${0.92 + 0.08 * badgePop})`,
              transformOrigin: 'center center',
            }}
          >
            <span
              style={{
                width: 44,
                height: 4,
                borderRadius: 2,
                backgroundColor: '#ef4444',
                transformOrigin: 'left center',
                transform: `scaleX(${linkP})`,
                opacity: linkP > 0 ? 1 : 0,
              }}
            />
            <FlameBadge size={44} />
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
