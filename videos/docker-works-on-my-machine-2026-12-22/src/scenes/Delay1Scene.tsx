import type {FC} from 'react';
import {
  ArrowClockwise,
  CheckCircle,
  Warning,
  XCircle,
} from '@phosphor-icons/react';
import {interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  countUp,
  easeProgress,
  enterAt,
  fmtInt,
  hit,
  riseStyle,
  springPop,
  tween,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

const BARS = [62, 70, 66, 78, 74, 84, 80, 90, 96];

/**
 * DELAY 1 — archetype: midnight-scenario — The 3 A.M. Scenario (House Style
 * v3.8, roll 2/11). "It's 3 a.m. Your laptop passes checkout. Staging returns
 * a 500 error on every request."
 * Window `3:00 a.m.`; bespoke phone mock (staging checkout monitor) with a
 * clock tile flipping to 3:00, a live requests counter + refresh spinner, a
 * laptop PASS row, and a staging row that turns into a red HTTP 500. The red
 * spike bar breaks the chart top on "every request".
 * Blue = neutral UI; orange = counter while normal; red = 500/spike only.
 */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cIts = cue('delay1', 0); // "It's"
  const cThree = cue('delay1', 1); // "3 a.m." (merged token 1 + 2)
  const cYour = cue('delay1', 3); // "Your"
  const cPasses = cue('delay1', 5); // "passes"
  const cCheckout = cue('delay1', 6); // "checkout."
  const cStaging = cue('delay1', 7); // "Staging"
  const cReturns = cue('delay1', 8); // "returns"
  const c500 = cue('delay1', 10); // "500"
  const cError = cue('delay1', 11); // "error"
  const cEvery = cue('delay1', 13); // "every"
  const cRequest = cue('delay1', 14); // "request."

  const shellIn = enterAt(frame, cIts, 14);
  const phoneIn = enterAt(frame, cIts, 12);
  const clockFlip = springPop(frame, fps, cThree, 14, 220, 0.6);
  const requestsIn = enterAt(frame, cYour + 4, 10);
  const requestsCount = countUp(frame, cYour, 22, 1284);
  const spinnerTurn = Math.max(0, frame - cYour) * 9;
  const passIn = enterAt(frame, cYour, 10);
  const passPop = springPop(frame, fps, cPasses, 11, 235, 0.65);
  const passPulse = hit(frame, cCheckout, 7, 0.55);
  const stagingTone = tween(frame, cStaging, 6, 0, 1);
  const stagingPop = springPop(frame, fps, cReturns, 11, 235, 0.65);
  const fivePop = springPop(frame, fps, c500, 11, 235, 0.65);
  const errorPulse = hit(frame, cError, 7, 0.55);
  const spikeTone = tween(frame, c500, 8, 0, 1);
  const spikeP = easeProgress(frame, cEvery, 12);
  const peakPulse = hit(frame, cRequest, 7, 0.55);

  const counterColor = interpolateColors(spikeTone, [0, 1], [
    COLORS.rust,
    COLORS.error,
  ]);
  const tileBg = interpolateColors(spikeTone, [0, 1], [
    COLORS.accentSoft,
    COLORS.errorSoft,
  ]);
  const tileBorder = interpolateColors(spikeTone, [0, 1], [
    'rgba(47,91,255,0.30)',
    'rgba(239,68,68,0.44)',
  ]);

  const buddyHop =
    -5 * hit(frame, c500 + 2, 8, 0.55) - 5 * hit(frame, cRequest + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, c500, 6, 8, 0.85);

  return (
    <Layout beatIndex={1}>
      <SceneCard
        title="3:00 a.m."
        reveal={[{at: cIts, bottom: 680}]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* phone mock — top 18, 430 × 660, centered in the 782 content width */}
        <div
          style={{
            position: 'absolute',
            left: 176,
            top: 18,
            width: 430,
            height: 660,
            boxSizing: 'border-box',
            borderRadius: 56,
            backgroundColor: '#0D0F14',
            padding: 12,
            boxShadow: '0 18px 36px rgba(13,15,20,0.18)',
            opacity: phoneIn,
            transform: `translateY(${(1 - phoneIn) * 18}px) scale(${
              0.97 + 0.03 * phoneIn
            })`,
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              borderRadius: 44,
              backgroundColor: '#FAF9F5',
              padding: 18,
              boxSizing: 'border-box',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            {/* 1 — clock tile + live requests counter */}
            <div style={{display: 'flex', gap: 12, height: 130, flexShrink: 0}}>
              <div
                style={{
                  width: 170,
                  height: 130,
                  boxSizing: 'border-box',
                  borderRadius: 22,
                  backgroundColor: '#0D0F14',
                  padding: '12px 14px',
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 24,
                    fontWeight: 700,
                    letterSpacing: 1.2,
                    color: COLORS.accentBright,
                    lineHeight: 1,
                  }}
                >
                  NOW
                </div>
                <div
                  style={{
                    marginTop: 16,
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: 5,
                    transform: `scaleY(${0.5 + 0.5 * Math.min(1, clockFlip)})`,
                    transformOrigin: 'left center',
                    opacity: 0.55 + 0.45 * Math.min(1, clockFlip),
                  }}
                >
                  <span
                    style={{
                      fontFamily: headingFontFamily,
                      fontSize: 46,
                      fontWeight: 700,
                      letterSpacing: '-0.045em',
                      lineHeight: 1,
                      color: '#FFFFFF',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    3:00
                  </span>
                  <span
                    style={{
                      fontFamily: monoFontFamily,
                      fontSize: 22,
                      fontWeight: 600,
                      color: '#AEB6C4',
                      lineHeight: 1,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    a.m.
                  </span>
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  height: 130,
                  boxSizing: 'border-box',
                  borderRadius: 22,
                  backgroundColor: tileBg,
                  border: `2px solid ${tileBorder}`,
                  padding: '12px 14px',
                  opacity: requestsIn,
                  transform: `translateY(${(1 - requestsIn) * 10}px)`,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    height: 28,
                  }}
                >
                  <span
                    style={{
                      fontFamily: monoFontFamily,
                      fontSize: 24,
                      fontWeight: 700,
                      color: interpolateColors(spikeTone, [0, 1], [
                        COLORS.accent,
                        '#D92D2D',
                      ]),
                      lineHeight: 1,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    requests
                  </span>
                  <span
                    style={{
                      display: 'inline-flex',
                      transform: `rotate(${spinnerTurn}deg)`,
                    }}
                  >
                    <ArrowClockwise
                      size={25}
                      weight="bold"
                      color={interpolateColors(spikeTone, [0, 1], [
                        COLORS.accent,
                        COLORS.error,
                      ])}
                    />
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: headingFontFamily,
                    fontSize: 42,
                    fontWeight: 700,
                    letterSpacing: '-0.035em',
                    lineHeight: 1,
                    color: counterColor,
                    whiteSpace: 'nowrap',
                    transform: `scale(${1 + 0.05 * peakPulse})`,
                    transformOrigin: 'left center',
                  }}
                >
                  {fmtInt(requestsCount)}
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: monoFontFamily,
                    fontSize: 24,
                    fontWeight: 700,
                    color: interpolateColors(spikeTone, [0, 1], [
                      '#B43812',
                      '#D92D2D',
                    ]),
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {frame >= c500 ? '500s' : 'NORMAL'}
                </div>
              </div>
            </div>

            {/* 2 — laptop PASS row + staging 500 row */}
            <div
              style={{
                height: 132,
                flexShrink: 0,
                boxSizing: 'border-box',
                borderRadius: 20,
                backgroundColor: '#FFFFFF',
                border: `2px solid ${interpolateColors(spikeTone, [0, 1], [
                  COLORS.cardBorder,
                  'rgba(239,68,68,0.40)',
                ])}`,
                padding: '10px 14px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div
                style={{
                  height: 50,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  opacity: passIn,
                  transform: `translateY(${(1 - passIn) * 8}px) scale(${
                    (0.96 + 0.04 * passPop) * (1 + 0.02 * passPulse)
                  })`,
                  transformOrigin: 'left center',
                }}
              >
                <CheckCircle size={27} weight="fill" color={COLORS.accent} />
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: 0.2,
                    color: COLORS.accent,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  YOUR LAPTOP
                </span>
                <span
                  style={{
                    marginLeft: 'auto',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    height: 38,
                    padding: '0 8px',
                    borderRadius: 11,
                    backgroundColor: COLORS.accentSoft,
                    border: '1.5px solid rgba(47,91,255,0.34)',
                    fontFamily: headingFontFamily,
                    fontSize: 24,
                    fontWeight: 700,
                    letterSpacing: '-0.015em',
                    color: COLORS.accent,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  checkout PASS
                </span>
              </div>
              <div
                style={{
                  height: 1.5,
                  backgroundColor: COLORS.cardBorder,
                }}
              />
              <div
                style={{
                  height: 50,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  transform: `scale(${
                    frame >= cStaging
                      ? (0.94 + 0.06 * stagingPop) * (1 + 0.03 * errorPulse)
                      : 1
                  })`,
                  transformOrigin: 'left center',
                }}
              >
                <XCircle
                  size={27}
                  weight="fill"
                  color={interpolateColors(stagingTone, [0, 1], [
                    'rgba(107,114,128,0.55)',
                    COLORS.error,
                  ])}
                />
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 24,
                    fontWeight: 700,
                    letterSpacing: 0.2,
                    color: interpolateColors(stagingTone, [0, 1], [
                      COLORS.secondary,
                      '#D92D2D',
                    ]),
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  STAGING
                </span>
                <span
                  style={{
                    marginLeft: 'auto',
                    display: 'inline-flex',
                    alignItems: 'center',
                    height: 38,
                    padding: '0 10px',
                    borderRadius: 11,
                    backgroundColor: interpolateColors(stagingTone, [0, 1], [
                      '#F0EDE6',
                      COLORS.error,
                    ]),
                    fontFamily: monoFontFamily,
                    fontSize: 24,
                    fontWeight: 700,
                    color: interpolateColors(stagingTone, [0, 1], [
                      COLORS.secondary,
                      '#FFFFFF',
                    ]),
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                    transform: `scale(${
                      frame >= cStaging ? 0.86 + 0.14 * fivePop : 1
                    })`,
                    transformOrigin: 'right center',
                  }}
                >
                  {frame >= cStaging ? 'HTTP 500' : 'checking'}
                </span>
              </div>
            </div>

            {/* 3 — staging load chart; red spike breaks the chart top */}
            <div
              style={{
                position: 'relative',
                height: 314,
                flexShrink: 0,
                boxSizing: 'border-box',
                borderRadius: 22,
                backgroundColor: '#FFFFFF',
                border: `2px solid ${interpolateColors(spikeTone, [0, 1], [
                  COLORS.cardBorder,
                  'rgba(239,68,68,0.44)',
                ])}`,
                padding: '12px 14px 0',
                overflow: 'visible',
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
                    color: COLORS.ink,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  STAGING ERRORS
                </span>
                {frame >= cStaging ? (
                  <span
                    style={{
                      marginLeft: 'auto',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      height: 32,
                      padding: '0 10px',
                      borderRadius: 10,
                      backgroundColor: COLORS.error,
                      fontFamily: monoFontFamily,
                      fontSize: 24,
                      fontWeight: 700,
                      color: '#FFFFFF',
                      lineHeight: 1,
                      whiteSpace: 'nowrap',
                      transform: `scale(${0.88 + 0.12 * Math.min(1, spikeP)})`,
                      transformOrigin: 'right center',
                    }}
                  >
                    <Warning size={19} weight="fill" color="#FFFFFF" />
                    500s
                  </span>
                ) : (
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
                    normal
                  </span>
                )}
              </div>

              {/* plot: chart box top edge + rising bars */}
              <div
                style={{
                  position: 'absolute',
                  left: 16,
                  right: 16,
                  top: 70,
                  height: 160,
                  borderTop: `2px dashed ${interpolateColors(spikeTone, [0, 1], [
                    COLORS.cardBorder,
                    'rgba(239,68,68,0.40)',
                  ])}`,
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: 160,
                    display: 'flex',
                    alignItems: 'flex-end',
                    gap: 8,
                  }}
                >
                  {BARS.map((h, i) => {
                    const grow = easeProgress(frame, cYour + i * 1.2, 18);
                    return (
                      <div
                        key={i}
                        style={{
                          width: 23,
                          height: h,
                          borderRadius: '7px 7px 3px 3px',
                          backgroundColor:
                            frame >= cStaging
                              ? `rgba(47,91,255,${0.26 + 0.18 * spikeTone})`
                              : 'rgba(47,91,255,0.26)',
                          transformOrigin: 'bottom center',
                          transform: `scaleY(${grow})`,
                          flexShrink: 0,
                        }}
                      />
                    );
                  })}
                  {/* red spike bar breaks the chart top */}
                  {frame >= cEvery ? (
                    <div
                      style={{
                        width: 36,
                        height: 180,
                        marginLeft: 4,
                        borderRadius: '9px 9px 3px 3px',
                        background: `linear-gradient(180deg, ${COLORS.error} 0%, #FF7A7A 100%)`,
                        boxShadow: '0 8px 18px rgba(239,68,68,0.28)',
                        transformOrigin: 'bottom center',
                        transform: `scaleY(${spikeP})`,
                        flexShrink: 0,
                        position: 'relative',
                      }}
                    />
                  ) : null}
                </div>
              </div>

              {/* footer label */}
              <div
                style={{
                  position: 'absolute',
                  left: 14,
                  bottom: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  opacity: frame >= cRequest ? 1 : 0,
                }}
              >
                <span
                  style={{
                    fontFamily: headingFontFamily,
                    fontSize: 27,
                    fontWeight: 700,
                    letterSpacing: '-0.015em',
                    color: '#D92D2D',
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                    transform: `scale(${1 + 0.04 * peakPulse})`,
                    transformOrigin: 'left center',
                  }}
                >
                  500 on every request
                </span>
              </div>
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
