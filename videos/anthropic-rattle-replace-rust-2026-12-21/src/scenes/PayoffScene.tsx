import type {FC} from 'react';
import {ShieldWarning, Warning, XCircle} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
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
import {
  ConceptCarGlyph,
  FerrisTile,
  RattleBadge,
  RoadCarGlyph,
} from '../illustrations';

/**
 * PAYOFF — "So Rattle doesn't replace Rust. It's an unmaintained research
 * preview, not security audited."
 * Verdict card: Rattle ≠ Rust, giant red NO. pops on "doesn't", road car keeps
 * driving while the concept car stays behind a red NOT READY tag. README
 * warning card lists "Unmaintained research preview" and "Not security
 * audited" (red) plus a small known-holes chip. No green verdict pill.
 */
export const PayoffScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cSo = cue('payoff', 0); // "So"
  const cRattle = cue('payoff', 1); // "Rattle"
  const cDoesnt = cue('payoff', 2); // "doesn't"
  const cReplace = cue('payoff', 3); // "replace"
  const cRust = cue('payoff', 4); // "Rust."
  const cIts = cue('payoff', 5); // "It's"
  const cUnmaintained = cue('payoff', 7); // "unmaintained"
  const cResearch = cue('payoff', 8); // "research"
  const cPreview = cue('payoff', 9); // "preview,"
  const cNot = cue('payoff', 10); // "not"
  const cSecurity = cue('payoff', 11); // "security"
  const cAudited = cue('payoff', 12); // "audited."

  const shellIn = enterAt(frame, cSo, 14);
  const verdictIn = enterAt(frame, cSo, 12);
  const noPop = springPop(frame, fps, cDoesnt, 11, 235, 0.65);
  const noIn = enterAt(frame, cDoesnt, 10);
  const noPulse = hit(frame, cReplace, 7, 0.55);
  const carIn = enterAt(frame, cRattle + 6, 12);
  const rattlePulse = hit(frame, cRust, 7, 0.55);
  const warnIn = enterAt(frame, cIts, 12);
  const row1In = enterAt(frame, cUnmaintained, 11);
  const row1Pop = springPop(frame, fps, cResearch, 11, 235, 0.65);
  const row1Pulse = hit(frame, cPreview, 7, 0.55);
  const row2In = enterAt(frame, cNot, 11);
  const row2Pop = springPop(frame, fps, cSecurity, 11, 235, 0.65);
  const row2Pulse = hit(frame, cAudited, 8, 0.55);
  const footIn = enterAt(frame, cAudited + 2, 10);

  const buddyHop =
    -6 * hit(frame, cDoesnt + 1, 8, 0.55) -
    5 * hit(frame, cUnmaintained + 1, 8, 0.55) -
    5 * hit(frame, cAudited + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cDoesnt, 6, 8, 0.85);

  return (
    <Layout beatIndex={5}>
      <SceneCard
        title="verdict · research preview"
        reveal={[
          {at: cSo, bottom: 254},
          {at: cIts, bottom: 504},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — verdict card: Rattle ≠ Rust, NO., road vs concept */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 236,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            ...riseStyle(verdictIn, 16),
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 16,
              top: 12,
              right: 16,
              height: 96,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                transform: `scale(${1 + 0.03 * rattlePulse})`,
                transformOrigin: 'left center',
              }}
            >
              <RattleBadge size={62} />
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 58,
                  fontWeight: 700,
                  color: COLORS.secondary,
                  lineHeight: 1,
                }}
              >
                ≠
              </span>
              <FerrisTile size={62} />
              <div style={{marginLeft: 8}}>
                <div
                  style={{
                    fontFamily: headingFontFamily,
                    fontSize: 33,
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    lineHeight: 1.05,
                    color: COLORS.ink,
                    whiteSpace: 'nowrap',
                  }}
                >
                  not a replacement
                </div>
                <div
                  style={{
                    marginTop: 7,
                    fontFamily: monoFontFamily,
                    fontSize: 24,
                    fontWeight: 700,
                    letterSpacing: 0.6,
                    lineHeight: 1,
                    color: COLORS.secondary,
                    whiteSpace: 'nowrap',
                  }}
                >
                  PREVIEW ≠ PRODUCTION
                </div>
              </div>
            </div>

            <span
              style={{
                marginLeft: 'auto',
                fontFamily: headingFontFamily,
                fontSize: 96,
                fontWeight: 700,
                letterSpacing: '-0.06em',
                lineHeight: 1,
                color: COLORS.error,
                opacity: noIn,
                display: 'inline-block',
                transform: `scale(${
                  (0.68 + 0.32 * noPop) * (1 + 0.03 * noPulse)
                })`,
                transformOrigin: 'right center',
              }}
            >
              NO.
            </span>
          </div>

          {/* mini road car vs concept car */}
          <div
            style={{
              position: 'absolute',
              left: 16,
              top: 122,
              width: 365,
              height: 100,
              boxSizing: 'border-box',
              borderRadius: 18,
              backgroundColor: '#FFF1EB',
              border: '2px solid rgba(232,69,28,0.30)',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '0 8px',
              opacity: carIn,
              transform: `translateX(${(1 - carIn) * -12}px)`,
            }}
          >
            <RoadCarGlyph width={132} />
            <div style={{minWidth: 0}}>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 30,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                keeps driving
              </div>
              <div
                style={{
                  marginTop: 7,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  color: '#B43812',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                ON THE ROAD
              </div>
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              left: 397,
              top: 122,
              width: 369,
              height: 100,
              boxSizing: 'border-box',
              borderRadius: 18,
              backgroundColor: '#F4F7FF',
              border: '2px dashed rgba(47,91,255,0.42)',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '0 8px',
              opacity: carIn,
              transform: `translateX(${(1 - carIn) * 12}px)`,
            }}
          >
            <div style={{opacity: 0.7}}>
              <ConceptCarGlyph width={132} />
            </div>
            <div style={{minWidth: 0}}>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 30,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                still a preview
              </div>
              <div
                style={{
                  marginTop: 7,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  height: 36,
                  padding: '0 9px',
                  borderRadius: 10,
                  backgroundColor: COLORS.errorSoft,
                  border: '1.5px solid rgba(239,68,68,0.42)',
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  color: '#D92D2D',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                <Warning size={19} weight="fill" color={COLORS.error} />
                NOT READY
              </div>
            </div>
          </div>
        </div>

        {/* 2 — README warning card */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 270,
            width: 782,
            height: 234,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FFF8F8',
            border: '2px solid rgba(239,68,68,0.42)',
            ...riseStyle(warnIn, 18),
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '14px 18px 0',
            }}
          >
            <IconBadge icon={Warning} tone="error" size={42} radius={12} />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 29,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: COLORS.ink,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              README warnings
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
              anthropics/rattle
            </span>
          </div>

          {/* row 1 — unmaintained research preview */}
          <div
            style={{
              position: 'absolute',
              left: 18,
              right: 18,
              top: 66,
              height: 56,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              opacity: row1In,
              transform: `translateY(${(1 - row1In) * 10}px) scale(${
                (0.96 + 0.04 * row1Pop) * (1 + 0.012 * row1Pulse)
              })`,
              transformOrigin: 'left center',
            }}
          >
            <IconBadge icon={XCircle} tone="error" size={40} radius={12} />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 37,
                fontWeight: 700,
                letterSpacing: '-0.025em',
                lineHeight: 1,
                color: '#D92D2D',
                whiteSpace: 'nowrap',
              }}
            >
              Unmaintained research preview
            </span>
          </div>

          {/* row 2 — not security audited */}
          <div
            style={{
              position: 'absolute',
              left: 18,
              right: 18,
              top: 132,
              height: 56,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              opacity: row2In,
              transform: `translateY(${(1 - row2In) * 10}px) scale(${
                (0.96 + 0.04 * row2Pop) * (1 + 0.012 * row2Pulse)
              })`,
              transformOrigin: 'left center',
            }}
          >
            <IconBadge
              icon={ShieldWarning}
              tone="error"
              size={40}
              radius={12}
            />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 37,
                fontWeight: 700,
                letterSpacing: '-0.025em',
                lineHeight: 1,
                color: '#D92D2D',
                whiteSpace: 'nowrap',
              }}
            >
              Not security audited
            </span>
          </div>

          <div
            style={{
              position: 'absolute',
              left: 18,
              right: 18,
              bottom: 12,
              height: 30,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              opacity: footIn,
              transform: `translateY(${(1 - footIn) * 6}px)`,
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: 30,
                padding: '0 10px',
                borderRadius: 9,
                backgroundColor: '#FFFFFF',
                border: '1.5px solid rgba(239,68,68,0.32)',
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: '#D92D2D',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              known holes
            </span>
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
              · do not use in production
            </span>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
