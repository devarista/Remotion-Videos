import type {FC} from 'react';
import {Sparkle, Timer} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {SparkleBurst} from '../../../../src/shared/components/SparkleBurst';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  countUp,
  easeProgress,
  enterAt,
  fmtInt,
  hit,
  riseStyle,
  springPop,
  tween,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

const QUESTIONS = [
  'has_fire?',
  'format?',
  'signed?',
  'route?',
  'spam?',
  'risk?',
  'tone?',
  'owner?',
  'lang?',
  'priority?',
  'policy?',
  'tool?',
];
/** Accelerating cadence: 0, 6, 11, 15, 18, 20, 22, 24, 25, 26, 27, 28 frames after "scores". */
const STAGGER = [0, 6, 11, 15, 18, 20, 22, 24, 25, 26, 27, 28];

/**
 * REHOOK — "Gemini Decision 2 scores up to 1,000 questions in 120 to 170
 * milliseconds." Spectacle beat (quantity + speed): the model + shared-input
 * card lands on "Gemini"; on "scores" twelve typed question chips cascade in
 * an accelerating run while the counter rolls 0 → 1,000 on "up to 1,000"; on
 * "in 120 to 170" the orange latency strip opens and its numbers roll, then
 * the stopwatch snaps on "milliseconds". Orange = hero latency stat; blue =
 * chips/labels; no red.
 */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cGemini = cue('rehook', 0); // "Gemini"
  const cScores = cue('rehook', 3); // "scores"
  const cThousand = cue('rehook', 6); // "1,000"
  const cIn = cue('rehook', 8); // "in"
  const cMs = cue('rehook', 12); // "milliseconds."

  const shellIn = enterAt(frame, cGemini, 14);
  const headIn = enterAt(frame, cGemini, 12);
  const inputIn = enterAt(frame, cGemini + 4, 11);
  const counterIn = enterAt(frame, cScores, 12);
  const count = countUp(frame, cThousand, 24, 1000);
  const countPop = springPop(frame, fps, cThousand, 11, 235, 0.65);
  const stripIn = enterAt(frame, cIn, 12);
  const hundred = Math.round(countUp(frame, cIn, 30, 120));
  const seventy = Math.round(countUp(frame, cIn + 4, 30, 170));
  const msPop = springPop(frame, fps, cMs, 10, 235, 0.62);
  const msPulse = hit(frame, cMs, 8, 0.55);
  const ringP = easeProgress(frame, cMs, 20);
  const chipsDim = tween(frame, cIn, 12, 1, 0.6);

  const buddyHop =
    -6 * hit(frame, cThousand + 1, 8, 0.55) - 8 * hit(frame, cMs + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cMs, 7, 9, 0.85);

  return (
    <Layout beatIndex={3}>
      <SceneCard
        title="the switch"
        reveal={[
          {at: cGemini, bottom: 124},
          {at: cScores, bottom: 474},
          {at: cIn, bottom: 676},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — model chip + shared input card */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 106,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '0 18px',
            ...riseStyle(headIn, 14),
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 15,
                backgroundColor: COLORS.accent,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 16px rgba(47,91,255,0.22)',
              }}
            >
              <Sparkle size={30} weight="fill" color="#FFFFFF" />
            </div>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              gemini-decision-2
            </span>
          </div>
          <div
            style={{
              marginLeft: 'auto',
              height: 68,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '0 16px',
              borderRadius: 18,
              backgroundColor: COLORS.accentSoft,
              border: '1.5px solid rgba(47,91,255,0.30)',
              ...riseStyle(inputIn, 10),
            }}
          >
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: 1.0,
                color: COLORS.accent,
                lineHeight: 1.1,
                whiteSpace: 'nowrap',
              }}
            >
              1 SHARED INPUT
            </span>
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: COLORS.accent,
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.ink,
                lineHeight: 1.1,
                whiteSpace: 'nowrap',
              }}
            >
              billed once
            </span>
          </div>
        </div>

        {/* 2 — question cascade + counter */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 140,
            width: 782,
            height: 334,
            ...riseStyle(counterIn, 14),
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 16,
              height: 104,
            }}
          >
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                letterSpacing: 1.2,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              UP TO
            </span>
            <span
              style={{
                display: 'inline-block',
                fontFamily: headingFontFamily,
                fontSize: 96,
                fontWeight: 700,
                letterSpacing: '-0.045em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
                fontVariantNumeric: 'tabular-nums',
                transformOrigin: 'left bottom',
                transform: `scale(${0.92 + 0.08 * countPop})`,
              }}
            >
              {fmtInt(count)}
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 38,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: COLORS.ink,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              questions
            </span>
            <span
              style={{
                marginLeft: 'auto',
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1.0,
                color: COLORS.accent,
                padding: '10px 16px',
                borderRadius: 999,
                backgroundColor: COLORS.accentSoft,
                border: '1.5px solid rgba(47,91,255,0.28)',
                whiteSpace: 'nowrap',
              }}
            >
              ONE PASS
            </span>
          </div>

          <div
            style={{
              marginTop: 14,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 10,
              width: 782,
              opacity: chipsDim,
            }}
          >
            {QUESTIONS.map((q, i) => {
              const qIn = enterAt(frame, cScores + STAGGER[i], 10);
              return (
                <div
                  key={q}
                  style={{
                    height: 46,
                    boxSizing: 'border-box',
                    borderRadius: 14,
                    backgroundColor: COLORS.accentSoft,
                    border: '1.5px solid rgba(47,91,255,0.28)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: monoFontFamily,
                    fontSize: 24,
                    fontWeight: 600,
                    color: COLORS.accent,
                    whiteSpace: 'nowrap',
                    ...riseStyle(qIn, 12),
                  }}
                >
                  {q}
                </div>
              );
            })}
          </div>
        </div>

        {/* 3 — orange latency strip (hero stat) */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 486,
            width: 782,
            height: 190,
            boxSizing: 'border-box',
            borderRadius: 26,
            backgroundColor: '#FFF1EB',
            border: '2px solid rgba(232,69,28,0.30)',
            display: 'flex',
            alignItems: 'center',
            gap: 22,
            padding: '0 24px',
            ...riseStyle(stripIn, 16),
          }}
        >
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 22,
              backgroundColor: COLORS.rust,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 10px 20px rgba(232,69,28,0.24)',
            }}
          >
            <Timer size={48} weight="fill" color="#FFFFFF" />
          </div>
          <div style={{minWidth: 0, flex: 1}}>
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: 1.4,
                color: COLORS.rust,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              END-TO-END LATENCY
            </div>
            <div
              style={{
                position: 'relative',
                display: 'inline-block',
                marginTop: 10,
                transformOrigin: 'left center',
                transform: `scale(${0.9 + 0.1 * msPop + 0.04 * msPulse})`,
              }}
            >
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 96,
                  fontWeight: 700,
                  letterSpacing: '-0.05em',
                  lineHeight: 0.95,
                  color: COLORS.rust,
                  whiteSpace: 'nowrap',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {hundred}–{seventy} ms
              </span>
              <span
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: -10,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: COLORS.rust,
                  transformOrigin: 'left center',
                  transform: `scaleX(${ringP})`,
                }}
              />
            </div>
          </div>
          <div
            style={{
              position: 'absolute',
              right: 96,
              top: 28,
              width: 0,
              height: 0,
            }}
          >
            <SparkleBurst
              t={frame >= cMs && frame <= cMs + 16 ? frame - cMs : null}
              items={[
                {x: 0, y: 0, dx: -46, dy: -30, s: 24, color: COLORS.rust},
                {x: 4, y: -2, dx: 40, dy: -34, s: 22, color: COLORS.rustBright, d: 1},
                {x: 2, y: 4, dx: 38, dy: 28, s: 20, color: COLORS.accent, d: 2},
                {x: -2, y: 4, dx: -40, dy: 30, s: 20, color: COLORS.rust, d: 1},
              ]}
            />
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
