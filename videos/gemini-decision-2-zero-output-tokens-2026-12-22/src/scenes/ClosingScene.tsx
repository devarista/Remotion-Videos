import type {FC} from 'react';
import {ListChecks, ShieldCheck} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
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
 * CLOSING — "What do you think? Smart cost cut, or a narrower tool?"
 * Window `your call`: the heading lands on "What do you think?"; on "Smart
 * cost cut" the left tile shows a $0-output mini price card; on "or a
 * narrower tool" the right tile shows the answer-sheet rows (probabilities
 * only). Both tiles stay neutral blue/ink — no verdict pill, no green/red
 * winner, both options left open.
 */
export const ClosingScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cWhat = cue('closing', 0); // "What"
  const cThink = cue('closing', 3); // "think?"
  const cSmart = cue('closing', 4); // "Smart"
  const cCost = cue('closing', 5); // "cost"
  const cCut = cue('closing', 6); // "cut,"
  const cOr = cue('closing', 7); // "or"
  const cNarrower = cue('closing', 9); // "narrower"
  const cTool = cue('closing', 10); // "tool?"

  const shellIn = enterAt(frame, cWhat, 14);
  const headIn = enterAt(frame, cWhat, 12);
  const headPop = springPop(frame, fps, cThink, 11, 235, 0.65);
  const leftIn = enterAt(frame, cSmart, 12);
  const leftPop = springPop(frame, fps, cCut, 11, 235, 0.65);
  const leftPulse = hit(frame, cCut, 8, 0.55);
  const rightIn = enterAt(frame, cOr, 12);
  const rightPop = springPop(frame, fps, cTool, 11, 235, 0.65);
  const rightPulse = hit(frame, cTool, 8, 0.55);

  const buddyHop =
    -5 * hit(frame, cSmart + 1, 8, 0.55) - 5 * hit(frame, cTool + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cTool, 6, 8, 0.85);

  return (
    <Layout beatIndex={6}>
      <SceneCard
        title="your call"
        reveal={[
          {at: cWhat, bottom: 126},
          {at: cSmart, bottom: 502},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — question heading */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 108,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            ...riseStyle(headIn, 14),
          }}
        >
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 58,
              fontWeight: 700,
              letterSpacing: '-0.035em',
              lineHeight: 1,
              color: COLORS.ink,
              whiteSpace: 'nowrap',
              display: 'inline-block',
              transform: `scale(${0.94 + 0.06 * headPop})`,
            }}
          >
            What do you think?
          </span>
        </div>

        {/* 2 — two neutral debate tiles */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 142,
            width: 782,
            height: 360,
          }}
        >
          {/* left: SMART COST CUT */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 382,
              height: 360,
              boxSizing: 'border-box',
              borderRadius: 24,
              backgroundColor: '#F4F7FF',
              border: '2px solid rgba(47,91,255,0.34)',
              overflow: 'hidden',
              ...riseStyle(leftIn, 16),
              transform: `translateY(${(1 - leftIn) * 16}px) scale(${
                1 + 0.015 * leftPulse
              })`,
              transformOrigin: 'center center',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 20,
                top: 20,
                right: 20,
                height: 48,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 13,
                  backgroundColor: COLORS.accent,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ShieldCheck size={28} weight="fill" color="#FFFFFF" />
              </div>
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: 1.0,
                  color: COLORS.accent,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                OPTION A
              </span>
            </div>

            {/* mini price card */}
            <div
              style={{
                position: 'absolute',
                left: 20,
                top: 84,
                right: 20,
                height: 150,
                boxSizing: 'border-box',
                borderRadius: 20,
                backgroundColor: '#FFFFFF',
                border: '2px solid rgba(47,91,255,0.24)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 24px',
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 24,
                    fontWeight: 700,
                    letterSpacing: 1.2,
                    color: COLORS.accent,
                    lineHeight: 1,
                  }}
                >
                  OUTPUT
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: headingFontFamily,
                    fontSize: 48,
                    fontWeight: 700,
                    letterSpacing: '-0.03em',
                    color: COLORS.ink,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  $0
                </div>
              </div>
              <div style={{textAlign: 'right'}}>
                <div
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 24,
                    fontWeight: 700,
                    color: COLORS.accent,
                    lineHeight: 1.25,
                    whiteSpace: 'nowrap',
                  }}
                >
                  INPUT
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: headingFontFamily,
                    fontSize: 34,
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    color: COLORS.ink,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                  }}
                >
                  $0.10 / 1M
                </div>
              </div>
            </div>

            <div
              style={{
                position: 'absolute',
                left: 20,
                right: 20,
                top: 254,
                textAlign: 'center',
                transformOrigin: 'center center',
                transform: `scale(${0.94 + 0.06 * leftPop})`,
              }}
            >
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 38,
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  color: COLORS.ink,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                SMART COST CUT
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 600,
                  color: COLORS.accent,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                $0 output tokens
              </div>
            </div>
          </div>

          {/* right: NARROWER TOOL */}
          <div
            style={{
              position: 'absolute',
              left: 400,
              top: 0,
              width: 382,
              height: 360,
              boxSizing: 'border-box',
              borderRadius: 24,
              backgroundColor: '#F4F7FF',
              border: '2px solid rgba(47,91,255,0.34)',
              overflow: 'hidden',
              ...riseStyle(rightIn, 16),
              transform: `translateY(${(1 - rightIn) * 16}px) scale(${
                1 + 0.015 * rightPulse
              })`,
              transformOrigin: 'center center',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 20,
                top: 20,
                right: 20,
                height: 48,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 13,
                  backgroundColor: COLORS.accent,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ListChecks size={28} weight="fill" color="#FFFFFF" />
              </div>
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: 1.0,
                  color: COLORS.accent,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                OPTION B
              </span>
            </div>

            {/* mini answer-sheet rows */}
            <div
              style={{
                position: 'absolute',
                left: 20,
                top: 84,
                right: 20,
                height: 150,
                boxSizing: 'border-box',
                borderRadius: 20,
                backgroundColor: '#FFFFFF',
                border: '2px solid rgba(47,91,255,0.24)',
                padding: '16px 20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              {[
                {k: 'yes/no', w: 0.95},
                {k: 'choice', w: 0.72},
                {k: 'score', w: 0.84},
              ].map((r) => (
                <div key={r.k} style={{display: 'flex', alignItems: 'center', gap: 12}}>
                  <span
                    style={{
                      width: 108,
                      fontFamily: monoFontFamily,
                      fontSize: 24,
                      fontWeight: 700,
                      color: COLORS.accent,
                      lineHeight: 1,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {r.k}
                  </span>
                  <span
                    style={{
                      flex: 1,
                      height: 16,
                      borderRadius: 8,
                      backgroundColor: COLORS.accentSoft,
                      overflow: 'hidden',
                      display: 'block',
                    }}
                  >
                    <span
                      style={{
                        display: 'block',
                        width: '100%',
                        height: '100%',
                        borderRadius: 8,
                        backgroundColor: COLORS.accent,
                        transformOrigin: 'left center',
                        transform: `scaleX(${r.w})`,
                      }}
                    />
                  </span>
                </div>
              ))}
            </div>

            <div
              style={{
                position: 'absolute',
                left: 20,
                right: 20,
                top: 254,
                textAlign: 'center',
                transformOrigin: 'center center',
                transform: `scale(${0.94 + 0.06 * rightPop})`,
              }}
            >
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 38,
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  color: COLORS.ink,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                NARROWER TOOL
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 600,
                  color: COLORS.accent,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                probabilities only
              </div>
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
