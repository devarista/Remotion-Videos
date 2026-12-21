import type {FC} from 'react';
import {
  ArrowRight,
  CodeBlock,
  GearSix,
  Package,
} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  easeProgress,
  enterAt,
  hit,
  riseStyle,
  springPop,
  tween,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {
  ConceptCarGlyph,
  FerrisTile,
  RattleBadge,
  RoadCarGlyph,
} from '../illustrations';

const TILE_TOP = 378;
const TILE_H = 336;

/**
 * ANSWER — "Rattle borrows Rust's syntax and standard library. It still needs
 * Rust's toolchain to build. Picture a concept car on Rust's blueprint: one
 * track, x86-64 Linux. Rust is the road car. Rattle is the concept car."
 * Borrow flow (Ferris → syntax / standard library → Rattle) → still-needs
 * toolchain strip → two side-by-side analogy tiles (orange road car vs blue
 * blueprint concept car on one x86-64 Linux track) → formula strip.
 * Formula/analogy phases animate silently for narration clarity.
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cRattle = cue('answer', 0); // "Rattle"
  const cBorrows = cue('answer', 1); // "borrows"
  const cSyntax = cue('answer', 3); // "syntax"
  const cStandard = cue('answer', 5); // "standard"
  const cLibrary = cue('answer', 6); // "library."
  const cIt = cue('answer', 7); // "It"
  const cRusts2 = cue('answer', 10); // "Rust's"
  const cTo = cue('answer', 12); // "to"
  const cBuild = cue('answer', 13); // "build."
  const cPicture = cue('answer', 14); // "Picture"
  const cConcept = cue('answer', 16); // "concept"
  const cBlueprint = cue('answer', 20); // "blueprint:"
  const cOne = cue('answer', 21); // "one"
  const cTrack = cue('answer', 22); // "track,"
  const cX86 = cue('answer', 23); // "x86-64"
  const cLinux = cue('answer', 24); // "Linux."
  const cRoad = cue('answer', 28); // "road"
  const cCar1 = cue('answer', 29); // "car."
  const cRattle2 = cue('answer', 30); // "Rattle"
  const cConcept2 = cue('answer', 33); // "concept"
  const cCar2 = cue('answer', 34); // "car."

  const shellIn = enterAt(frame, cRattle, 14);
  const borrowRowIn = enterAt(frame, cRattle, 12);
  const arrowP = easeProgress(frame, cBorrows, 18);
  const syntaxIn = enterAt(frame, cSyntax, 11);
  const syntaxPop = springPop(frame, fps, cLibrary, 11, 235, 0.65);
  const stdIn = enterAt(frame, cStandard, 11);
  const stdPop = springPop(frame, fps, cLibrary + 2, 11, 235, 0.65);
  const needsIn = enterAt(frame, cIt, 12);
  const toolchainIn = enterAt(frame, cRusts2, 11);
  const buildArrowP = easeProgress(frame, cTo, 16);
  const buildPulse = hit(frame, cBuild, 8, 0.55);
  const analogyIn = enterAt(frame, cPicture, 12);
  const conceptDraw = easeProgress(frame, cConcept, 18);
  const conceptPulse = hit(frame, cConcept2, 7, 0.55);
  const blueprintP = easeProgress(frame, cBlueprint, 18);
  const trackP = easeProgress(frame, cTrack, 16);
  const oneTrackIn = enterAt(frame, cOne, 10);
  const trackPop = springPop(frame, fps, cTrack, 11, 235, 0.65);
  const signIn = enterAt(frame, cX86, 10);
  const signPop = springPop(frame, fps, cLinux, 11, 235, 0.65);
  const roadCarP = tween(frame, cRoad, 14, 0, 1);
  const roadPop = springPop(frame, fps, cCar1, 11, 235, 0.65);
  const leftFooterIn = enterAt(frame, cCar1, 10);
  const rattleTilePop = springPop(frame, fps, cConcept2, 11, 235, 0.65);
  const rightFooterIn = enterAt(frame, cConcept2, 10);
  const formulaIn = enterAt(frame, cRattle2, 11);
  const formulaPop = springPop(frame, fps, cRattle2 + 1, 11, 235, 0.65);
  const formulaPulse = hit(frame, cCar2, 8, 0.55);

  const buddyHop =
    -5 * hit(frame, cLibrary + 1, 8, 0.55) -
    5 * hit(frame, cBuild + 1, 8, 0.55) -
    5 * hit(frame, cCar2 + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cCar2, 6, 8, 0.85);

  return (
    <Layout beatIndex={4}>
      <SceneCard
        title="road car + concept car"
        reveal={[
          {at: cRattle, bottom: 104},
          {at: cSyntax, bottom: 198},
          {at: cIt, bottom: 360},
          {at: cPicture, bottom: 714},
          {at: cRattle2, bottom: 812},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — borrows: Ferris -> syntax + standard library -> Rattle */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 180,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '14px 18px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              height: 62,
              ...riseStyle(borrowRowIn, 12),
            }}
          >
            <FerrisTile size={58} />
            <div
              style={{
                position: 'relative',
                width: 74,
                height: 34,
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 16,
                  width: '100%',
                  height: 4,
                  borderRadius: 2,
                  backgroundColor: 'rgba(47,91,255,0.24)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 16,
                  width: '100%',
                  height: 4,
                  borderRadius: 2,
                  backgroundColor: COLORS.accent,
                  transformOrigin: 'left center',
                  transform: `scaleX(${arrowP})`,
                }}
              />
              <ArrowRight
                size={28}
                weight="bold"
                color={COLORS.accent}
                style={{
                  position: 'absolute',
                  right: -6,
                  top: 3,
                  opacity: arrowP,
                  transform: `translateX(${(1 - arrowP) * -6}px)`,
                }}
              />
            </div>
            <RattleBadge size={58} />
            <span
              style={{
                marginLeft: 6,
                fontFamily: monoFontFamily,
                fontSize: 27,
                fontWeight: 700,
                letterSpacing: 1.2,
                color: COLORS.accent,
                lineHeight: 1,
                whiteSpace: 'nowrap',
                opacity: arrowP,
              }}
            >
              BORROWS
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
              std + syntax
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              marginTop: 14,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                height: 58,
                padding: '0 18px',
                borderRadius: 16,
                backgroundColor: COLORS.accentSoft,
                border: '2px solid rgba(47,91,255,0.34)',
                opacity: syntaxIn,
                transform: `translateY(${(1 - syntaxIn) * 10}px) scale(${
                  0.9 + 0.1 * syntaxPop
                })`,
              }}
            >
              <CodeBlock size={29} weight="fill" color={COLORS.accent} />
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 33,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: COLORS.accent,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                syntax
              </span>
            </div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                height: 58,
                padding: '0 18px',
                borderRadius: 16,
                backgroundColor: COLORS.accentSoft,
                border: '2px solid rgba(47,91,255,0.34)',
                opacity: stdIn,
                transform: `translateY(${(1 - stdIn) * 10}px) scale(${
                  0.9 + 0.1 * stdPop
                })`,
              }}
            >
              <Package size={29} weight="fill" color={COLORS.accent} />
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 33,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: COLORS.accent,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                standard library
              </span>
            </div>
          </div>
        </div>

        {/* 2 — still needs Rust's toolchain to build */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 214,
            width: 782,
            height: 146,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${COLORS.cardBorder}`,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '0 18px',
            ...riseStyle(needsIn, 16),
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              height: 78,
              padding: '0 14px',
              borderRadius: 18,
              backgroundColor: '#FFF1EB',
              border: '2px solid rgba(232,69,28,0.30)',
              opacity: toolchainIn,
              transform: `translateY(${(1 - toolchainIn) * 8}px)`,
            }}
          >
            <FerrisTile size={50} />
            <div>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 31,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                toolchain
              </div>
              <div
                style={{
                  marginTop: 6,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  lineHeight: 1,
                  color: '#B43812',
                  whiteSpace: 'nowrap',
                }}
              >
                <GearSix size={19} weight="fill" color={COLORS.rust} />
                STILL REQUIRED
              </div>
            </div>
          </div>

          <div style={{position: 'relative', width: 118, height: 64, flexShrink: 0}}>
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 34,
                width: '100%',
                height: 4,
                borderRadius: 2,
                backgroundColor: 'rgba(47,91,255,0.22)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 34,
                width: '100%',
                height: 4,
                borderRadius: 2,
                backgroundColor: COLORS.accent,
                transformOrigin: 'left center',
                transform: `scaleX(${buildArrowP})`,
              }}
            />
            <ArrowRight
              size={28}
              weight="bold"
              color={COLORS.accent}
              style={{
                position: 'absolute',
                right: -4,
                top: 21,
                opacity: buildArrowP,
                transform: `translateX(${(1 - buildArrowP) * -6}px)`,
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.accent,
                lineHeight: 1,
                whiteSpace: 'nowrap',
                opacity: buildArrowP,
              }}
            >
              to build
            </span>
          </div>

          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 62,
              height: 62,
              borderRadius: 18,
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(47,91,255,0.30)',
              flexShrink: 0,
              transform: `scale(${1 + 0.05 * buildPulse})`,
            }}
          >
            <RattleBadge size={50} />
          </span>
        </div>

        {/* 3 — analogy tiles: road car (Rust) vs concept car (Rattle) */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: TILE_TOP,
            width: 782,
            height: TILE_H,
            ...riseStyle(analogyIn, 16),
          }}
        >
          {/* left tile: ROAD CAR (Rust) */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 382,
              height: TILE_H,
              boxSizing: 'border-box',
              borderRadius: 24,
              backgroundColor: '#FFF1EB',
              border: '2px solid rgba(232,69,28,0.32)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 14,
                top: 12,
                right: 14,
                height: 34,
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
                  backgroundColor: COLORS.rust,
                }}
              />
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 25,
                  fontWeight: 700,
                  letterSpacing: 1.2,
                  color: COLORS.rust,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                ROAD CAR
              </span>
              <span
                style={{
                  marginLeft: 'auto',
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 600,
                  color: '#B43812',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                built to ship
              </span>
            </div>

            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 54,
                height: 124,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {frame < cRoad ? (
                <span
                  style={{
                    fontFamily: headingFontFamily,
                    fontSize: 88,
                    fontWeight: 700,
                    color: 'rgba(232,69,28,0.22)',
                    lineHeight: 1,
                  }}
                >
                  ?
                </span>
              ) : null}
              <div
                style={{
                  position: 'absolute',
                  opacity: roadCarP,
                  transform: `translateX(${(1 - roadCarP) * -42}px)`,
                }}
              >
                <RoadCarGlyph width={260} />
              </div>
            </div>

            <div
              style={{
                position: 'absolute',
                right: 14,
                bottom: 12,
                left: 14,
                height: 52,
                borderRadius: 16,
                backgroundColor: '#FFFFFF',
                border: '2px solid rgba(232,69,28,0.30)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                opacity: leftFooterIn,
                transform: `translateY(${(1 - leftFooterIn) * 8}px) scale(${
                  0.86 + 0.14 * roadPop
                })`,
              }}
            >
              <FerrisTile size={38} />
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
                = ROAD CAR
              </span>
            </div>
          </div>

          {/* right tile: CONCEPT CAR (Rattle) */}
          <div
            style={{
              position: 'absolute',
              left: 400,
              top: 0,
              width: 382,
              height: TILE_H,
              boxSizing: 'border-box',
              borderRadius: 24,
              backgroundColor: '#F4F7FF',
              border: '2px solid rgba(47,91,255,0.34)',
              overflow: 'hidden',
            }}
          >
            {/* blueprint grid draws in on "blueprint:" */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage:
                  'linear-gradient(rgba(47,91,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(47,91,255,0.08) 1px, transparent 1px)',
                backgroundSize: '26px 26px',
                opacity: blueprintP,
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 14,
                top: 12,
                right: 14,
                height: 34,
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
                CONCEPT CAR
              </span>
              <span
                style={{
                  marginLeft: 'auto',
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 600,
                  color: COLORS.accent,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                blueprint
              </span>
            </div>

            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 48,
                height: 120,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  transform: `scale(${1 + 0.03 * conceptPulse})`,
                }}
              >
                <ConceptCarGlyph width={248} draw={conceptDraw} />
              </div>
            </div>

            {/* single narrow test track */}
            <div
              style={{
                position: 'absolute',
                left: 67,
                top: 172,
                width: 248,
                height: 16,
                boxSizing: 'border-box',
                borderRadius: 8,
                backgroundColor: '#E3EAFF',
                border: '2px dashed rgba(47,91,255,0.50)',
                transformOrigin: 'center center',
                transform: `scaleX(${trackP})`,
                opacity: frame >= cTrack ? 1 : 0,
              }}
            />

            {/* ONE TRACK label */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 190,
                textAlign: 'center',
                opacity: oneTrackIn,
                transform: `scale(${0.9 + 0.1 * trackPop})`,
              }}
            >
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: 1.4,
                  color: COLORS.accent,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                ONE TRACK
              </span>
            </div>

            {/* x86-64 Linux track sign */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 214,
                display: 'flex',
                justifyContent: 'center',
                opacity: signIn,
                transform: `translateY(${(1 - signIn) * 8}px)`,
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  height: 42,
                  padding: '0 14px',
                  borderRadius: 12,
                  backgroundColor: '#FFFFFF',
                  border: '2px solid rgba(47,91,255,0.34)',
                  fontFamily: monoFontFamily,
                  fontSize: 26,
                  fontWeight: 700,
                  color: COLORS.accent,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  transform: `scale(${0.9 + 0.1 * signPop})`,
                }}
              >
                x86-64 Linux
              </span>
            </div>

            <div
              style={{
                position: 'absolute',
                left: 14,
                right: 14,
                bottom: 12,
                height: 52,
                borderRadius: 16,
                backgroundColor: '#FFFFFF',
                border: '2px solid rgba(47,91,255,0.32)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                opacity: rightFooterIn,
                transform: `translateY(${(1 - rightFooterIn) * 8}px) scale(${
                  0.86 + 0.14 * rattleTilePop
                })`,
              }}
            >
              <RattleBadge size={40} />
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
                = CONCEPT CAR
              </span>
            </div>
          </div>
        </div>

        {/* 4 — formula strip */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 730,
            width: 782,
            height: 82,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: '#0D0F14',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            opacity: formulaIn,
            transform: `translateY(${(1 - formulaIn) * 12}px) scale(${
              (0.95 + 0.05 * formulaPop) * (1 + 0.012 * formulaPulse)
            })`,
          }}
        >
          <FerrisTile size={46} />
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 32,
              fontWeight: 700,
              color: '#FFFFFF',
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            =
          </span>
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: COLORS.rustBright,
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            ROAD CAR
          </span>
          <span
            style={{
              width: 2,
              height: 38,
              backgroundColor: 'rgba(255,255,255,0.22)',
              margin: '0 4px',
            }}
          />
          <RattleBadge size={44} />
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 32,
              fontWeight: 700,
              color: '#FFFFFF',
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            =
          </span>
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: COLORS.accentBright,
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            CONCEPT CAR
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
