import type {FC} from 'react';
import {
  ArrowRight,
  Bug,
  CheckCircle,
  Question,
  ShieldCheck,
} from '@phosphor-icons/react';
import {interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  EASE_OUT,
  enterAt,
  hit,
  riseStyle,
  springPop,
  tween,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

const CHIPS = [0, 1, 2, 3, 4, 5, 6];
const BASE_CHIPS = 3;

/**
 * REHOOK — "Four more bugs appeared the next day. None let bad code pass."
 * Two-column ledger: red bug counter rolls 3 → 7 as 4 new chips drop and the
 * DEC 19 date pops; the right column waits on a neutral "?" then flips green
 * on "None" to 0 BAD CODE PASSED (check locks on "pass"). Blue bottom tag:
 * ALL REJECTED GOOD CODE. Red = reported bugs; green = 0 bad code passed.
 */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cFour = cue('rehook', 0); // "Four"
  const cBugs = cue('rehook', 2); // "bugs"
  const cDay = cue('rehook', 6); // "day"
  const cNone = cue('rehook', 7); // "None"
  const cPass = cue('rehook', 11); // "pass"

  const shellIn = enterAt(frame, cFour, 14);
  const leftIn = enterAt(frame, cBugs, 12);
  const rightIn = enterAt(frame, cBugs + 6, 12);
  const countP = tween(frame, cDay, 16, 0, 1);
  const countShown = Math.round(3 + 4 * countP);
  const dayPulse = hit(frame, cDay, 8, 0.55);
  const greenP = tween(frame, cNone, 10, 0, 1);
  const zeroPop = springPop(frame, fps, cNone, 11, 235, 0.65);
  const safePop = springPop(frame, fps, cPass, 11, 235, 0.65);
  const tagIn = enterAt(frame, cPass, 11);
  const tagPop = springPop(frame, fps, cPass + 1, 11, 235, 0.65);

  const buddyHop = -5 * hit(frame, cDay + 2, 8, 0.55) - 6 * hit(frame, cPass + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cNone, 6, 8, 0.85);

  return (
    <Layout beatIndex={3}>
      <SceneCard
        title="the next day"
        reveal={[
          {at: cBugs, bottom: 312},
          {at: cPass, bottom: 390},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* left — bugs found, 3 -> 7 */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 20,
            width: 381,
            height: 292,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FFF8F8',
            border: '2px solid rgba(239,68,68,0.40)',
            padding: '16px 18px',
            ...riseStyle(leftIn, 18),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 8, height: 36}}>
            <span
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                backgroundColor: COLORS.error,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Bug size={20} weight="fill" color="#FFFFFF" />
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: COLORS.ink,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              BUGS FOUND
            </span>
            <span
              style={{
                marginLeft: 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                height: 34,
                padding: '0 10px',
                borderRadius: 9,
                backgroundColor: COLORS.accentSoft,
                border: '1.5px solid rgba(47,91,255,0.30)',
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
                transform: `scale(${1 + 0.06 * dayPulse})`,
              }}
            >
              DEC 19
            </span>
          </div>

          <div style={{display: 'flex', alignItems: 'center', marginTop: 4}}>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 114,
                fontWeight: 700,
                letterSpacing: '-0.045em',
                lineHeight: 0.95,
                color: COLORS.error,
                minWidth: 88,
                transform: `scale(${1 + 0.035 * dayPulse})`,
                transformOrigin: 'left center',
              }}
            >
              {countShown}
            </span>
            <div style={{marginLeft: 14}}>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 30,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.05,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                parser bugs
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 600,
                  lineHeight: 1,
                  color: COLORS.secondary,
                  whiteSpace: 'nowrap',
                }}
              >
                3 + 4 new
              </div>
            </div>
          </div>

          {/* 7 bug chips: 3 base + 4 new dropping in */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              marginTop: 12,
            }}
          >
            {CHIPS.map((i) => {
              const isBase = i < BASE_CHIPS;
              const at = cBugs + 8 + (i - BASE_CHIPS) * 4;
              const p = isBase
                ? 1
                : enterAt(frame, at, 10);
              const pop = isBase ? 1 : springPop(frame, fps, at, 11, 235, 0.65);
              return (
                <span
                  key={i}
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 9,
                    backgroundColor: isBase ? COLORS.errorSoft : COLORS.error,
                    border: isBase
                      ? '1.5px solid rgba(239,68,68,0.34)'
                      : `1.5px solid ${COLORS.error}`,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: isBase ? 1 : Math.min(1, p * 1.4),
                    transform: `translateY(${isBase ? 0 : (1 - p) * -16}px) scale(${
                      isBase ? 1 : 0.66 + 0.34 * pop
                    })`,
                    flexShrink: 0,
                  }}
                >
                  <Bug
                    size={16}
                    weight="fill"
                    color={isBase ? COLORS.error : '#FFFFFF'}
                  />
                </span>
              );
            })}
            <span
              style={{
                marginLeft: 4,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: '#D92D2D',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              +4 new
            </span>
          </div>
        </div>

        {/* right — bad code passed: neutral "?" then green 0 */}
        <div
          style={{
            position: 'absolute',
            left: 423,
            top: 20,
            width: 381,
            height: 292,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: interpolateColors(greenP, [0, 1], [
              '#FAF9F5',
              COLORS.passSoft,
            ]),
            border: `2px solid ${interpolateColors(greenP, [0, 1], [
              COLORS.cardBorder,
              'rgba(24,180,107,0.44)',
            ])}`,
            padding: '16px 18px',
            ...riseStyle(rightIn, 18),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 8, height: 36}}>
            <span
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                backgroundColor: interpolateColors(greenP, [0, 1], [
                  '#E9E5DD',
                  COLORS.pass,
                ]),
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <ShieldCheck
                size={21}
                weight="fill"
                color={interpolateColors(greenP, [0, 1], ['#6B7280', '#FFFFFF'])}
              />
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                color: interpolateColors(greenP, [0, 1], [
                  COLORS.ink,
                  '#0E8A54',
                ]),
                whiteSpace: 'nowrap',
              }}
            >
              BAD CODE PASSED
            </span>
          </div>

          {/* big ? -> 0 */}
          <div
            style={{
              position: 'relative',
              height: 124,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Question
              size={96}
              weight="bold"
              color={COLORS.secondary}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                opacity:
                  0.55 * (1 - tween(frame, cNone, 8, 0, 1, EASE_OUT)),
                transform: `translate(-50%, -50%) scale(${
                  1 - 0.08 * tween(frame, cNone, 8, 0, 1, EASE_OUT)
                })`,
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                fontFamily: headingFontFamily,
                fontSize: 124,
                fontWeight: 700,
                letterSpacing: '-0.04em',
                lineHeight: 1,
                color: COLORS.pass,
                opacity: frame >= cNone ? Math.min(1, zeroPop * 2.4) : 0,
                transform: `translate(-50%, -50%) scale(${0.68 + 0.32 * zeroPop})`,
              }}
            >
              0
            </span>
          </div>

          <div
            style={{
              marginTop: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              opacity: greenP,
            }}
          >
            <span
              style={{
                width: 38,
                height: 38,
                borderRadius: 19,
                backgroundColor: COLORS.pass,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                transform: `scale(${frame >= cPass ? 0.72 + 0.28 * safePop : 0.88})`,
              }}
            >
              <CheckCircle size={24} weight="fill" color="#FFFFFF" />
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: '-0.015em',
                color: '#0E8A54',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              none let through
            </span>
          </div>
        </div>

        {/* blue tag: all rejected good code */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 330,
            width: 782,
            height: 60,
            boxSizing: 'border-box',
            borderRadius: 18,
            backgroundColor: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.32)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            opacity: tagIn,
            transform: `translateY(${(1 - tagIn) * 12}px) scale(${
              0.95 + 0.05 * tagPop
            })`,
          }}
        >
          <ArrowRight size={28} weight="bold" color={COLORS.accent} />
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: COLORS.accent,
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            ALL REJECTED GOOD CODE
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
