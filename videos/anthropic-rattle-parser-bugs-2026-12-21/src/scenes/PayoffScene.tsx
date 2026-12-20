import type {FC} from 'react';
import {
  CheckCircle,
  FileText,
  PencilSimple,
  Quotes,
  WarningCircle,
} from '@phosphor-icons/react';
import {interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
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
import {RulebookGlyph} from '../illustrations';

/**
 * PAYOFF — "Anthropic's own documents say the proof doesn't cover everything.
 * One creator says that gap is still unsolved. Someone has to check the
 * rulebook."
 * Stacked evidence cards (exact threat-model quote + exact creator quote,
 * each with a plain red reading) + dark payoff strip with rulebook, blue
 * pencil underline and green correction check.
 */
export const PayoffScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cAnthropics = cue('payoff', 0); // "Anthropic's"
  const cDocuments = cue('payoff', 2); // "documents"
  const cDoesnt = cue('payoff', 6); // "doesn't"
  const cEverything = cue('payoff', 8); // "everything"
  const cOne = cue('payoff', 9); // "One"
  const cUnsolved = cue('payoff', 16); // "unsolved"
  const cSomeone = cue('payoff', 17); // "Someone"
  const cRulebook = cue('payoff', 22); // "rulebook"

  const shellIn = enterAt(frame, cAnthropics, 14);
  const card1In = enterAt(frame, cDocuments, 12);
  const gapP = tween(frame, cDoesnt, 10, 0, 1);
  const plain1In = enterAt(frame, cDoesnt, 11);
  const plain1Pop = springPop(frame, fps, cEverything, 11, 235, 0.65);
  const card2In = enterAt(frame, cOne, 12);
  const gap2P = tween(frame, cUnsolved, 10, 0, 1);
  const plain2In = enterAt(frame, cUnsolved, 11);
  const plain2Pop = springPop(frame, fps, cUnsolved, 11, 235, 0.65);
  const stripIn = enterAt(frame, cSomeone, 12);
  const underlineP = easeProgress(frame, cRulebook, 16);
  const checkPop = springPop(frame, fps, cRulebook + 1, 11, 235, 0.65);

  const buddyHop =
    -5 * hit(frame, cEverything + 2, 8, 0.55) - 6 * hit(frame, cRulebook + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cRulebook, 6, 8, 0.85);

  return (
    <Layout beatIndex={5}>
      <SceneCard
        title="what Anthropic says"
        reveal={[
          {at: cDocuments, bottom: 194},
          {at: cOne, bottom: 414},
          {at: cSomeone, bottom: 596},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — Anthropic's own documents */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 176,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '16px 18px',
            ...riseStyle(card1In, 16),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 8, height: 34}}>
            <FileText size={29} weight="fill" color={COLORS.accent} />
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 0.6,
                color: COLORS.accent,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              ANTHROPIC'S OWN DOCUMENTS
            </span>
            <span
              style={{
                marginLeft: 'auto',
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                color: COLORS.secondary,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              THREAT_MODEL.md
            </span>
          </div>

          <div
            style={{
              marginTop: 12,
              fontFamily: headingFontFamily,
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1.12,
              color: COLORS.ink,
              whiteSpace: 'nowrap',
            }}
          >
            “The front end{' '}
            <span
              style={{
                color: interpolateColors(gapP, [0, 1], [COLORS.ink, '#D92D2D']),
                backgroundColor: `rgba(239,68,68,${0.11 * gapP})`,
                borderRadius: 8,
                padding: '1px 5px',
                margin: '0 -2px',
              }}
            >
              isn't proved correct
            </span>
            .”
          </div>

          <div
            style={{
              marginTop: 12,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              height: 42,
              padding: '0 13px',
              borderRadius: 12,
              backgroundColor: COLORS.errorSoft,
              border: '1.5px solid rgba(239,68,68,0.38)',
              opacity: plain1In,
              transform: `translateY(${(1 - plain1In) * 10}px) scale(${
                0.95 + 0.05 * plain1Pop
              })`,
              transformOrigin: 'left center',
            }}
          >
            <WarningCircle size={24} weight="fill" color={COLORS.error} />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: '-0.015em',
                color: '#D92D2D',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              the proof doesn't cover everything
            </span>
          </div>
        </div>

        {/* 2 — creator quote */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 210,
            width: 782,
            height: 204,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#F4F7FF',
            border: '2px solid rgba(47,91,255,0.32)',
            padding: '16px 18px',
            ...riseStyle(card2In, 16),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 8, height: 34}}>
            <Quotes size={28} weight="fill" color={COLORS.accent} />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: COLORS.ink,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              Sujay Jayakar
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: 32,
                padding: '0 10px',
                borderRadius: 9,
                backgroundColor: '#FFFFFF',
                border: '1.5px solid rgba(47,91,255,0.28)',
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
              }}
            >
              Rattle co-creator
            </span>
            <span
              style={{
                marginLeft: 'auto',
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                color: COLORS.secondary,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              HACKER NEWS
            </span>
          </div>

          <div
            style={{
              marginTop: 12,
              fontFamily: headingFontFamily,
              fontSize: 29,
              fontWeight: 600,
              letterSpacing: '-0.012em',
              lineHeight: 1.22,
              color: COLORS.ink,
            }}
          >
            “capturing the developer's intent …{' '}
            <span
              style={{
                color: interpolateColors(gap2P, [0, 1], [COLORS.ink, '#D92D2D']),
                backgroundColor: `rgba(239,68,68,${0.11 * gap2P})`,
                borderRadius: 8,
                padding: '1px 5px',
                margin: '0 -2px',
              }}
            >
              is still a big open design problem
            </span>
            .”
          </div>

          <div
            style={{
              marginTop: 10,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              height: 40,
              padding: '0 13px',
              borderRadius: 12,
              backgroundColor: COLORS.errorSoft,
              border: '1.5px solid rgba(239,68,68,0.38)',
              opacity: plain2In,
              transform: `translateY(${(1 - plain2In) * 10}px) scale(${
                0.95 + 0.05 * plain2Pop
              })`,
              transformOrigin: 'left center',
            }}
          >
            <WarningCircle size={23} weight="fill" color={COLORS.error} />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 25,
                fontWeight: 700,
                letterSpacing: '-0.015em',
                color: '#D92D2D',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              that gap is still unsolved
            </span>
          </div>
        </div>

        {/* 3 — payoff strip: someone has to check the rulebook */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 430,
            width: 782,
            height: 166,
            boxSizing: 'border-box',
            borderRadius: 26,
            backgroundColor: '#0D0F14',
            overflow: 'hidden',
            ...riseStyle(stripIn, 18),
          }}
        >
          <div style={{position: 'absolute', left: 20, top: 18, width: 556}}>
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 0.8,
                color: COLORS.accentBright,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              THE PROOF CHECKS THE REFEREE
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: headingFontFamily,
                fontSize: 43,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: '#FFFFFF',
                whiteSpace: 'nowrap',
              }}
            >
              SOMEONE HAS TO
            </div>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 43,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: '#8FB0FF',
                whiteSpace: 'nowrap',
              }}
            >
              CHECK THE RULEBOOK.
            </div>
          </div>

          {/* rulebook + blue pencil + green correction check */}
          <div
            style={{
              position: 'absolute',
              right: 16,
              top: 15,
              width: 166,
              height: 136,
              borderRadius: 20,
              backgroundColor: '#F6F3EC',
              border: '2px solid rgba(255,255,255,0.24)',
            }}
          >
            <div style={{position: 'absolute', left: 6, top: 8}}>
              <RulebookGlyph size={108} />
            </div>
            <PencilSimple
              size={42}
              weight="fill"
              color={COLORS.accent}
              style={{
                position: 'absolute',
                right: 6,
                top: 58,
                transform: 'rotate(-32deg)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 24,
                bottom: 12,
                width: 120,
                height: 6,
                borderRadius: 3,
                backgroundColor: COLORS.accent,
                transformOrigin: 'left center',
                transform: `scaleX(${underlineP})`,
                opacity: underlineP > 0 ? 1 : 0,
              }}
            />
            <span
              style={{
                position: 'absolute',
                right: -4,
                top: -8,
                width: 42,
                height: 42,
                borderRadius: 21,
                backgroundColor: COLORS.pass,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: frame >= cRulebook + 1 ? Math.min(1, checkPop * 2.4) : 0,
                transform: `scale(${0.6 + 0.4 * checkPop})`,
                boxShadow: '0 6px 12px rgba(0,0,0,0.25)',
              }}
            >
              <CheckCircle size={26} weight="fill" color="#FFFFFF" />
            </span>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
