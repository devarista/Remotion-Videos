import type {FC} from 'react';
import type {Icon} from '@phosphor-icons/react';
import {
  CheckCircle,
  Flask,
  ListChecks,
  Lock,
  ShieldWarning,
  Warning,
  XCircle,
} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  easeProgress,
  enterAt,
  hit,
  riseStyle,
  springPop,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

interface CaveatProps {
  icon: Icon;
  title: string;
  sub: string;
  tone: 'red' | 'blue' | 'ink';
  opacity: number;
  translate: number;
  scale?: number;
}

const CAVEAT_TONE = {
  red: {
    bg: COLORS.errorSoft,
    border: 'rgba(239,68,68,0.40)',
    iconBg: COLORS.error,
    iconFg: '#FFFFFF',
    title: '#D92D2D',
    sub: '#B42323',
  },
  blue: {
    bg: COLORS.accentSoft,
    border: 'rgba(47,91,255,0.28)',
    iconBg: COLORS.accent,
    iconFg: '#FFFFFF',
    title: COLORS.ink,
    sub: COLORS.accent,
  },
  ink: {
    bg: '#FAF9F5',
    border: 'rgba(13,15,20,0.24)',
    iconBg: COLORS.ink,
    iconFg: '#FFFFFF',
    title: COLORS.ink,
    sub: COLORS.secondary,
  },
} as const;

