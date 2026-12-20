import type {FC} from 'react';
import {ArrowRight, BookOpen, Bug, Gavel} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {MeterBar, SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  EASE_IN_OUT,
  easeProgress,
  enterAt,
  hit,
  riseStyle,
  springPop,
  tween,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

const TOKEN_STARTS = [34, 88, 142];
const TOKEN_TRAVEL = 542;
const BUG_SLOTS = [0, 1, 2];

/**
 * DELAY 1 — archetype: wrong-fix-shift — The Wrong Fix (House Style v3.8,
 * roll 4/11). "Everyone fixes the code reader. The rulebook stays wrong; the
 * problem moves."
 * A blue lever ("fix the code reader") pushes 3 red bug tokens from the code
 * reader tray to a "patched" tray; a second red rulebook-gaps block stays put
 * while a red meter climbs; blue tag "moved, not gone" pops on "moves".
 * No green, no orange, no WrongStamp / expectation panel.
 */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cEveryone = cue('delay1', 0); // "Everyone"
  const cFixes = cue('delay1', 1); // "fixes"
  const cRulebook = cue('delay1', 6); // "rulebook"
  const cWrong = cue('delay1', 8); // "wrong"
  const cMoves = cue('delay1', 11); // "moves"

  const shellIn = enterAt(frame, cEveryone, 14);
  const conveyorIn = enterAt(frame, cEveryone, 12);
  const leverPop = springPop(frame, fps, cFixes, 11, 235, 0.65);
  const pressDown = tween(frame, cFixes, 4, 0, 1);
  const pressUp = tween(frame, cFixes + 4, 6, 0, 1);
  const leverPress = 7 * pressDown * (1 - pressUp);
  const gapIn = enterAt(frame, cRulebook, 12);
  const meterP = easeProgress(frame, cWrong, 26);
  const meterValue = 0.16 + 0.72 * meterP;
  const tagIn = enterAt(frame, cMoves, 11);
  const tagPop = springPop(frame, fps, cMoves + 1, 11, 235, 0.65);

  const tokenTravel = BUG_SLOTS.map((i) =>
    tween(frame, cFixes + 3 + i * 3, 18, 0, 1, EASE_IN_OUT),
  );

  const buddyHop =
    -5 * hit(frame, cWrong + 2, 8, 0.55) - 5 * hit(frame, cMoves + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cMoves, 6, 8, 0.85);

  return (
    <Layout beatIndex={1}>
      <SceneCard
        title="the wrong fix"
        reveal={[
          {at: cEveryone, bottom: 226},
          {at: cRulebook, bottom: 370},
          {at: cMoves, bottom: 454},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* conveyor + lever */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 208,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            ...riseStyle(conveyorIn, 16),
          }}
        >
          {/* blue fix lever */}
          <div
            style={{
              position: 'absolute',
              left: 213,
              top: 10,
              width: 356,
              height: 50,
              borderRadius: 16,
              backgroundColor: COLORS.accent,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              color: '#FFFFFF',
              boxShadow: `0 ${10 - leverPress * 0.8}px ${20 - leverPress * 1.6}px rgba(47,91,255,0.22)`,
              transform: `translateY(${leverPress}px) scale(${0.88 + 0.12 * leverPop})`,
              transformOrigin: 'center center',
            }}
          >
            <Gavel size={27} weight="fill" color="#FFFFFF" />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: '-0.015em',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              fix the code reader
            </span>
          </div>
          {/* lever stem */}
          <div
            style={{
              position: 'absolute',
              left: 389,
              top: 60,
              width: 4,
              height: 26,
              borderRadius: 2,
              backgroundColor: 'rgba(47,91,255,0.42)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 380,
              top: 82,
              width: 0,
              height: 0,
              borderLeft: '11px solid transparent',
              borderRight: '11px solid transparent',
              borderTop: '12px solid rgba(47,91,255,0.55)',
            }}
          />

          {/* left tray */}
          <div
            style={{
              position: 'absolute',
              left: 18,
              top: 86,
              width: 204,
              height: 106,
              boxSizing: 'border-box',
              borderRadius: 18,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.30)',
              padding: '10px 12px',
            }}
          >
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 0.3,
                color: COLORS.accent,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              code reader
            </span>
          </div>

          {/* rail */}
          <div
            style={{
              position: 'absolute',
              left: 232,
              top: 154,
              width: 316,
              height: 6,
              borderRadius: 3,
              backgroundColor: 'rgba(47,91,255,0.18)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 508,
              top: 145,
              width: 0,
              height: 0,
              borderTop: '12px solid transparent',
              borderBottom: '12px solid transparent',
              borderLeft: '17px solid rgba(47,91,255,0.42)',
            }}
          />

          {/* right tray */}
          <div
            style={{
              position: 'absolute',
              right: 18,
              top: 86,
              width: 204,
              height: 106,
              boxSizing: 'border-box',
              borderRadius: 18,
              backgroundColor: '#FFFFFF',
              border: '2px dashed rgba(47,91,255,0.42)',
              padding: '10px 12px',
            }}
          >
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 0.3,
                color: COLORS.accent,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              patched
            </span>
          </div>

          {/* 3 red bug tokens slide code reader -> patched */}
          {BUG_SLOTS.map((i) => {
            const left = TOKEN_STARTS[i] + TOKEN_TRAVEL * tokenTravel[i];
            return (
              <span
                key={i}
                style={{
                  position: 'absolute',
                  left,
                  top: 130,
                  width: 42,
                  height: 42,
                  borderRadius: 21,
                  backgroundColor: COLORS.error,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 6px 12px rgba(239,68,68,0.22)',
                  zIndex: 3,
                }}
              >
                <Bug size={23} weight="fill" color="#FFFFFF" />
              </span>
            );
          })}
        </div>

        {/* 2 — the real problem stays: rulebook gaps + climbing meter */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 242,
            width: 380,
            height: 128,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: COLORS.errorSoft,
            border: '2px solid rgba(239,68,68,0.42)',
            padding: '14px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            ...riseStyle(gapIn, 16),
          }}
        >
          <div
            style={{
              width: 74,
              height: 74,
              borderRadius: 18,
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(239,68,68,0.32)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <BookOpen size={40} weight="fill" color={COLORS.error} />
          </div>
          <div style={{minWidth: 0}}>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1.04,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              rulebook gaps
            </div>
            <div
              style={{
                marginTop: 8,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                lineHeight: 1,
                color: '#D92D2D',
                whiteSpace: 'nowrap',
              }}
            >
              not fixed
            </div>
          </div>
        </div>

        {/* climbing red meter */}
        <div
          style={{
            position: 'absolute',
            left: 426,
            top: 242,
            width: 378,
            height: 128,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: '#FFFFFF',
            border: '2px solid rgba(239,68,68,0.34)',
            padding: '14px 18px',
            ...riseStyle(gapIn, 16),
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 0.8,
                color: '#D92D2D',
                lineHeight: 1,
              }}
            >
              STILL WRONG
            </span>
            <span
              style={{
                marginLeft: 'auto',
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.error,
                lineHeight: 1,
              }}
            >
              ↑
            </span>
          </div>
          <MeterBar
            value={meterValue}
            color={COLORS.error}
            track="#FCE9E9"
            height={22}
            style={{marginTop: 16}}
          />
          <div
            style={{
              marginTop: 12,
              fontFamily: headingFontFamily,
              fontSize: 27,
              fontWeight: 600,
              letterSpacing: '-0.01em',
              color: COLORS.ink,
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            keeps climbing
          </div>
        </div>

        {/* 3 — blue tag: moved, not gone */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 386,
            width: 782,
            height: 68,
            boxSizing: 'border-box',
            borderRadius: 20,
            background: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.32)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            opacity: tagIn,
            transform: `translateY(${(1 - tagIn) * 14}px) scale(${
              0.94 + 0.06 * tagPop
            })`,
          }}
        >
          <ArrowRight size={31} weight="bold" color={COLORS.accent} />
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: COLORS.accent,
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            moved, not gone
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
