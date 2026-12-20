import type {FC} from 'react';
import {
  CheckCircle,
  HourglassMedium,
  Question,
  ShieldCheck,
} from '@phosphor-icons/react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {enterAt, hit, riseStyle, wiggle} from '../../../../src/shared/motion';
import {cue} from '../cues';

const ROOM_X = [24, 278, 532];
const ROOM_W = 226;
const ROOM_H = 120;
const BEAM_POS = [
  {left: 68, top: 42},
  {left: 130, top: 42},
  {left: 68, top: 82},
  {left: 130, top: 82},
];

/**
 * CLOSING — "What do you think? Proofs over tests, or too early?"
 * Reuses the Answer blueprint (green beam checks, red `spec ?` tag) and opens
 * two level, unselected option cards: `PROOFS OVER TESTS?` and `TOO EARLY?`.
 * No balance-scale prop, no verdict pill, no selection tilt.
 */
export const ClosingScene: FC = () => {
  const frame = useCurrentFrame();

  const cWhat = cue('closing', 0); // "What"
  const cThink = cue('closing', 3); // "think"
  const cProofs = cue('closing', 4); // "Proofs"
  const cTests = cue('closing', 6); // "tests"
  const cOr = cue('closing', 7); // "or"

  const shellIn = enterAt(frame, cWhat, 14);
  const sheetIn = enterAt(frame, cWhat, 12);
  const proofsIn = enterAt(frame, cProofs, 12);
  const earlyIn = enterAt(frame, cOr, 12);

  const proofsPulse = hit(frame, cTests, 8, 0.55);
  const questionPulse = hit(frame, cThink, 8, 0.55);

  const buddyHop = -5 * hit(frame, cProofs + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cProofs, 6, 8, 0.85);

  return (
    <Layout beatIndex={6}>
      <SceneCard
        title="what do you think?"
        reveal={[
          {at: cWhat, bottom: 210},
          {at: cProofs, bottom: 330},
          {at: cOr, bottom: 444},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* compact blueprint payoff illustration */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 20,
            width: 782,
            height: 190,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#F4F7FF',
            border: '2.5px solid rgba(47,91,255,0.38)',
            overflow: 'hidden',
            ...riseStyle(sheetIn, 16),
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'linear-gradient(rgba(47,91,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(47,91,255,0.08) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 16,
              top: 10,
              width: 750,
              height: 34,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 700,
                letterSpacing: 0.5,
                color: COLORS.accent,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              CONTRACT = BLUEPRINT
            </span>
            <span
              style={{
                marginLeft: 'auto',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                height: 32,
                padding: '0 10px',
                borderRadius: 9,
                backgroundColor: COLORS.errorSoft,
                border: '1.5px solid rgba(239,68,68,0.40)',
                fontFamily: monoFontFamily,
                fontSize: 21,
                fontWeight: 700,
                color: '#D92D2D',
                whiteSpace: 'nowrap',
                transform: `scale(${1 + 0.06 * questionPulse})`,
              }}
            >
              <Question size={19} weight="bold" color={COLORS.error} />
              spec ?
            </span>
          </div>

          {ROOM_X.map((rx, roomIdx) => (
            <div
              key={rx}
              style={{
                position: 'absolute',
                left: rx,
                top: 50,
                width: ROOM_W,
                height: ROOM_H,
                boxSizing: 'border-box',
                borderRadius: 16,
                backgroundColor: 'rgba(255,255,255,0.80)',
                border: '2px solid rgba(47,91,255,0.42)',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  left: 10,
                  top: 7,
                  fontFamily: monoFontFamily,
                  fontSize: 20,
                  fontWeight: 700,
                  color: COLORS.secondary,
                  lineHeight: 1,
                }}
              >
                room {roomIdx + 1}
              </span>
              {BEAM_POS.map((bp, beamIdx) => (
                <div
                  key={beamIdx}
                  style={{
                    position: 'absolute',
                    left: bp.left,
                    top: bp.top,
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    backgroundColor: COLORS.passSoft,
                    border: `2px solid ${COLORS.pass}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <CheckCircle size={19} weight="fill" color={COLORS.pass} />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* option 1: PROOFS OVER TESTS? */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 230,
            width: 782,
            height: 100,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.32)',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '0 18px',
            opacity: proofsIn,
            transform: `translateY(${(1 - proofsIn) * 16}px)`,
          }}
        >
          <span
            style={{
              width: 46,
              height: 46,
              borderRadius: 14,
              backgroundColor: COLORS.accent,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              transform: `scale(${1 + 0.05 * proofsPulse})`,
            }}
          >
            <ShieldCheck size={29} weight="fill" color="#FFFFFF" />
          </span>
          <div>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 33,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              PROOFS OVER TESTS?
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 600,
                lineHeight: 1,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
              }}
            >
              prove every input
            </div>
          </div>
        </div>

        {/* option 2: TOO EARLY? */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 344,
            width: 782,
            height: 100,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: '#FAF9F5',
            border: '2px solid rgba(13,15,20,0.24)',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '0 18px',
            opacity: earlyIn,
            transform: `translateY(${(1 - earlyIn) * 16}px)`,
          }}
        >
          <span
            style={{
              width: 46,
              height: 46,
              borderRadius: 14,
              backgroundColor: COLORS.ink,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <HourglassMedium size={28} weight="fill" color="#FFFFFF" />
          </span>
          <div>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 33,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              TOO EARLY?
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 600,
                lineHeight: 1,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              research preview
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