const CaveatCard: FC<CaveatProps> = ({
  icon: Glyph,
  title,
  sub,
  tone,
  opacity,
  translate,
  scale = 1,
}) => {
  const t = CAVEAT_TONE[tone];
  return (
    <div
      style={{
        width: 381,
        height: 92,
        boxSizing: 'border-box',
        borderRadius: 20,
        backgroundColor: t.bg,
        border: `2px solid ${t.border}`,
        padding: '10px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        opacity,
        transform: `translateY(${translate}px) scale(${scale})`,
      }}
    >
      <span
        style={{
          width: 42,
          height: 42,
          borderRadius: 12,
          backgroundColor: t.iconBg,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <Glyph size={25} weight="fill" color={t.iconFg} />
      </span>
      <div style={{minWidth: 0}}>
        <div
          style={{
            fontFamily: headingFontFamily,
            fontSize: 27,
            fontWeight: 700,
            letterSpacing: '-0.015em',
            lineHeight: 1.05,
            color: t.title,
            whiteSpace: 'nowrap',
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 5,
            fontFamily: monoFontFamily,
            fontSize: 21,
            fontWeight: 600,
            lineHeight: 1,
            color: t.sub,
            whiteSpace: 'nowrap',
          }}
        >
          {sub}
        </div>
      </div>
    </div>
  );
};

/**
 * PAYOFF — "Rattle doesn't kill unit tests. It's an unmaintained research
 * preview, not security audited. It proves code matches the blueprint, not
 * that the blueprint is right."
 *
 * Top banner: unit_tests still standing (blue/neutral). 2×2 caveat grid:
 * research preview (neutral blue), unmaintained + not security audited (red),
 * trusted frontend — assumed correct (ink caveat). Final card: green check
 * `code matches the blueprint` + red `not that the blueprint is right` with
 * a red underline drawn on "right".
 */
export const PayoffScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const c0 = cue('payoff', 0); // "Rattle"
  const cDoesnt = cue('payoff', 1); // "doesn't"
  const cTests = cue('payoff', 4); // "tests"
  const cUnmaintained = cue('payoff', 7); // "unmaintained"
  const cResearch = cue('payoff', 8); // "research"
  const cPreview = cue('payoff', 9); // "preview"
  const cNot = cue('payoff', 10); // "not"
  const cAudited = cue('payoff', 12); // "audited"
  const cIt = cue('payoff', 13); // "It"
  const cMatches = cue('payoff', 16); // "matches"
  const cNot2 = cue('payoff', 19); // "not"
  const cRight = cue('payoff', 24); // "right"

  const shellIn = enterAt(frame, c0, 14);
  const bannerIn = enterAt(frame, cDoesnt, 12);
  const bannerPulse = hit(frame, cTests, 9, 0.6);

  const unmaintainedIn = enterAt(frame, cUnmaintained, 11);
  const researchIn = enterAt(frame, cResearch, 11);
  const notIn = enterAt(frame, cNot, 11);
  const trustedIn = enterAt(frame, cNot + 6, 11);
  const auditedPulse = hit(frame, cAudited, 8, 0.55);

  const payoffIn = enterAt(frame, cIt, 12);
  const stepIn = enterAt(frame, cIt + 2, 10);
  const matchPop = springPop(frame, fps, cMatches, 11, 235, 0.6);
  const limitIn = enterAt(frame, cNot2, 11);
  const underlineP = easeProgress(frame, cRight, 16);
  const rightPulse = hit(frame, cRight, 8, 0.55);

  const buddyHop =
    -5 * hit(frame, cDoesnt + 2, 8, 0.55) -
    6 * hit(frame, cRight + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cRight, 6, 8, 0.85);

  return (
    <Layout beatIndex={5}>
      <SceneCard
        title="the catch"
        reveal={[
          {at: cDoesnt, bottom: 106},
          {at: cUnmaintained, bottom: 214},
          {at: cNot, bottom: 316},
          {at: cIt, bottom: 472},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* unit tests still standing */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 20,
            width: 782,
            height: 86,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '0 18px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            ...riseStyle(bannerIn, 14),
          }}
        >
          <IconBadge icon={ListChecks} tone="softAccent" size={50} />
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 37,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: COLORS.ink,
              lineHeight: 1,
            }}
          >
            unit tests
          </span>
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 22,
              fontWeight: 600,
              color: COLORS.secondary,
              lineHeight: 1,
            }}
          >
            3 sample cases
          </span>
          <span
            style={{
              marginLeft: 'auto',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              height: 42,
              padding: '0 15px',
              borderRadius: 12,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.30)',
              fontFamily: monoFontFamily,
              fontSize: 23,
              fontWeight: 700,
              color: COLORS.accent,
              whiteSpace: 'nowrap',
              transform: `scale(${1 + 0.06 * bannerPulse})`,
            }}
          >
            <CheckCircle size={22} weight="fill" color={COLORS.accent} />
            still standing
          </span>
        </div>

        {/* caveat row 1: unmaintained (red) + research preview (neutral) */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 122,
            width: 782,
            height: 92,
            display: 'flex',
            gap: 20,
          }}
        >
          <CaveatCard
            icon={Warning}
            title="unmaintained"
            sub="not maintained"
            tone="red"
            opacity={unmaintainedIn}
            translate={(1 - unmaintainedIn) * 14}
          />
          <CaveatCard
            icon={Flask}
            title="research preview"
            sub="experimental"
            tone="blue"
            opacity={researchIn}
            translate={(1 - researchIn) * 14}
            scale={1 + 0.04 * hit(frame, cPreview, 8, 0.55)}
          />
        </div>

        {/* caveat row 2: not security audited (red) + trusted frontend (ink caveat) */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 224,
            width: 782,
            height: 92,
            display: 'flex',
            gap: 20,
          }}
        >
          <CaveatCard
            icon={ShieldWarning}
            title="not security audited"
            sub="repo warning"
            tone="red"
            opacity={notIn}
            translate={(1 - notIn) * 14}
            scale={1 + 0.04 * auditedPulse}
          />
          <CaveatCard
            icon={Lock}
            title="trusted frontend"
            sub="assumed correct"
            tone="ink"
            opacity={trustedIn}
            translate={(1 - trustedIn) * 14}
          />
        </div>

        {/* payoff: code matches blueprint ✓ / not that the blueprint is right */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 332,
            width: 782,
            height: 140,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '14px 18px',
            ...riseStyle(payoffIn, 16),
          }}
        >
          {/* line 1 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              height: 46,
              ...riseStyle(stepIn, 10),
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                opacity: frame >= cMatches ? Math.min(1, matchPop * 2.4) : 0,
                transform: `scale(${0.6 + 0.4 * matchPop})`,
              }}
            >
              <CheckCircle size={34} weight="fill" color={COLORS.pass} />
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 34,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: COLORS.ink,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              code matches the blueprint
            </span>
          </div>

          {/* line 2 */}
          <div
            style={{
              position: 'relative',
              marginTop: 10,
              height: 52,
              ...riseStyle(limitIn, 10),
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                height: 42,
              }}
            >
              <XCircle size={34} weight="fill" color={COLORS.error} />
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 34,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: '#D92D2D',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  transform: `scale(${1 + 0.025 * rightPulse})`,
                  transformOrigin: 'left center',
                }}
              >
                not that the blueprint is right
              </span>
            </div>
            <div
              style={{
                position: 'absolute',
                left: 44,
                bottom: 0,
                width: 592,
                height: 5,
                borderRadius: 3,
                backgroundColor: COLORS.error,
                transformOrigin: 'left center',
                transform: `scaleX(${underlineP})`,
                opacity: underlineP > 0 ? 1 : 0,
              }}
            />
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
