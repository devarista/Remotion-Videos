import type {FC} from 'react';
import {CheckCircle, FileCode, XCircle} from '@phosphor-icons/react';
import {interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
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
import {LaptopGlyph, ServerGlyph} from '../illustrations';

/**
 * DELAY 2 — "Different machine underneath. Your laptop has glibc 2.39 and
 * local config. The server has glibc 2.31 and none of it."
 * Two stacked machine cards: YOUR LAPTOP (glibc 2.39, .env present) enters on
 * "Your laptop"; SERVER (glibc 2.31 flagged mismatch, .env missing) enters on
 * "The server". Blue = neutral machine facts; red = mismatch/missing only.
 */
export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cDifferent = cue('delay2', 0); // "Different"
  const cYour = cue('delay2', 3); // "Your"
  const cHas = cue('delay2', 5); // "has"
  const cGlibc = cue('delay2', 6); // "glibc"
  const c239 = cue('delay2', 7); // "2.39"
  const cLocal = cue('delay2', 9); // "local"
  const cConfig = cue('delay2', 10); // "config."
  const cThe = cue('delay2', 11); // "The"
  const cServer = cue('delay2', 12); // "server"
  const cGlibc2 = cue('delay2', 14); // "glibc"
  const c231 = cue('delay2', 15); // "2.31"
  const cNone = cue('delay2', 17); // "none"
  const cOf = cue('delay2', 18); // "of"
  const cIt = cue('delay2', 19); // "it."

  const shellIn = enterAt(frame, cDifferent, 14);
  const headerIn = enterAt(frame, cDifferent, 12);
  const card1In = enterAt(frame, cYour, 12);
  const card1Tone = tween(frame, cYour + 2, 8, 0, 1);
  const libc1In = enterAt(frame, cHas, 10);
  const libc1Pop = springPop(frame, fps, c239, 11, 235, 0.65);
  const config1In = enterAt(frame, cLocal, 10);
  const config1Pop = springPop(frame, fps, cConfig, 11, 235, 0.65);
  const card2In = enterAt(frame, cThe, 12);
  const libc2In = enterAt(frame, cGlibc2, 10);
  const libc2Tone = tween(frame, c231, 8, 0, 1);
  const libc2Pop = springPop(frame, fps, c231, 11, 235, 0.65);
  const config2In = enterAt(frame, cNone, 10);
  const config2Pop = springPop(frame, fps, cOf, 11, 235, 0.65);
  const config2Pulse = hit(frame, cIt, 7, 0.55);

  const libc2Border = interpolateColors(libc2Tone, [0, 1], [
    COLORS.cardBorder,
    'rgba(239,68,68,0.55)',
  ]);
  const libc2Bg = interpolateColors(libc2Tone, [0, 1], [
    '#FFFFFF',
    COLORS.errorSoft,
  ]);
  const libc2Text = interpolateColors(libc2Tone, [0, 1], [
    COLORS.ink,
    '#D92D2D',
  ]);

  const buddyHop =
    -5 * hit(frame, c239 + 1, 8, 0.55) -
    5 * hit(frame, c231 + 1, 8, 0.55) -
    5 * hit(frame, cNone + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cNone, 6, 8, 0.85);

  return (
    <Layout beatIndex={2}>
      <SceneCard
        title="same code · two machines"
        reveal={[
          {at: cDifferent, bottom: 90},
          {at: cYour, bottom: 292},
          {at: cThe, bottom: 494},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — same-code header strip */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 72,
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
          <span
            style={{
              width: 42,
              height: 42,
              borderRadius: 12,
              backgroundColor: COLORS.accentSoft,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <FileCode size={26} weight="bold" color={COLORS.accent} />
          </span>
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 30,
              fontWeight: 700,
              color: COLORS.ink,
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            app.js
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              height: 38,
              padding: '0 12px',
              borderRadius: 11,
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
            same code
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
            2 machines
          </span>
        </div>

        {/* 2 — YOUR LAPTOP card */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 104,
            width: 782,
            height: 188,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: interpolateColors(card1Tone, [0, 1], [
              '#FFFFFF',
              '#F4F7FF',
            ]),
            border: `2px solid ${interpolateColors(card1Tone, [0, 1], [
              COLORS.cardBorder,
              'rgba(47,91,255,0.30)',
            ])}`,
            padding: '14px 18px',
            ...riseStyle(card1In, 16),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 12, height: 48}}>
            <span
              style={{
                width: 54,
                height: 48,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <LaptopGlyph width={62} />
            </span>
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: 0.8,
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
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 600,
                color: COLORS.secondary,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              dev machine
            </span>
          </div>

          <div style={{display: 'flex', gap: 12, marginTop: 14, height: 88}}>
            {/* OS tile */}
            <div
              style={{
                flex: '0 0 226px',
                boxSizing: 'border-box',
                borderRadius: 16,
                backgroundColor: '#FFFFFF',
                border: `2px solid ${COLORS.cardBorder}`,
                padding: '10px 12px',
              }}
            >
              <div
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 1,
                  color: COLORS.secondary,
                  lineHeight: 1,
                }}
              >
                OS
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: headingFontFamily,
                  fontSize: 29,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: COLORS.ink,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                Ubuntu 24.04
              </div>
            </div>

            {/* glibc tile */}
            <div
              style={{
                flex: '0 0 250px',
                boxSizing: 'border-box',
                borderRadius: 16,
                backgroundColor: '#FFFFFF',
                border: `2px solid ${interpolateColors(card1Tone, [0, 1], [
                  COLORS.cardBorder,
                  'rgba(47,91,255,0.34)',
                ])}`,
                padding: '10px 12px',
                opacity: libc1In,
                transform: `translateY(${(1 - libc1In) * 8}px) scale(${
                  0.95 + 0.05 * libc1Pop
                })`,
                transformOrigin: 'left center',
              }}
            >
              <div
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 1,
                  color: COLORS.secondary,
                  lineHeight: 1,
                }}
              >
                LIBC
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: headingFontFamily,
                  fontSize: 41,
                  fontWeight: 700,
                  letterSpacing: '-0.035em',
                  color: COLORS.ink,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                glibc 2.39
              </div>
            </div>

            {/* config tile */}
            <div
              style={{
                flex: 1,
                boxSizing: 'border-box',
                borderRadius: 16,
                backgroundColor: '#FFFFFF',
                border: `2px solid ${COLORS.cardBorder}`,
                padding: '10px 12px',
                opacity: config1In,
                transform: `translateY(${(1 - config1In) * 8}px) scale(${
                  0.95 + 0.05 * config1Pop
                })`,
                transformOrigin: 'left center',
              }}
            >
              <div
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 1,
                  color: COLORS.secondary,
                  lineHeight: 1,
                }}
              >
                CONFIG
              </div>
              <div
                style={{
                  marginTop: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 30,
                    fontWeight: 700,
                    color: COLORS.ink,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  .env
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    height: 34,
                    padding: '0 9px',
                    borderRadius: 10,
                    backgroundColor: COLORS.accentSoft,
                    border: '1.5px solid rgba(47,91,255,0.32)',
                    fontFamily: headingFontFamily,
                    fontSize: 23,
                    fontWeight: 700,
                    color: COLORS.accent,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  <CheckCircle size={21} weight="fill" color={COLORS.accent} />
                  present
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 — SERVER card */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 306,
            width: 782,
            height: 188,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '14px 18px',
            ...riseStyle(card2In, 16),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 12, height: 48}}>
            <span
              style={{
                width: 54,
                height: 48,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <ServerGlyph width={44} />
            </span>
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: 0.8,
                color: COLORS.ink,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              SERVER
            </span>
            <span
              style={{
                marginLeft: 'auto',
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 600,
                color: COLORS.secondary,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              staging server
            </span>
          </div>

          <div style={{display: 'flex', gap: 12, marginTop: 14, height: 88}}>
            {/* OS tile */}
            <div
              style={{
                flex: '0 0 226px',
                boxSizing: 'border-box',
                borderRadius: 16,
                backgroundColor: '#FFFFFF',
                border: `2px solid ${COLORS.cardBorder}`,
                padding: '10px 12px',
                opacity: enterAt(frame, cServer, 10),
                transform: `translateY(${(1 - enterAt(frame, cServer, 10)) * 8}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 1,
                  color: COLORS.secondary,
                  lineHeight: 1,
                }}
              >
                OS
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: headingFontFamily,
                  fontSize: 29,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: COLORS.ink,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                Ubuntu 20.04
              </div>
            </div>

            {/* glibc tile */}
            <div
              style={{
                flex: '0 0 250px',
                boxSizing: 'border-box',
                borderRadius: 16,
                backgroundColor: libc2Bg,
                border: `2px solid ${libc2Border}`,
                padding: '10px 12px',
                opacity: libc2In,
                transform: `translateY(${(1 - libc2In) * 8}px) scale(${
                  (0.95 + 0.05 * libc2Pop) * (1 + 0.02 * libc2Pop)
                })`,
                transformOrigin: 'left center',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  height: 21,
                }}
              >
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: 1,
                    color: interpolateColors(libc2Tone, [0, 1], [
                      COLORS.secondary,
                      '#D92D2D',
                    ]),
                    lineHeight: 1,
                  }}
                >
                  LIBC
                </span>
                {frame >= c231 ? (
                  <span
                    style={{
                      fontFamily: monoFontFamily,
                      fontSize: 20,
                      fontWeight: 700,
                      letterSpacing: 0.4,
                      color: '#D92D2D',
                      lineHeight: 1,
                      whiteSpace: 'nowrap',
                      opacity: libc2Tone,
                    }}
                  >
                    ≠ 2.39
                  </span>
                ) : null}
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: headingFontFamily,
                  fontSize: 41,
                  fontWeight: 700,
                  letterSpacing: '-0.035em',
                  color: libc2Text,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                glibc 2.31
              </div>
            </div>

            {/* config tile */}
            <div
              style={{
                flex: 1,
                boxSizing: 'border-box',
                borderRadius: 16,
                backgroundColor: COLORS.errorSoft,
                border: '2px solid rgba(239,68,68,0.50)',
                padding: '10px 12px',
                opacity: config2In,
                transform: `translateY(${(1 - config2In) * 8}px) scale(${
                  (0.95 + 0.05 * config2Pop) * (1 + 0.02 * config2Pulse)
                })`,
                transformOrigin: 'left center',
              }}
            >
              <div
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 1,
                  color: '#D92D2D',
                  lineHeight: 1,
                }}
              >
                CONFIG
              </div>
              <div
                style={{
                  marginTop: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 30,
                    fontWeight: 700,
                    color: COLORS.ink,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  .env
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    height: 34,
                    padding: '0 9px',
                    borderRadius: 10,
                    backgroundColor: COLORS.error,
                    fontFamily: headingFontFamily,
                    fontSize: 23,
                    fontWeight: 700,
                    color: '#FFFFFF',
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  <XCircle size={21} weight="fill" color="#FFFFFF" />
                  missing
                </span>
              </div>
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
