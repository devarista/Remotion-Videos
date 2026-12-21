import type {FC} from 'react';
import {ArrowRight, Warning} from '@phosphor-icons/react';
import {interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {DoodleCircle} from '../../../../src/shared/components/Doodle';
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
import {FlameMatchGlyph, HearthGlyph} from '../illustrations';

/**
 * PAYOFF — "Fire took centuries of hearths and fire codes. AI gives no such
 * time. Build the hearths while the fire is burning, or attackers keep the edge."
 * Hearth vs flame-match: the fireplace gains heat (centuries -> hearths/fire
 * codes) then a burning match lands beside it on "while the fire is burning";
 * the red warning strip "attackers keep the edge" slams on `edge`. Blue =
 * neutral labels; rust/orange = hearth/flame hero; red = warning strip only.
 */
export const PayoffScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cFire = cue('payoff', 0); // "Fire"
  const cTook = cue('payoff', 1); // "took"
  const cCenturies = cue('payoff', 2); // "centuries"
  const cOf = cue('payoff', 3); // "of"
  const cHearths = cue('payoff', 4); // "hearths"
  const cAnd = cue('payoff', 5); // "and"
  const cFire2 = cue('payoff', 6); // "fire"
  const cCodes = cue('payoff', 7); // "codes."
  const cAi = cue('payoff', 8); // "AI"
  const cGives = cue('payoff', 9); // "gives"
  const cNo = cue('payoff', 10); // "no"
  const cSuch = cue('payoff', 11); // "such"
  const cTime = cue('payoff', 12); // "time."
  const cBuild = cue('payoff', 13); // "Build"
  const cThe = cue('payoff', 14); // "the"
  const cHearths2 = cue('payoff', 15); // "hearths"
  const cWhile = cue('payoff', 16); // "while"
  const cThe2 = cue('payoff', 17); // "the"
  const cFire3 = cue('payoff', 18); // "fire"
  const cIs = cue('payoff', 19); // "is"
  const cBurning = cue('payoff', 20); // "burning,"
  const cOr = cue('payoff', 21); // "or"
  const cAttackers = cue('payoff', 22); // "attackers"
  const cKeep = cue('payoff', 23); // "keep"
  const cEdge = cue('payoff', 25); // "edge."

  const shellIn = enterAt(frame, cFire, 14);
  const hearthIn = enterAt(frame, cFire, 12);
  const centuriesIn = enterAt(frame, cCenturies, 10);
  const centuriesPop = springPop(frame, fps, cCenturies, 11, 235, 0.65);
  const codesIn = enterAt(frame, cAnd, 10);
  const codesPop = springPop(frame, fps, cCodes, 11, 235, 0.65);
  const heat = tween(frame, cCodes, 30, 0, 1);
  const noTimeIn = enterAt(frame, cAi, 10);
  const noTimeTone = tween(frame, cNo, 8, 0, 1);
  const noTimePulse = hit(frame, cTime, 8, 0.55);
  const buildIn = enterAt(frame, cBuild, 12);
  const buildPop = springPop(frame, fps, cBuild, 11, 235, 0.65);
  const hearths2In = enterAt(frame, cHearths2, 10);
  const whileIn = enterAt(frame, cWhile, 10);
  const matchIn = enterAt(frame, cBurning, 12);
  const matchPop = springPop(frame, fps, cBurning, 11, 240, 0.65);
  const warningIn = enterAt(frame, cAttackers, 10);
  const warningPop = springPop(frame, fps, cEdge, 11, 240, 0.65);
  const warningPulse = hit(frame, cEdge, 8, 0.55);
  const ringP = easeProgress(frame, cHearths2, 22);

  const noTimeColor = interpolateColors(noTimeTone, [0, 1], [
    COLORS.secondary,
    '#D92D2D',
  ]);

  const buddyHop =
    -5 * hit(frame, cBurning + 1, 8, 0.55) - 6 * hit(frame, cEdge + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cEdge, 6, 8, 0.85);

  return (
    <Layout beatIndex={5}>
      <SceneCard
        title="hearths vs fire"
        reveal={[
          {at: cFire, bottom: 300},
          {at: cAi, bottom: 398},
          {at: cBuild, bottom: 528},
          {at: cAttackers, bottom: 628},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* hearth left, match right */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 264,
            display: 'flex',
            gap: 18,
            alignItems: 'flex-start',
          }}
        >
          <div
            style={{
              width: 260,
              height: 260,
              flexShrink: 0,
              borderRadius: 26,
              backgroundColor: '#FFFFFF',
              border: `2px solid ${COLORS.cardBorder}`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
              opacity: hearthIn,
              transform: `translateY(${(1 - hearthIn) * 12}px) scale(${0.96 + 0.04 * hearthIn})`,
              transformOrigin: 'center center',
            }}
          >
            <HearthGlyph width={210} heat={heat} />
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 22,
                fontWeight: 700,
                color: COLORS.secondary,
                lineHeight: 1,
                whiteSpace: 'nowrap',
                opacity: centuriesIn,
                transform: `scale(${0.94 + 0.06 * centuriesPop})`,
                transformOrigin: 'center center',
              }}
            >
              centuries to build
            </span>
          </div>

          <div
            style={{
              flex: 1,
              height: 260,
              boxSizing: 'border-box',
              borderRadius: 26,
              backgroundColor: '#FFFFFF',
              border: `2px solid ${interpolateColors(noTimeTone, [0, 1], [COLORS.cardBorder, 'rgba(239,68,68,0.44)'])}`,
              padding: '16px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              opacity: codesIn,
              transform: `translateY(${(1 - codesIn) * 12}px)`,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                height: 40,
              }}
            >
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 34,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: COLORS.ink,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  transform: `scale(${0.94 + 0.06 * codesPop})`,
                  transformOrigin: 'left center',
                }}
              >
                hearths + fire codes
              </span>
            </div>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: '-0.015em',
                color: noTimeColor,
                lineHeight: 1.15,
                opacity: noTimeIn,
                transform: `scale(${1 + 0.03 * noTimePulse})`,
                transformOrigin: 'left center',
              }}
            >
              AI gives no such time.
            </div>
            <div
              style={{
                marginTop: 'auto',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                opacity: noTimeTone,
              }}
            >
              <ArrowRight size={24} weight="bold" color="#D92D2D" />
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 22,
                  fontWeight: 700,
                  color: '#D92D2D',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                no centuries this time
              </span>
            </div>
          </div>
        </div>

        {/* build strip (compact) + warning strip below as its own block */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 298,
            width: 782,
            height: 216,
            boxSizing: 'border-box',
            borderRadius: 26,
            backgroundColor: COLORS.ink,
            border: '2px solid #232836',
            padding: '18px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            opacity: buildIn,
            transform: `translateY(${(1 - buildIn) * 14}px)`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              height: 58,
            }}
          >
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 46,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1,
                color: '#FFFFFF',
                whiteSpace: 'nowrap',
                transform: `scale(${0.95 + 0.05 * buildPop})`,
                transformOrigin: 'left center',
              }}
            >
              Build the hearths
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 34,
                fontWeight: 700,
                color: COLORS.rustBright,
                lineHeight: 1,
                whiteSpace: 'nowrap',
                opacity: whileIn,
              }}
            >
              while fire burns
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              flex: 1,
              alignSelf: 'stretch',
            }}
          >
            {/* circled "hearths" token reuses the build word */}
            <span
              style={{
                position: 'relative',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 96,
                padding: '0 34px',
                opacity: hearths2In,
                transform: `scale(${0.94 + 0.06 * hearths2In})`,
                transformOrigin: 'left center',
              }}
            >
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 40,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                hearths
              </span>
              <DoodleCircle
                progress={ringP > 0 ? 1 : 0}
                width={220}
                height={128}
                color={COLORS.accentBright}
                rotate={-2}
                style={{position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -54%)'}}
              />
            </span>

            {/* burning match */}
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'flex-end',
                opacity: matchIn,
                transform: `translateY(${(1 - matchIn) * 10}px) rotate(${wiggle(frame, cBurning, 4, 8, 0.9)}deg) scale(${0.94 + 0.06 * matchPop})`,
                transformOrigin: 'bottom center',
              }}
            >
              <FlameMatchGlyph width={92} />
            </span>
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.rustBright,
                lineHeight: 1.15,
                whiteSpace: 'nowrap',
                opacity: matchIn,
              }}
            >
              fire already
              <br />
              burning
            </span>
          </div>

        </div>

        {/* warning strip — its own block growing with the card (no dead slab) */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 530,
            width: 782,
            height: 84,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: COLORS.error,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '0 20px',
            opacity: warningIn,
            transform: `translateY(${(1 - warningIn) * 10}px) scale(${
              (0.95 + 0.05 * warningPop) * (1 + 0.02 * warningPulse)
            })`,
            transformOrigin: 'left center',
          }}
        >
          <Warning size={32} weight="fill" color="#FFFFFF" />
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 36,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            or attackers keep the edge
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
