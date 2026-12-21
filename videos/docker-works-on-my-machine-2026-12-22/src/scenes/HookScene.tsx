import type {FC} from 'react';
import {CheckCircle, FileCode} from '@phosphor-icons/react';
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
  tween,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {LaptopGlyph, ShippingBoxGlyph} from '../illustrations';

/**
 * HOOK — "Docker never fixed your code. It shipped your laptop instead."
 * Code card stays untouched behind a blue UNCHANGED chip; then a parcel box
 * closes around a mini laptop on "shipped", the laptop pops on "laptop", and
 * the blue SHIPPED chip lands on "instead". No red: the hook is a claim, not
 * an error.
 */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cDocker = cue('hook', 0); // "Docker"
  const cNever = cue('hook', 1); // "never"
  const cFixed = cue('hook', 2); // "fixed"
  const cCode = cue('hook', 4); // "code."
  const cIt = cue('hook', 5); // "It"
  const cShipped = cue('hook', 6); // "shipped"
  const cYour = cue('hook', 7); // "your"
  const cLaptop = cue('hook', 8); // "laptop"
  const cInstead = cue('hook', 9); // "instead."

  const shellIn = enterAt(frame, cDocker, 14);
  const codeIn = enterAt(frame, cDocker, 12);
  const unchangedIn = enterAt(frame, cNever, 10);
  const unchangedPop = springPop(frame, fps, cFixed, 11, 235, 0.65);
  const codePulse = hit(frame, cCode, 8, 0.55);
  const boxIn = enterAt(frame, cIt, 12);
  const laptopIn = enterAt(frame, cIt + 2, 10);
  const closeP = tween(frame, cYour, 14, 0, 1);
  const boxPop = springPop(frame, fps, cYour, 12, 220, 0.65);
  const laptopPop = springPop(frame, fps, cLaptop, 11, 235, 0.65);
  const shippedIn = enterAt(frame, cInstead, 10);
  const shippedPop = springPop(frame, fps, cInstead, 11, 235, 0.65);

  const buddyHop =
    -5 * hit(frame, cYour + 1, 8, 0.55) - 5 * hit(frame, cInstead + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cInstead, 6, 8, 0.85);

  return (
    <Layout beatIndex={0}>
      <SceneCard
        title="docker build ."
        reveal={[
          {at: cDocker, bottom: 176},
          {at: cIt, bottom: 452},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — untouched code card */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 158,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '0 20px',
            ...riseStyle(codeIn, 16),
          }}
        >
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 22,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.24)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <FileCode size={50} weight="bold" color={COLORS.accent} />
          </div>
          <div style={{minWidth: 0}}>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 42,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              app.js
            </div>
            <div
              style={{
                marginTop: 12,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div
                style={{
                  width: 196,
                  height: 9,
                  borderRadius: 5,
                  backgroundColor: COLORS.ink,
                  opacity: 0.82,
                }}
              />
              <div
                style={{
                  width: 142,
                  height: 9,
                  borderRadius: 5,
                  backgroundColor: COLORS.accent,
                  opacity: 0.6,
                }}
              />
              <div
                style={{
                  width: 226,
                  height: 9,
                  borderRadius: 5,
                  backgroundColor: COLORS.ink,
                  opacity: 0.3,
                }}
              />
            </div>
          </div>
          <div
            style={{
              marginLeft: 'auto',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 9,
              height: 58,
              padding: '0 18px',
              borderRadius: 16,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.34)',
              opacity: unchangedIn,
              transform: `translateY(${(1 - unchangedIn) * 8}px) scale(${
                (0.9 + 0.1 * unchangedPop) * (1 + 0.03 * codePulse)
              })`,
              transformOrigin: 'center center',
            }}
          >
            <CheckCircle size={30} weight="fill" color={COLORS.accent} />
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: 0.6,
                lineHeight: 1,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
              }}
            >
              UNCHANGED
            </span>
          </div>
        </div>

        {/* 2 — parcel box closes around the laptop */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 192,
            width: 782,
            height: 260,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${COLORS.cardBorder}`,
            boxShadow: '0 8px 20px rgba(13,15,20,0.05)',
            overflow: 'hidden',
            ...riseStyle(boxIn, 16),
          }}
        >
          {/* box illustration stage */}
          <div
            style={{
              position: 'absolute',
              left: 22,
              top: 18,
              width: 300,
              height: 224,
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 52,
                top: 8,
                zIndex: 1,
                opacity: laptopIn,
                transform: `translate(${(1 - laptopIn) * -14}px, ${
                  closeP * 74
                }px) scale(${(0.94 + 0.06 * laptopIn) * (1 + 0.03 * laptopPop)})`,
                transformOrigin: 'center center',
              }}
            >
              <LaptopGlyph width={196} />
            </div>
            <div
              style={{
                position: 'absolute',
                left: 8,
                top: 26,
                zIndex: 2,
                transform: `scale(${0.92 + 0.08 * boxPop})`,
                transformOrigin: 'center bottom',
              }}
            >
              <ShippingBoxGlyph width={256} open={1 - closeP} />
            </div>
          </div>

          {/* copy */}
          <div
            style={{
              position: 'absolute',
              left: 344,
              top: 22,
              width: 414,
            }}
          >
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 25,
                fontWeight: 700,
                letterSpacing: 1.2,
                lineHeight: 1,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              INSTEAD
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: headingFontFamily,
                fontSize: 62,
                fontWeight: 700,
                letterSpacing: '-0.04em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
                display: 'inline-block',
                transform: `scale(${0.92 + 0.08 * laptopPop})`,
                transformOrigin: 'left center',
              }}
            >
              your laptop
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: headingFontFamily,
                fontSize: 30,
                fontWeight: 600,
                letterSpacing: '-0.015em',
                lineHeight: 1.1,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              packed as-is
            </div>
            <div
              style={{
                marginTop: 22,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                height: 62,
                padding: '0 22px',
                borderRadius: 18,
                backgroundColor: COLORS.accent,
                boxShadow: '0 10px 22px rgba(47,91,255,0.24)',
                opacity: shippedIn,
                transform: `translateY(${(1 - shippedIn) * 10}px) scale(${
                  0.86 + 0.14 * shippedPop
                })`,
                transformOrigin: 'left center',
              }}
            >
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 30,
                  fontWeight: 700,
                  letterSpacing: 1.4,
                  lineHeight: 1,
                  color: '#FFFFFF',
                  whiteSpace: 'nowrap',
                }}
              >
                SHIPPED
              </span>
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
