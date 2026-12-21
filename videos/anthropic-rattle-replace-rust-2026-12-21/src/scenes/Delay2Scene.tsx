import type {FC} from 'react';
import {FileText, Star, XCircle} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  countUp,
  enterAt,
  fmtInt,
  hit,
  riseStyle,
  springPop,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {RattleBadge} from '../illustrations';

/**
 * DELAY 2 — "Rattle's repo has over 25,000 stars. The README opens:
 * research preview, not maintained, not accepting contributions."
 * Repo header → orange star counter rolls to 25,000+ → README panel opens
 * with "Research preview." and two red warning chips. Orange = hero star
 * stat; blue = neutral repo UI; red = not-maintained / not-accepting warnings.
 */
export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cRattles = cue('delay2', 0); // "Rattle's"
  const cOver = cue('delay2', 3); // "over"
  const c25k = cue('delay2', 4); // "25,000"
  const cStars = cue('delay2', 5); // "stars."
  const cThe = cue('delay2', 6); // "The"
  const cResearch = cue('delay2', 9); // "research"
  const cPreview = cue('delay2', 10); // "preview,"
  const cNot = cue('delay2', 11); // "not"
  const cMaintained = cue('delay2', 12); // "maintained,"
  const cNot2 = cue('delay2', 13); // "not"
  const cAccepting = cue('delay2', 14); // "accepting"
  const cContrib = cue('delay2', 15); // "contributions."

  const shellIn = enterAt(frame, cRattles, 14);
  const headerIn = enterAt(frame, cRattles, 12);
  const statIn = enterAt(frame, cOver, 11);
  const starCount = countUp(frame, c25k, 24, 25000);
  const starsPop = springPop(frame, fps, cStars, 11, 235, 0.65);
  const readmeIn = enterAt(frame, cThe, 12);
  const quoteIn = enterAt(frame, cResearch, 11);
  const quotePulse = hit(frame, cPreview, 8, 0.55);
  const chip1In = enterAt(frame, cNot, 10);
  const chip1Pop = springPop(frame, fps, cMaintained, 11, 235, 0.65);
  const chip2In = enterAt(frame, cNot2, 10);
  const chip2Pop = springPop(frame, fps, cAccepting, 11, 235, 0.65);
  const chip2Pulse = hit(frame, cContrib, 8, 0.55);

  const buddyHop =
    -5 * hit(frame, cStars + 1, 8, 0.55) - 5 * hit(frame, cAccepting + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cStars, 6, 8, 0.85);

  return (
    <Layout beatIndex={2}>
      <SceneCard
        title="github · anthropics/rattle"
        reveal={[
          {at: cRattles, bottom: 94},
          {at: c25k, bottom: 198},
          {at: cThe, bottom: 464},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — repo header strip */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 76,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${COLORS.cardBorder}`,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '0 16px',
            ...riseStyle(headerIn, 14),
          }}
        >
          <RattleBadge size={48} />
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 31,
              fontWeight: 700,
              color: COLORS.ink,
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            anthropics/rattle
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              height: 36,
              padding: '0 11px',
              borderRadius: 10,
              backgroundColor: COLORS.accentSoft,
              border: '1.5px solid rgba(47,91,255,0.28)',
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 700,
              color: COLORS.accent,
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            Public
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
            GitHub
          </span>
        </div>

        {/* 2 — orange hero star stat */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 104,
            width: 782,
            height: 94,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: '#FFF1EB',
            border: '2px solid rgba(232,69,28,0.32)',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '0 18px',
            opacity: statIn,
            transform: `translateY(${(1 - statIn) * 12}px)`,
          }}
        >
          <Star size={44} weight="fill" color={COLORS.rust} />
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: '-0.045em',
              lineHeight: 1,
              color: COLORS.rust,
              whiteSpace: 'nowrap',
              display: 'inline-block',
              transform: `scale(${0.94 + 0.06 * starsPop})`,
              transformOrigin: 'left center',
            }}
          >
            {fmtInt(
              frame >= cStars
                ? 25000
                : Math.min(25000, Math.round(starCount)),
            )}
            {frame >= cStars ? '+' : ''}
          </span>
          <span
            style={{
              marginTop: 12,
              fontFamily: headingFontFamily,
              fontSize: 35,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1,
              color: COLORS.ink,
              whiteSpace: 'nowrap',
            }}
          >
            stars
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
            repo page
          </span>
        </div>

        {/* 3 — README panel: first line + red warning chips */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 214,
            width: 782,
            height: 250,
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
              README.md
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
              first line
            </span>
          </div>

          <div
            style={{
              padding: '15px 18px 0',
              opacity: quoteIn,
              transform: `translateY(${(1 - quoteIn) * 10}px) scale(${
                1 + 0.02 * quotePulse
              })`,
              transformOrigin: 'left center',
            }}
          >
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 54,
                fontWeight: 700,
                letterSpacing: '-0.035em',
                lineHeight: 1.02,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              “Research preview.”
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '18px 18px 0',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                height: 54,
                padding: '0 15px',
                borderRadius: 16,
                backgroundColor: COLORS.errorSoft,
                border: '2px solid rgba(239,68,68,0.42)',
                opacity: chip1In,
                transform: `translateY(${(1 - chip1In) * 8}px) scale(${
                  0.88 + 0.12 * chip1Pop
                })`,
              }}
            >
              <XCircle size={25} weight="fill" color={COLORS.error} />
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 29,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  color: '#D92D2D',
                  whiteSpace: 'nowrap',
                }}
              >
                Not maintained
              </span>
            </div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                height: 54,
                padding: '0 15px',
                borderRadius: 16,
                backgroundColor: COLORS.errorSoft,
                border: '2px solid rgba(239,68,68,0.42)',
                opacity: chip2In,
                transform: `translateY(${(1 - chip2In) * 8}px) scale(${
                  (0.88 + 0.12 * chip2Pop) * (1 + 0.02 * chip2Pulse)
                })`,
              }}
            >
              <XCircle size={25} weight="fill" color={COLORS.error} />
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 29,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  color: '#D92D2D',
                  whiteSpace: 'nowrap',
                }}
              >
                Not accepting contributions
              </span>
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
