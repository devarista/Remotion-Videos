import type {FC} from 'react';
import {
  ArrowClockwise,
  ArrowRight,
  Fire,
  GitPullRequest,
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
import {FerrisTile} from '../illustrations';

const BARS = [38, 50, 44, 58, 52, 66, 61, 74, 79, 86];

/**
 * DELAY 1 — archetype: midnight-scenario — The 3 A.M. Scenario (House Style
 * v3.8, roll 2/11). "It's 3 a.m. Your API is burning CPU. Your feed says
 * Rust is dead, so you start planning a rewrite."
 * Window `3:00 a.m.`; bespoke phone mock with clock tile, live requests
 * counter + spinner, feed banner, request chart whose red spike breaks the
 * chart top on "burning CPU", and a rewrite PR button on "planning a rewrite".
 * Blue = neutral UI; orange = counter while normal; red = spike/overload only.
 */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cIts = cue('delay1', 0); // "It's"
  const cThree = cue('delay1', 1); // "3 a.m." (merged token 1 + 2)
  const cYour = cue('delay1', 3); // "Your"
  const cApi = cue('delay1', 4); // "API"
  const cBurning = cue('delay1', 6); // "burning"
  const cCpu = cue('delay1', 7); // "CPU."
  const cFeed = cue('delay1', 8); // "Your" (feed)
  const cDead = cue('delay1', 13); // "dead,"
  const cSo = cue('delay1', 14); // "so"
  const cPlanning = cue('delay1', 17); // "planning"
  const cRewrite = cue('delay1', 19); // "rewrite."

  const shellIn = enterAt(frame, cIts, 14);
  const phoneIn = enterAt(frame, cIts, 12);
  const clockFlip = springPop(frame, fps, cThree, 14, 220, 0.6);
  const requestsIn = enterAt(frame, cYour + 4, 10);
  const requestsCount = countUp(frame, cApi, 22, 1284);
  const spinnerTurn = Math.max(0, frame - cApi) * 9;
  const spikeP = easeProgress(frame, cBurning, 12);
  const spikeTone = tween(frame, cBurning, 8, 0, 1);
  const peakPulse = hit(frame, cCpu, 7, 0.55);
  const feedIn = enterAt(frame, cFeed, 11);
  const feedPulse = hit(frame, cDead, 8, 0.55);
  const buttonIn = enterAt(frame, cSo, 10);
  const planPulse = hit(frame, cPlanning, 7, 0.55);
  const rewritePulse = hit(frame, cRewrite, 8, 0.55);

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
    -5 * hit(frame, cBurning + 2, 8, 0.55) - 5 * hit(frame, cRewrite + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cBurning, 6, 8, 0.85);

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
                  width: 176,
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
                      fontSize: 48,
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
                    opacity: frame >= cBurning ? 1 : 0.55,
                  }}
                >
                  {frame >= cBurning ? 'OVERLOAD' : 'NORMAL'}
                </div>
              </div>
            </div>

            {/* 2 — feed banner: "Rust is dead" */}
            <div
              style={{
                height: 96,
                flexShrink: 0,
                boxSizing: 'border-box',
                borderRadius: 20,
                backgroundColor: '#FFFFFF',
                border: '2px solid rgba(47,91,255,0.30)',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '0 14px',
                opacity: feedIn,
                transform: `translateY(${(1 - feedIn) * -12}px) scale(${
                  1 + 0.025 * feedPulse
                })`,
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 16,
                  backgroundColor: COLORS.accentSoft,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <FerrisTile size={40} />
              </div>
              <div style={{minWidth: 0}}>
                <div
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 24,
                    fontWeight: 700,
                    color: COLORS.accent,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  YOUR FEED · NOW
                </div>
                <div
                  style={{
                    marginTop: 7,
                    fontFamily: headingFontFamily,
                    fontSize: 36,
                    fontWeight: 700,
                    letterSpacing: '-0.025em',
                    lineHeight: 1,
                    color: COLORS.ink,
                    whiteSpace: 'nowrap',
                  }}
                >
                  “IS DEAD.”
                </div>
              </div>
              <span
                style={{
                  marginLeft: 'auto',
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  color: COLORS.secondary,
                  whiteSpace: 'nowrap',
                }}
              >
                5.1K ♥
              </span>
            </div>

            {/* 3 — API load chart; red spike breaks the chart top */}
            <div
              style={{
                position: 'relative',
                height: 242,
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
              <div style={{display: 'flex', alignItems: 'center', gap: 10, height: 32}}>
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
                  API LOAD
                </span>
                {frame >= cBurning ? (
                  <span
                    style={{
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
                      transformOrigin: 'left center',
                    }}
                  >
                    <Fire size={19} weight="fill" color="#FFFFFF" />
                    SPIKE
                  </span>
                ) : (
                  <span
                    style={{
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
                  top: 66,
                  height: 126,
                  borderTop: `2px dashed ${COLORS.cardBorder}`,
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: 118,
                    display: 'flex',
                    alignItems: 'flex-end',
                    gap: 8,
                  }}
                >
                  {BARS.map((h, i) => {
                    const grow = easeProgress(
                      frame,
                      cApi + i * 1.5,
                      18,
                    );
                    return (
                      <div
                        key={i}
                        style={{
                          width: 22,
                          height: h,
                          borderRadius: '7px 7px 3px 3px',
                          backgroundColor: 'rgba(47,91,255,0.26)',
                          transformOrigin: 'bottom center',
                          transform: `scaleY(${grow})`,
                          flexShrink: 0,
                        }}
                      />
                    );
                  })}
                  {/* red spike bar breaks the chart top */}
                  {frame >= cBurning ? (
                    <div
                      style={{
                        width: 34,
                        height: 172,
                        marginLeft: 2,
                        borderRadius: '9px 9px 3px 3px',
                        background: `linear-gradient(180deg, ${COLORS.error} 0%, #FF7A7A 100%)`,
                        boxShadow: `0 8px 18px rgba(239,68,68,0.28)`,
                        transformOrigin: 'bottom center',
                        transform: `scaleY(${spikeP})`,
                        flexShrink: 0,
                        position: 'relative',
                      }}
                    >
                      <span
                        style={{
                          position: 'absolute',
                          top: -14,
                          left: '50%',
                          transform: `translate(-50%, 0) scale(${
                            0.86 + 0.14 * Math.min(1, spikeP)
                          })`,
                          fontFamily: monoFontFamily,
                          fontSize: 24,
                          fontWeight: 700,
                          color: '#D92D2D',
                          lineHeight: 1,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        ▲
                      </span>
                    </div>
                  ) : null}
                </div>
              </div>

              {/* footer label */}
              <div
                style={{
                  position: 'absolute',
                  left: 14,
                  bottom: 10,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  opacity: frame >= cBurning ? 1 : 0,
                }}
              >
                <span
                  style={{
                    fontFamily: headingFontFamily,
                    fontSize: 28,
                    fontWeight: 700,
                    letterSpacing: '-0.015em',
                    color: '#D92D2D',
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                    transform: `scale(${1 + 0.03 * peakPulse})`,
                    transformOrigin: 'left center',
                  }}
                >
                  CPU burning
                </span>
              </div>
            </div>

            {/* 4 — rewrite PR button */}
            <div
              style={{
                height: 74,
                flexShrink: 0,
                borderRadius: 22,
                backgroundColor: COLORS.accent,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                color: '#FFFFFF',
                opacity: buttonIn,
                transform: `translateY(${(1 - buttonIn) * 10}px) scale(${
                  1 + 0.035 * planPulse + 0.04 * rewritePulse
                })`,
                boxShadow: `0 ${8 + 4 * rewritePulse}px ${
                  18 + 8 * rewritePulse
                }px rgba(47,91,255,${0.2 + 0.14 * rewritePulse})`,
              }}
            >
              <GitPullRequest size={30} weight="bold" color="#FFFFFF" />
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 33,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                Open rewrite PR
              </span>
              <ArrowRight size={28} weight="bold" color="#FFFFFF" />
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
