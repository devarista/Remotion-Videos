import type {FC} from 'react';
import {FileText, Heart, Warning} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  enterAt,
  hit,
  riseStyle,
  springPop,
  tween,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {FerrisTile, RattleBadge} from '../illustrations';

/**
 * HOOK — "Everyone says Rattle killed Rust. Anthropic's own README says
 * don't ship it."
 * X-style hype post ("RUST IS DEAD.") enters on "Everyone says", dims when
 * the README document card takes over on "Anthropic's own README", and the
 * red DO NOT USE IN PRODUCTION strip slams in on "don't ship it".
 */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cEveryone = cue('hook', 0); // "Everyone"
  const cRattle = cue('hook', 2); // "Rattle"
  const cKilled = cue('hook', 3); // "killed"
  const cRust = cue('hook', 4); // "Rust."
  const cAnthropic = cue('hook', 5); // "Anthropic's"
  const cReadme = cue('hook', 7); // "README"
  const cDont = cue('hook', 9); // "don't"
  const cShip = cue('hook', 10); // "ship"
  const cIt = cue('hook', 11); // "it."

  const shellIn = enterAt(frame, cEveryone, 14);
  const postIn = enterAt(frame, cEveryone, 12);
  const rattlePop = springPop(frame, fps, cRattle, 11, 235, 0.65);
  const claimPop = springPop(frame, fps, cKilled, 11, 235, 0.65);
  const claimPulse = hit(frame, cRust, 8, 0.55);
  const dimP = tween(frame, cAnthropic, 10, 0, 1);
  const readmeIn = enterAt(frame, cAnthropic, 12);
  const quoteIn = enterAt(frame, cReadme, 10);
  const warnPop = springPop(frame, fps, cDont, 10, 240, 0.65);
  const warnIn = tween(frame, cDont, 8, 0, 1);
  const warnPulse = hit(frame, cShip, 7, 0.55);
  const warnSettle = hit(frame, cIt, 7, 0.55);

  const buddyHop =
    -5 * hit(frame, cRust + 1, 8, 0.55) - 6 * hit(frame, cDont + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cDont, 6, 8, 0.85);

  return (
    <Layout beatIndex={0}>
      <SceneCard
        title="rattle · repo"
        reveal={[
          {at: cEveryone, bottom: 168},
          {at: cAnthropic, bottom: 384},
          {at: cDont, bottom: 448},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — hype post card */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 150,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '12px 18px',
            opacity:
              postIn * (1 - 0.45 * dimP),
            transform: `translateY(${(1 - postIn) * 16}px)`,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <RattleBadge size={48} />
            <div>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 27,
                  fontWeight: 700,
                  letterSpacing: '-0.015em',
                  lineHeight: 1.05,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                dev feed
                <span
                  style={{
                    marginLeft: 10,
                    fontFamily: monoFontFamily,
                    fontSize: 24,
                    fontWeight: 600,
                    color: COLORS.secondary,
                  }}
                >
                  @devfeed · now
                </span>
              </div>
              <div
                style={{
                  marginTop: 3,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 600,
                  lineHeight: 1,
                  color: COLORS.secondary,
                  whiteSpace: 'nowrap',
                }}
              >
                reacting to Rattle's launch
              </div>
            </div>
            <div
              style={{
                marginLeft: 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '7px 12px',
                borderRadius: 12,
                backgroundColor: '#FFFFFF',
                border: `1.5px solid ${COLORS.cardBorder}`,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
                transform: `scale(${0.94 + 0.06 * rattlePop})`,
              }}
            >
              <Heart size={24} weight="fill" color={COLORS.secondary} />
              5.1K
            </div>
          </div>
          <div
            style={{
              marginTop: 8,
              display: 'flex',
              alignItems: 'baseline',
              gap: 12,
              transform: `scale(${
                0.94 + 0.06 * claimPop + 0.025 * claimPulse
              })`,
              transformOrigin: 'left center',
            }}
          >
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 52,
                fontWeight: 700,
                letterSpacing: '-0.035em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              “RUST IS DEAD.”
            </span>
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              #1 trending claim
            </span>
          </div>
        </div>

        {/* 2 — README document card */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 184,
            width: 782,
            height: 264,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${COLORS.cardBorder}`,
            boxShadow: '0 8px 20px rgba(13,15,20,0.05)',
            ...riseStyle(readmeIn, 18),
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '14px 18px 0',
            }}
          >
            <IconBadge
              icon={FileText}
              tone="softAccent"
              size={42}
              radius={12}
            />
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 26,
                fontWeight: 700,
                color: COLORS.ink,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              anthropics/rattle
              <span style={{color: COLORS.secondary, fontWeight: 600}}>
                {' '}
                / README.md
              </span>
            </span>
            <FerrisTile size={40} style={{marginLeft: 'auto'}} />
          </div>

          <div style={{padding: '12px 18px 0'}}>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 48,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
                opacity: quoteIn,
                transform: `translateY(${(1 - quoteIn) * 10}px)`,
              }}
            >
              Research preview.
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: headingFontFamily,
                fontSize: 28,
                fontWeight: 600,
                letterSpacing: '-0.01em',
                lineHeight: 1.1,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
                opacity: quoteIn,
                transform: `translateY(${(1 - quoteIn) * 8}px)`,
              }}
            >
              Not maintained and not accepting contributions.
            </div>
          </div>

          {/* warning strip revealed as the card grows on "don't ship it" */}
          <div
            style={{
              position: 'absolute',
              left: 16,
              right: 16,
              bottom: 14,
              height: 64,
              borderRadius: 16,
              backgroundColor: COLORS.errorSoft,
              border: '2px solid rgba(239,68,68,0.44)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '0 16px',
              opacity: warnIn,
              transform: `scale(${
                (0.9 + 0.1 * warnPop) * (1 + 0.015 * warnPulse)
              })`,
              transformOrigin: 'center center',
            }}
          >
            <span
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                backgroundColor: COLORS.error,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                transform: `scale(${1 + 0.06 * warnSettle})`,
              }}
            >
              <Warning size={24} weight="fill" color="#FFFFFF" />
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 33,
                fontWeight: 700,
                letterSpacing: '-0.015em',
                lineHeight: 1,
                color: '#D92D2D',
                whiteSpace: 'nowrap',
              }}
            >
              DO NOT USE IN PRODUCTION
            </span>
            <span
              style={{
                marginLeft: 'auto',
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: '#D92D2D',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              README
            </span>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
