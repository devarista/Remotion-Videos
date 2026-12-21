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
import {
  ConceptCarGlyph,
  FerrisTile,
  RattleBadge,
  RoadCarGlyph,
} from '../illustrations';

const TILE_TOP = 154;
const TILE_H = 344;

/**
 * CLOSING — "What do you think? Rust killer, or lab demo?"
 * Heading enters on "What do you think?", then two side-by-side analogy
 * tiles: the orange road car gets the Ferris KILLER? option on "Rust killer";
 * the blue concept car gets the Rattle LAB DEMO? option on "or lab demo?".
 * No verdict pill; both options are left open for debate.
 */
export const ClosingScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cWhat = cue('closing', 0); // "What"
  const cThink = cue('closing', 3); // "think?"
  const cRust = cue('closing', 4); // "Rust"
  const cKiller = cue('closing', 5); // "killer,"
  const cOr = cue('closing', 6); // "or"
  const cDemo = cue('closing', 8); // "demo?"

  const shellIn = enterAt(frame, cWhat, 14);
  const headIn = enterAt(frame, cWhat, 12);
  const headPop = springPop(frame, fps, cThink, 11, 235, 0.65);
  const tilesIn = enterAt(frame, cThink, 12);
  const killerIn = enterAt(frame, cRust, 11);
  const killerPop = springPop(frame, fps, cKiller, 11, 235, 0.65);
  const demoIn = enterAt(frame, cOr, 11);
  const demoPop = springPop(frame, fps, cDemo, 11, 235, 0.65);

  const buddyHop =
    -5 * hit(frame, cKiller + 1, 8, 0.55) - 5 * hit(frame, cDemo + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cDemo, 6, 8, 0.85);

  return (
    <Layout beatIndex={6}>
      <SceneCard
        title="what do you think?"
        reveal={[
          {at: cWhat, bottom: 134},
          {at: cThink, bottom: 498},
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
            height: 116,
            boxSizing: 'border-box',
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
            top: TILE_TOP,
            width: 782,
            height: TILE_H,
            ...riseStyle(tilesIn, 16),
          }}
        >
          {/* left: road car + Ferris KILLER? option */}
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
                shipping
              </span>
            </div>

            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 58,
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <RoadCarGlyph
                width={260}
                style={{transform: 'scale(1.12)', transformOrigin: 'center center'}}
              />
            </div>

            <div
              style={{
                position: 'absolute',
                left: 14,
                right: 14,
                bottom: 12,
                height: 76,
                borderRadius: 20,
                backgroundColor: '#FFFFFF',
                border: '2px solid rgba(232,69,28,0.36)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                opacity: killerIn,
                transform: `translateY(${(1 - killerIn) * 10}px) scale(${
                  0.9 + 0.1 * killerPop
                })`,
                boxShadow: '0 6px 14px rgba(232,69,28,0.10)',
              }}
            >
              <FerrisTile size={44} />
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 46,
                  fontWeight: 700,
                  letterSpacing: '-0.035em',
                  lineHeight: 1,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                KILLER?
              </span>
            </div>
          </div>

          {/* right: concept car + Rattle LAB DEMO? option */}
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
              backgroundImage:
                'linear-gradient(rgba(47,91,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(47,91,255,0.07) 1px, transparent 1px)',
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
                one track
              </span>
            </div>

            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 58,
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <ConceptCarGlyph width={260} />
            </div>

            <div
              style={{
                position: 'absolute',
                left: 71,
                top: 186,
                width: 240,
                height: 16,
                boxSizing: 'border-box',
                borderRadius: 8,
                backgroundColor: '#E3EAFF',
                border: '2px dashed rgba(47,91,255,0.50)',
              }}
            />

            <div
              style={{
                position: 'absolute',
                left: 14,
                right: 14,
                bottom: 12,
                height: 76,
                borderRadius: 20,
                backgroundColor: '#FFFFFF',
                border: '2px solid rgba(47,91,255,0.36)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                opacity: demoIn,
                transform: `translateY(${(1 - demoIn) * 10}px) scale(${
                  0.9 + 0.1 * demoPop
                })`,
                boxShadow: '0 6px 14px rgba(47,91,255,0.10)',
              }}
            >
              <RattleBadge size={44} />
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 46,
                  fontWeight: 700,
                  letterSpacing: '-0.035em',
                  lineHeight: 1,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                LAB DEMO?
              </span>
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
