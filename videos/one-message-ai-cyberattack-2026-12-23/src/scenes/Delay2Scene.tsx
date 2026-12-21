import type {FC} from 'react';
import {CheckCircle, ShieldCheck, Warning} from '@phosphor-icons/react';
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

/**
 * DELAY 2 — "Nadella backs him. Companies had a week to test a patch. Now
 * they may have minutes. One flaw is all an attacker needs. Defenders must
 * fix every one."
 * Timer card: 1 WEEK strikes through to MINUTES on "minutes". Below: one red
 * flaw dot vs a grid of green-blue fix dots that light on "fix every one".
 * Blue = neutral UI/timer; red = minutes/flaw; green = fixes.
 */
export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cNadella = cue('delay2', 0); // "Nadella"
  const cBacks = cue('delay2', 1); // "backs"
  const cCompanies = cue('delay2', 3); // "Companies"
  const cHad = cue('delay2', 4); // "had"
  const cWeek = cue('delay2', 6); // "week"
  const cTo = cue('delay2', 7); // "to"
  const cTest = cue('delay2', 8); // "test"
  const cPatch = cue('delay2', 10); // "patch."
  const cNow = cue('delay2', 11); // "Now"
  const cThey = cue('delay2', 12); // "they"
  const cMay = cue('delay2', 13); // "may"
  const cHave = cue('delay2', 14); // "have"
  const cMinutes = cue('delay2', 15); // "minutes."
  const cOne = cue('delay2', 16); // "One"
  const cFlaw = cue('delay2', 17); // "flaw"
  const cIs = cue('delay2', 18); // "is"
  const cAll = cue('delay2', 19); // "all"
  const cAttacker = cue('delay2', 21); // "attacker"
  const cDefenders = cue('delay2', 23); // "Defenders"
  const cMust = cue('delay2', 24); // "must"
  const cFix = cue('delay2', 25); // "fix"
  const cEvery = cue('delay2', 26); // "every"
  const cOne2 = cue('delay2', 27); // "one."

  const shellIn = enterAt(frame, cNadella, 14);
  const timerIn = enterAt(frame, cCompanies, 12);
  const weekIn = enterAt(frame, cHad, 10);
  const weekPop = springPop(frame, fps, cWeek, 11, 235, 0.65);
  const testIn = enterAt(frame, cTest, 10);
  const minutesIn = enterAt(frame, cNow, 10);
  const minutesPop = springPop(frame, fps, cMinutes, 11, 240, 0.65);
  const minutesPulse = hit(frame, cMinutes, 8, 0.55);
  const weekStrike = easeProgress(frame, cMinutes, 14);
  // Timeline bar: full width at "test a patch" (cTest), compresses to a ~6%
  // red sliver across the "Now ... minutes" stretch (cNow -> cMinutes).
  const barCompress = tween(frame, cPatch, Math.max(6, cMinutes - cPatch), 0, 1);
  const barWidth = 1 - 0.94 * barCompress;
  const flawIn = enterAt(frame, cOne, 10);
  const flawPop = springPop(frame, fps, cFlaw, 11, 240, 0.65);
  const flawPulse = hit(frame, cAttacker, 7, 0.55);
  const fixIn = enterAt(frame, cDefenders, 10);
  const fixPop = springPop(frame, fps, cFix, 11, 235, 0.65);
  const everyPulse = hit(frame, cEvery, 7, 0.55);
  const onePulse = hit(frame, cOne2, 7, 0.55);

  const timerBg = interpolateColors(tween(frame, cNow, 8, 0, 1), [0, 1], [
    '#FFFFFF',
    COLORS.errorSoft,
  ]);

  const buddyHop =
    -5 * hit(frame, cMinutes + 1, 8, 0.55) -
    5 * hit(frame, cFlaw + 1, 8, 0.55) -
    5 * hit(frame, cEvery + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cMinutes, 6, 8, 0.85);

  const FIX_DOTS = 8;

  return (
    <Layout beatIndex={2}>
      <SceneCard
        title="patch window"
        reveal={[
          {at: cCompanies, bottom: 550},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* timer card: 1 WEEK -> MINUTES */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 286,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: timerBg,
            border: `2px solid ${interpolateColors(tween(frame, cNow, 8, 0, 1), [0, 1], [COLORS.cardBorder, 'rgba(239,68,68,0.44)'])}`,
            padding: '16px 20px',
            overflow: 'hidden',
            opacity: timerIn,
            transform: `translateY(${(1 - timerIn) * 14}px)`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              height: 32,
            }}
          >
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1.2,
                color: COLORS.accent,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              TEST WINDOW
            </span>
            <span
              style={{
                marginLeft: 'auto',
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.secondary,
                lineHeight: 1,
                whiteSpace: 'nowrap',
                opacity: testIn,
              }}
            >
              test a patch
            </span>
          </div>

          <div
            style={{
              position: 'relative',
              marginTop: 28,
              display: 'flex',
              alignItems: 'baseline',
              gap: 18,
              opacity: weekIn,
            }}
          >
            <span
              style={{
                position: 'relative',
                fontFamily: headingFontFamily,
                fontSize: 92,
                fontWeight: 700,
                letterSpacing: '-0.04em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
                transform: `scale(${0.94 + 0.06 * weekPop})`,
                transformOrigin: 'left bottom',
              }}
            >
              1 WEEK
              <span
                style={{
                  position: 'absolute',
                  left: -4,
                  top: '52%',
                  width: 320,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: COLORS.error,
                  transformOrigin: 'left center',
                  transform: `scaleX(${weekStrike}) rotate(-2deg)`,
                  opacity: weekStrike > 0 ? 1 : 0,
                }}
              />
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 64,
                fontWeight: 700,
                color: interpolateColors(tween(frame, cMinutes, 8, 0, 1), [0, 1], [
                  COLORS.secondary,
                  COLORS.error,
                ]),
                lineHeight: 1,
                whiteSpace: 'nowrap',
                transform: `scale(${(0.92 + 0.08 * minutesPop) * (1 + 0.03 * minutesPulse)})`,
                transformOrigin: 'left bottom',
              }}
            >
              minutes
            </span>
            <span
              style={{
                marginLeft: 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                height: 40,
                padding: '0 12px',
                borderRadius: 12,
                backgroundColor: COLORS.error,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: '#FFFFFF',
                lineHeight: 1,
                whiteSpace: 'nowrap',
                opacity: enterAt(frame, cMinutes, 8),
                transform: `scale(${0.9 + 0.1 * minutesPop})`,
                transformOrigin: 'center center',
              }}
            >
              <Warning size={19} weight="fill" color="#FFFFFF" />
              NOW
            </span>
          </div>

          {/* compressing timeline bar: test window shrinks as minutes land */}
          <div
            style={{
              marginTop: 20,
              height: 16,
              borderRadius: 8,
              backgroundColor: '#F0EDE6',
              overflow: 'hidden',
              opacity: testIn,
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 8,
                background: `linear-gradient(90deg, #3b82f6 0%, #3b82f6 62%, #ef4444 100%)`,
                transformOrigin: 'left center',
                transform: `scaleX(${barWidth})`,
              }}
            />
          </div>
          <div
            style={{
              marginTop: 10,
              display: 'flex',
              alignItems: 'baseline',
              gap: 14,
            }}
          >
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: '-0.015em',
                color: COLORS.secondary,
                lineHeight: 1,
                whiteSpace: 'nowrap',
                opacity: enterAt(frame, cNow, 8),
              }}
            >
              had a week. now minutes.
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
                opacity: barCompress,
              }}
            >
              window closing
            </span>
          </div>
        </div>

        {/* flaw vs fixes */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 318,
            width: 782,
            height: 230,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '14px 18px',
            display: 'flex',
            gap: 16,
            opacity: flawIn,
            transform: `translateY(${(1 - flawIn) * 12}px)`,
          }}
        >
          {/* one red flaw */}
          <div
            style={{
              width: 300,
              height: 196,
              flexShrink: 0,
              boxSizing: 'border-box',
              borderRadius: 20,
              backgroundColor: COLORS.errorSoft,
              border: '2px solid rgba(239,68,68,0.40)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              transform: `scale(${(0.94 + 0.06 * flawPop) * (1 + 0.03 * flawPulse)})`,
              transformOrigin: 'center center',
            }}
          >
            <span
              style={{
                width: 72,
                height: 72,
                borderRadius: 36,
                backgroundColor: COLORS.error,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: headingFontFamily,
                fontSize: 44,
                fontWeight: 700,
                color: '#FFFFFF',
                lineHeight: 1,
              }}
            >
              1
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
              one flaw
            </span>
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
              attacker needs this
            </span>
          </div>

          {/* every fix */}
          <div
            style={{
              flex: 1,
              height: 196,
              boxSizing: 'border-box',
              borderRadius: 20,
              backgroundColor: COLORS.passSoft,
              border: '2px solid rgba(24,180,107,0.34)',
              padding: '12px 14px',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              opacity: fixIn,
              transform: `translateY(${(1 - fixIn) * 12}px) scale(${0.96 + 0.04 * fixPop})`,
              transformOrigin: 'center center',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                height: 36,
              }}
            >
              <CheckCircle size={26} weight="fill" color="#0E8A54" />
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 32,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: '#0E8A54',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  transform: `scale(${1 + 0.03 * everyPulse + 0.03 * onePulse})`,
                  transformOrigin: 'left center',
                }}
              >
                fix every one
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 8,
              }}
            >
              {Array.from({length: FIX_DOTS}).map((_, i) => {
                const on = enterAt(frame, cFix + i * 3, 8);
                return (
                  <span
                    key={i}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: '#10b981',
                      border: '2px solid #059669',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      opacity: on,
                      transform: `scale(${0.6 + 0.4 * on})`,
                    }}
                  >
                    <ShieldCheck size={20} weight="fill" color="#FFFFFF" />
                  </span>
                );
              })}
            </div>
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 22,
                fontWeight: 700,
                color: '#0E8A54',
                lineHeight: 1,
                whiteSpace: 'nowrap',
                opacity: enterAt(frame, cOne2, 8),
              }}
            >
              defenders: all of them
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
