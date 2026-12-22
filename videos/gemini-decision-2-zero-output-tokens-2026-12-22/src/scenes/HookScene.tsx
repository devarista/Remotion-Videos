import type {FC} from 'react';
import {Sparkle} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {SparkleBurst} from '../../../../src/shared/components/SparkleBurst';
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

/**
 * HOOK — "Google just dropped an AI model that charges zero dollars for
 * output tokens— and no, it's not a free-tier promo."
 * Window `pricing`: model header enters on "Google", the price table opens on
 * "an", INPUT $0.10 is a neutral blue fact, OUTPUT $0.00 slams in orange on
 * "zero" with a pulsing `?`; on "and no" the red FREE-TIER PROMO tab is struck
 * through and on "promo" the blue PAID TIER chip lands. No frame-0 render.
 */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cGoogle = cue('hook', 0); // "Google"
  const cAn = cue('hook', 3); // "an"
  const cModel = cue('hook', 5); // "model"
  const cCharges = cue('hook', 7); // "charges"
  const cZero = cue('hook', 8); // "zero"
  const cTokens = cue('hook', 12); // "tokens—"
  const cAnd = cue('hook', 13); // "and"
  const cNo = cue('hook', 14); // "no,"
  const cPromo = cue('hook', 19); // "promo."

  const shellIn = enterAt(frame, cGoogle, 14);
  const headIn = enterAt(frame, cGoogle, 12);
  const chipIn = enterAt(frame, cModel, 11);
  const tableIn = enterAt(frame, cAn, 12);
  const inputIn = enterAt(frame, cue('hook', 4), 11); // "AI"
  const outputIn = enterAt(frame, cCharges, 11);
  const zeroPop = springPop(frame, fps, cZero, 11, 235, 0.62);
  const zeroPulse = hit(frame, cZero, 8, 0.55);
  const qPop = springPop(frame, fps, cTokens, 11, 235, 0.65);
  const qPulse = 0.5 + 0.5 * Math.sin(Math.max(0, frame - cTokens) * 0.25);
  const stripIn = enterAt(frame, cAnd, 12);
  const strikeP = easeProgress(frame, cNo, 12);
  const chipPop = springPop(frame, fps, cPromo, 11, 235, 0.65);
  const chipPulse = hit(frame, cPromo, 8, 0.55);

  const buddyHop =
    -7 * hit(frame, cZero + 1, 8, 0.55) -
    5 * hit(frame, cNo + 1, 8, 0.55) -
    5 * hit(frame, cPromo + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cZero, 7, 9, 0.85);

  return (
    <Layout beatIndex={0}>
      <SceneCard
        title="pricing"
        reveal={[
          {at: cGoogle, bottom: 92},
          {at: cAn, bottom: 510},
          {at: cAnd, bottom: 670},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — model header */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 74,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            ...riseStyle(headIn, 14),
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              backgroundColor: COLORS.accent,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 8px 18px rgba(47,91,255,0.22)',
            }}
          >
            <Sparkle size={38} weight="fill" color="#FFFFFF" />
          </div>
          <div style={{minWidth: 0, flex: 1}}>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 40,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              gemini-decision-2
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 500,
                lineHeight: 1,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              Gemini Decisions API · Dec 15, 2026
            </div>
          </div>
          <div
            style={{
              ...riseStyle(chipIn, 10),
              padding: '10px 18px',
              borderRadius: 999,
              backgroundColor: COLORS.accentSoft,
              border: '1.5px solid rgba(47,91,255,0.30)',
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 700,
              color: COLORS.accent,
              whiteSpace: 'nowrap',
            }}
          >
            NEW
          </div>
        </div>

        {/* 2 — pricing table */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 106,
            width: 782,
            height: 404,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            overflow: 'hidden',
            ...riseStyle(tableIn, 16),
          }}
        >
          {/* INPUT row — neutral blue fact */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: '100%',
              height: 146,
              display: 'flex',
              alignItems: 'center',
              padding: '0 26px',
              boxSizing: 'border-box',
              gap: 28,
              ...riseStyle(inputIn, 12),
            }}
          >
            <div
              style={{
                width: 12,
                height: 66,
                borderRadius: 6,
                backgroundColor: COLORS.accent,
                flexShrink: 0,
              }}
            />
            <div style={{width: 172, flexShrink: 0}}>
              <div
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 26,
                  fontWeight: 700,
                  letterSpacing: 1.4,
                  color: COLORS.accent,
                  lineHeight: 1,
                }}
              >
                INPUT
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: headingFontFamily,
                  fontSize: 26,
                  fontWeight: 600,
                  color: COLORS.secondary,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                per 1M tokens
              </div>
            </div>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 74,
                fontWeight: 700,
                letterSpacing: '-0.04em',
                color: COLORS.ink,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              $0.10
            </div>
          </div>
          <div
            style={{
              position: 'absolute',
              left: 26,
              right: 26,
              top: 146,
              height: 2,
              backgroundColor: COLORS.cardBorder,
              opacity: tableIn,
            }}
          />

          {/* OUTPUT row — orange hero stat */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 148,
              width: '100%',
              height: 256,
              display: 'flex',
              alignItems: 'center',
              padding: '0 26px 0 38px',
              boxSizing: 'border-box',
              gap: 22,
              ...riseStyle(outputIn, 12),
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 26,
                bottom: 22,
                width: 12,
                borderRadius: 6,
                backgroundColor: COLORS.rust,
              }}
            />
            <div style={{display: 'flex', flexDirection: 'column', minWidth: 0}}>
              <div
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 26,
                  fontWeight: 700,
                  letterSpacing: 1.4,
                  color: COLORS.rust,
                  lineHeight: 1,
                }}
              >
                OUTPUT
              </div>
              <div
                style={{
                  marginTop: 6,
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 22,
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    fontFamily: headingFontFamily,
                    fontSize: 118,
                    fontWeight: 700,
                    letterSpacing: '-0.05em',
                    lineHeight: 0.95,
                    color: COLORS.rust,
                    whiteSpace: 'nowrap',
                    transformOrigin: 'left center',
                    transform: `scale(${0.72 + 0.28 * zeroPop + 0.05 * zeroPulse})`,
                  }}
                >
                  $0.00
                </span>
                <span
                  style={{
                    fontFamily: headingFontFamily,
                    fontSize: 26,
                    fontWeight: 600,
                    color: COLORS.secondary,
                    whiteSpace: 'nowrap',
                  }}
                >
                  per 1M tokens
                </span>
              </div>
            </div>
            <div
              style={{
                position: 'relative',
                marginLeft: 'auto',
                width: 104,
                height: 104,
                flexShrink: 0,
                ...riseStyle(qPop, 10),
                transform: `translateY(${(1 - qPop) * 10}px) scale(${
                  0.9 + 0.1 * qPop + 0.045 * qPulse
                })`,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 52,
                  backgroundColor: '#FFF1EB',
                  border: '2.5px solid rgba(232,69,28,0.34)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 0 0 ${5 + 4 * qPulse}px rgba(232,69,28,${
                    0.08 + 0.05 * qPulse
                  })`,
                }}
              >
                <span
                  style={{
                    fontFamily: headingFontFamily,
                    fontSize: 60,
                    fontWeight: 700,
                    lineHeight: 1,
                    color: COLORS.rust,
                  }}
                >
                  ?
                </span>
              </div>
              <SparkleBurst
                t={frame >= cTokens && frame <= cTokens + 16 ? frame - cTokens : null}
                items={[
                  {x: -6, y: -6, dx: -24, dy: -26, s: 22, color: COLORS.rust},
                  {x: 4, y: -6, dx: 26, dy: -26, s: 20, color: COLORS.rustBright, d: 1},
                  {x: 4, y: 6, dx: 26, dy: 24, s: 18, color: COLORS.pass, d: 2},
                  {x: -6, y: 6, dx: -24, dy: 24, s: 20, color: COLORS.accent, d: 1},
                ]}
              />
            </div>
          </div>
        </div>

        {/* 3 — promo strip */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 524,
            width: 782,
            height: 146,
            display: 'flex',
            gap: 16,
            ...riseStyle(stripIn, 16),
          }}
        >
          <div
            style={{
              position: 'relative',
              width: 340,
              height: 146,
              boxSizing: 'border-box',
              borderRadius: 24,
              backgroundColor: COLORS.errorSoft,
              border: '2px solid rgba(239,68,68,0.34)',
              padding: '20px 22px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                letterSpacing: 1.2,
                color: COLORS.error,
                lineHeight: 1,
                opacity: 0.85,
              }}
            >
              THE CATCH?
            </div>
            <div
              style={{
                position: 'relative',
                display: 'inline-block',
                marginTop: 14,
                fontFamily: headingFontFamily,
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1,
                color: COLORS.error,
                whiteSpace: 'nowrap',
              }}
            >
              FREE-TIER PROMO
              <span
                style={{
                  position: 'absolute',
                  left: -8,
                  right: -8,
                  top: '50%',
                  height: 8,
                  marginTop: -4,
                  borderRadius: 4,
                  backgroundColor: COLORS.error,
                  transformOrigin: 'left center',
                  transform: `scaleX(${strikeP})`,
                }}
              />
            </div>
          </div>
          <div
            style={{
              position: 'relative',
              flex: 1,
              height: 146,
              boxSizing: 'border-box',
              borderRadius: 24,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.30)',
              padding: '20px 24px',
              ...riseStyle(chipPop, 10),
              transform: `translateY(${(1 - chipPop) * 10}px) scale(${
                0.94 + 0.06 * chipPop + 0.03 * chipPulse
              })`,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1.4,
                color: COLORS.accent,
                lineHeight: 1,
              }}
            >
              PAID TIER · NOT A PROMO
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: headingFontFamily,
                fontSize: 34,
                fontWeight: 700,
                letterSpacing: '-0.025em',
                lineHeight: 1.05,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              $0 output, paid tier
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
