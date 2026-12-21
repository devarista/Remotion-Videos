import type {FC} from 'react';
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
import {LaptopGlyph, ShippingBoxGlyph} from '../illustrations';

/**
 * CLOSING — "What do you think? Docker fix, or clever workaround?"
 * Heading pops on "What do you think?", then two blue-outlined debate tiles:
 * the image box with the laptop inside gets the REAL FIX? chip on "Docker
 * fix"; the same box hovering over a separate HOST KERNEL bar gets the
 * WORKAROUND? chip on "clever workaround". No verdict pill; both options stay
 * open (blue = neutral question, ink = kernel, no green/red verdict).
 */
export const ClosingScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cWhat = cue('closing', 0); // "What"
  const cThink = cue('closing', 3); // "think?"
  const cDocker = cue('closing', 4); // "Docker"
  const cFix = cue('closing', 5); // "fix,"
  const cOr = cue('closing', 6); // "or"
  const cClever = cue('closing', 7); // "clever"
  const cWorkaround = cue('closing', 8); // "workaround?"

  const shellIn = enterAt(frame, cWhat, 14);
  const headIn = enterAt(frame, cWhat, 12);
  const headPop = springPop(frame, fps, cThink, 11, 235, 0.65);
  const tilesIn = enterAt(frame, cThink, 12);
  const badgePop = springPop(frame, fps, cThink, 11, 235, 0.65);
  const fixIn = enterAt(frame, cDocker, 11);
  const fixPop = springPop(frame, fps, cFix, 11, 235, 0.65);
  const fixPulse = hit(frame, cFix, 7, 0.55);
  const workIn = enterAt(frame, cOr, 11);
  const workPop = springPop(frame, fps, cClever, 11, 235, 0.65);
  const workPulse = hit(frame, cWorkaround, 8, 0.55);

  const buddyHop =
    -5 * hit(frame, cFix + 1, 8, 0.55) - 5 * hit(frame, cWorkaround + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cWorkaround, 6, 8, 0.85);

  return (
    <Layout beatIndex={6}>
      <SceneCard
        title="your call"
        reveal={[
          {at: cWhat, bottom: 126},
          {at: cThink, bottom: 502},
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

        {/* 2 — two debate tiles */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 142,
            width: 782,
            height: 360,
            ...riseStyle(tilesIn, 16),
          }}
        >
          {/* left: image box with laptop inside -> REAL FIX? */}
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
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 14,
                top: 12,
                right: 14,
                height: 36,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: COLORS.accent,
                }}
              />
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 25,
                  fontWeight: 700,
                  letterSpacing: 1.2,
                  color: COLORS.accent,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                INSIDE THE BOX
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
                image
              </span>
            </div>

            {/* laptop peeking out of the box */}
            <div
              style={{
                position: 'absolute',
                left: 126,
                top: 40,
                zIndex: 1,
              }}
            >
              <LaptopGlyph width={130} />
            </div>
            <div
              style={{
                position: 'absolute',
                left: 86,
                top: 82,
                zIndex: 2,
              }}
            >
              <ShippingBoxGlyph width={210} open={0} />
            </div>

            <div
              style={{
                position: 'absolute',
                left: 24,
                right: 24,
                bottom: 16,
                height: 76,
                borderRadius: 20,
                backgroundColor: '#FFFFFF',
                border: '2px solid rgba(47,91,255,0.40)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                boxShadow: '0 6px 14px rgba(47,91,255,0.10)',
                opacity: fixIn,
                transform: `translateY(${(1 - fixIn) * 10}px) scale(${
                  (0.9 + 0.1 * fixPop) * (1 + 0.025 * fixPulse)
                })`,
                transformOrigin: 'center center',
              }}
            >
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 44,
                  fontWeight: 700,
                  letterSpacing: '-0.035em',
                  lineHeight: 1,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                REAL FIX?
              </span>
            </div>
          </div>

          {/* right: box over a separate host kernel bar -> WORKAROUND? */}
          <div
            style={{
              position: 'absolute',
              left: 400,
              top: 0,
              width: 382,
              height: 360,
              boxSizing: 'border-box',
              borderRadius: 24,
              backgroundColor: '#FFFFFF',
              backgroundImage:
                'linear-gradient(rgba(47,91,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(47,91,255,0.06) 1px, transparent 1px)',
              backgroundSize: '26px 26px',
              border: '2px solid rgba(47,91,255,0.34)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 14,
                top: 12,
                right: 14,
                height: 36,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: COLORS.accent,
                }}
              />
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 25,
                  fontWeight: 700,
                  letterSpacing: 1.2,
                  color: COLORS.accent,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                OUTSIDE THE BOX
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
                host
              </span>
            </div>

            <div
              style={{
                position: 'absolute',
                left: 116,
                top: 50,
              }}
            >
              <ShippingBoxGlyph width={150} open={0} />
            </div>
            <div
              style={{
                position: 'absolute',
                left: 190,
                top: 172,
                height: 18,
                borderLeft: '3px dashed rgba(47,91,255,0.55)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 51,
                top: 188,
                width: 280,
                height: 60,
                boxSizing: 'border-box',
                borderRadius: 16,
                backgroundColor: '#0D0F14',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 4,
              }}
            >
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 27,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: '#FFFFFF',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                HOST KERNEL
              </span>
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: 0.4,
                  color: COLORS.accentBright,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                stays behind
              </span>
            </div>

            <div
              style={{
                position: 'absolute',
                left: 24,
                right: 24,
                bottom: 16,
                height: 76,
                borderRadius: 20,
                backgroundColor: '#FFFFFF',
                border: '2px solid rgba(47,91,255,0.40)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                boxShadow: '0 6px 14px rgba(47,91,255,0.10)',
                opacity: workIn,
                transform: `translateY(${(1 - workIn) * 10}px) scale(${
                  (0.9 + 0.1 * workPop) * (1 + 0.025 * workPulse)
                })`,
                transformOrigin: 'center center',
              }}
            >
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 44,
                  fontWeight: 700,
                  letterSpacing: '-0.035em',
                  lineHeight: 1,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                WORKAROUND?
              </span>
            </div>
          </div>

          {/* center question badge */}
          <div
            style={{
              position: 'absolute',
              left: 362,
              top: -18,
              width: 58,
              height: 58,
              borderRadius: 29,
              backgroundColor: COLORS.accent,
              border: '4px solid #FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 18px rgba(47,91,255,0.28)',
              zIndex: 4,
              transform: `scale(${0.6 + 0.4 * badgePop})`,
            }}
          >
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 36,
                fontWeight: 700,
                lineHeight: 1,
                color: '#FFFFFF',
              }}
            >
              ?
            </span>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
