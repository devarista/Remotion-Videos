import type {FC} from 'react';
import {ArrowDown, ArrowRight} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {SparkleBurst} from '../../../../src/shared/components/SparkleBurst';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  enterAt,
  hit,
  riseStyle,
  springPop,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * PAYOFF — "Input is ten cents per million tokens, output is zero. Use
 * Decision 2 as a gatekeeper before expensive reasoning models."
 * Window `the takeaway`: the INPUT $0.10 / 1M fact enters on "Input" (blue),
 * the OUTPUT $0 hero pops green on "output"/"zero" with a sparkle burst; on
 * "Use" the routing panel opens with the incoming request pill; the green
 * Decision 2 gatekeeper lane enters on "Decision" and highlights on
 * "gatekeeper"; the red-billed reasoning-model lane lands on "expensive" and
 * settles on "models". Green = good/cheap gate, red = costly fallback.
 */
export const PayoffScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cInput = cue('payoff', 0); // "Input"
  const cOutput = cue('payoff', 7); // "output"
  const cZero = cue('payoff', 9); // "zero."
  const cUse = cue('payoff', 10); // "Use"
  const cDecision = cue('payoff', 11); // "Decision"
  const cGatekeeper = cue('payoff', 15); // "gatekeeper"
  const cBefore = cue('payoff', 16); // "before"
  const cExpensive = cue('payoff', 17); // "expensive"
  const cModels = cue('payoff', 19); // "models."

  const shellIn = enterAt(frame, cInput, 14);
  const inputIn = enterAt(frame, cInput, 12);
  const outputIn = enterAt(frame, cOutput, 11);
  const zeroPop = springPop(frame, fps, cZero, 11, 235, 0.62);
  const zeroPulse = hit(frame, cZero, 8, 0.55);
  const routeIn = enterAt(frame, cUse, 12);
  const sourceIn = enterAt(frame, cUse, 11);
  const lane1In = enterAt(frame, cDecision, 12);
  const gatePop = springPop(frame, fps, cGatekeeper, 11, 235, 0.65);
  const gatePulse = hit(frame, cGatekeeper, 8, 0.55);
  const lane2In = enterAt(frame, cBefore, 12);
  const expPop = springPop(frame, fps, cExpensive, 11, 235, 0.65);
  const expPulse = hit(frame, cExpensive, 8, 0.55) + 0.6 * hit(frame, cModels, 8, 0.55);

  const buddyHop =
    -7 * hit(frame, cZero + 1, 8, 0.55) - 6 * hit(frame, cGatekeeper + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cGatekeeper, 6, 8, 0.85);

  return (
    <Layout beatIndex={5}>
      <SceneCard
        title="the takeaway"
        reveal={[
          {at: cInput, bottom: 244},
          {at: cUse, bottom: 576},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — price strip: input fact + green $0 output hero */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 226,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '16px 22px',
            display: 'flex',
            alignItems: 'stretch',
            ...riseStyle(inputIn, 14),
          }}
        >
          <div
            style={{
              width: 392,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              ...riseStyle(inputIn, 12),
            }}
          >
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
                fontSize: 86,
                fontWeight: 700,
                letterSpacing: '-0.045em',
                lineHeight: 0.95,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              $0.10
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: headingFontFamily,
                fontSize: 26,
                fontWeight: 600,
                color: COLORS.secondary,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              per 1M input tokens
            </div>
          </div>
          <div
            style={{
              width: 2,
              backgroundColor: COLORS.cardBorder,
              margin: '6px 0',
            }}
          />
          <div
            style={{
              flex: 1,
              paddingLeft: 24,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              position: 'relative',
              ...riseStyle(outputIn, 12),
            }}
          >
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: 1.4,
                color: '#0E8A54',
                lineHeight: 1,
              }}
            >
              OUTPUT
            </div>
            <div
              style={{
                position: 'relative',
                display: 'inline-block',
                marginTop: 2,
                transformOrigin: 'left center',
                transform: `scale(${0.78 + 0.22 * zeroPop + 0.05 * zeroPulse})`,
              }}
            >
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 126,
                  fontWeight: 700,
                  letterSpacing: '-0.05em',
                  lineHeight: 0.95,
                  color: COLORS.pass,
                  whiteSpace: 'nowrap',
                }}
              >
                $0
              </span>
              <span
                style={{
                  position: 'absolute',
                  right: 78,
                  top: 30,
                  width: 0,
                  height: 0,
                  ...riseStyle(outputIn, 0),
                }}
              >
                <SparkleBurst
                  t={frame >= cZero && frame <= cZero + 16 ? frame - cZero : null}
                  items={[
                    {x: 0, y: 0, dx: -34, dy: -28, s: 24, color: COLORS.pass},
                    {x: 4, y: 0, dx: 36, dy: -26, s: 22, color: COLORS.pass, d: 1},
                    {x: 2, y: 4, dx: 32, dy: 28, s: 20, color: COLORS.accent, d: 2},
                    {x: -2, y: 4, dx: -30, dy: 30, s: 20, color: COLORS.ink, d: 1},
                  ]}
                />
              </span>
            </div>
            <div
              style={{
                marginTop: 4,
                fontFamily: headingFontFamily,
                fontSize: 26,
                fontWeight: 600,
                color: COLORS.secondary,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              no output-token bill
            </div>
          </div>
        </div>

        {/* 2 — router: gatekeeper first, reasoning model only when needed */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 260,
            width: 782,
            height: 316,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '16px 20px',
            ...riseStyle(routeIn, 16),
          }}
        >
          {/* source pill */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 14,
              height: 48,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '0 22px',
              borderRadius: 999,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.30)',
              whiteSpace: 'nowrap',
              ...riseStyle(sourceIn, 10),
              transform: `translateX(-50%) translateY(${(1 - sourceIn) * 10}px)`,
            }}
          >
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1.0,
                color: COLORS.accent,
                lineHeight: 1,
              }}
            >
              INCOMING REQUEST
            </span>
          </div>
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 62,
              transform: 'translateX(-50%)',
              opacity: sourceIn,
              lineHeight: 0,
            }}
          >
            <ArrowDown size={26} weight="bold" color={COLORS.accent} />
          </div>

          {/* lane 1 — green gatekeeper */}
          <div
            style={{
              position: 'absolute',
              left: 20,
              top: 88,
              width: 742,
              height: 92,
              boxSizing: 'border-box',
              borderRadius: 20,
              backgroundColor: COLORS.passSoft,
              border: `2px solid ${
                gatePop > 0.01 ? 'rgba(24,180,107,0.70)' : 'rgba(24,180,107,0.34)'
              }`,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '0 18px',
              boxShadow: `0 0 0 ${4 * gatePulse}px rgba(24,180,107,0.14)`,
              ...riseStyle(lane1In, 14),
              transform: `translateY(${(1 - lane1In) * 14}px) scale(${
                1 + 0.018 * gatePop
              })`,
              transformOrigin: 'center center',
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: 54,
                padding: '0 18px',
                borderRadius: 14,
                backgroundColor: COLORS.pass,
                color: '#FFFFFF',
                fontFamily: headingFontFamily,
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                whiteSpace: 'nowrap',
              }}
            >
              Decision 2
            </span>
            <ArrowRight size={28} weight="bold" color={COLORS.pass} />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: '-0.025em',
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              gatekeeper
            </span>
            <span
              style={{
                marginLeft: 'auto',
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: '#0E8A54',
                whiteSpace: 'nowrap',
              }}
            >
              classify · route
            </span>
          </div>

          {/* lane 2 — red-billed expensive fallback */}
          <div
            style={{
              position: 'absolute',
              left: 20,
              top: 196,
              width: 742,
              height: 92,
              boxSizing: 'border-box',
              borderRadius: 20,
              backgroundColor: COLORS.errorSoft,
              border: '2px solid rgba(239,68,68,0.34)',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '0 18px',
              ...riseStyle(lane2In, 14),
              transform: `translateY(${(1 - lane2In) * 14}px) scale(${
                1 + 0.018 * expPop
              })`,
              transformOrigin: 'center center',
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: 54,
                padding: '0 16px',
                borderRadius: 14,
                backgroundColor: COLORS.error,
                color: '#FFFFFF',
                fontFamily: headingFontFamily,
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                whiteSpace: 'nowrap',
              }}
            >
              reasoning model
            </span>
            <ArrowRight size={28} weight="bold" color={COLORS.error} />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: '-0.025em',
                color: COLORS.ink,
                whiteSpace: 'nowrap',
                transform: `scale(${1 + 0.04 * expPulse})`,
                transformOrigin: 'left center',
              }}
            >
              expensive
            </span>
            <span
              style={{
                marginLeft: 'auto',
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.error,
                whiteSpace: 'nowrap',
              }}
            >
              writes prose
            </span>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
