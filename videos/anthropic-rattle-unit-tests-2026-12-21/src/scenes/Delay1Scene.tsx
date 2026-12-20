import type {FC} from 'react';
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

const BUBBLES = [
  {top: 18, word: 0, label: 'write more tests'},
  {top: 104, word: 2, label: 'write more tests'},
  {top: 190, word: 3, label: 'write more tests'},
];

/**
 * DELAY 1 — archetype: consensus-gap — The Missing Condition (House Style v3.8,
 * roll 5/11). "Everyone says write more tests. Nobody mentions the inputs you
 * didn't test."
 * Three identical blue advice bubbles stack; on "Nobody mentions" they dim and
 * a dashed blue slot with a big `?` opens; the tag `the missing condition` pops
 * on "inputs"; a red underline draws beneath the empty slot on "didn't test".
 * No green/orange, no WrongStamp, no expectation panel.
 */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const c0 = cue('delay1', 0); // "Everyone"
  const cNobody = cue('delay1', 5); // "Nobody"
  const cMentions = cue('delay1', 6); // "mentions"
  const cInputs = cue('delay1', 8); // "inputs"
  const cDidnt = cue('delay1', 10); // "didn't"

  const shellIn = enterAt(frame, c0, 14);
  const dimP = tween(frame, cNobody, 10, 0, 1);
  const slotIn = enterAt(frame, cNobody, 12);
  const qPop = springPop(frame, fps, cMentions, 11, 240, 0.65);
  const tagIn = enterAt(frame, cInputs, 10);
  const underlineP = easeProgress(frame, cDidnt, 18);

  const buddyHop = -5 * hit(frame, cInputs + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cInputs, 6, 8, 0.85);

  return (
    <Layout beatIndex={1}>
      <SceneCard
        title="everyone says"
        reveal={[
          {at: c0, bottom: 92},
          {at: cue('delay1', 2), bottom: 178},
          {at: cue('delay1', 3), bottom: 264},
          {at: cNobody, bottom: 438},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Three identical advice bubbles */}
        {BUBBLES.map((bubble, i) => {
          const at = cue('delay1', bubble.word);
          const p = enterAt(frame, at, 12);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 41,
                top: bubble.top,
                width: 700,
                height: 74,
                boxSizing: 'border-box',
                borderRadius: 22,
                backgroundColor: COLORS.accentSoft,
                border: '2px solid rgba(47,91,255,0.26)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: p * (1 - 0.52 * dimP),
                transform: `translateY(${(1 - p) * 18}px) scale(${
                  1 - 0.025 * dimP
                })`,
                transformOrigin: 'center center',
              }}
            >
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 36,
                  fontWeight: 700,
                  letterSpacing: '-0.015em',
                  lineHeight: 1,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                {bubble.label}
              </span>
              {/* small speech tail */}
              <span
                style={{
                  position: 'absolute',
                  left: -11,
                  top: 22,
                  width: 22,
                  height: 22,
                  backgroundColor: COLORS.accentSoft,
                  borderLeft: '2px solid rgba(47,91,255,0.26)',
                  borderBottom: '2px solid rgba(47,91,255,0.26)',
                  transform: 'rotate(45deg)',
                  borderBottomLeftRadius: 4,
                }}
              />
            </div>
          );
        })}

        {/* The missing condition: dashed slot + ? + tag + red underline */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 284,
            width: 782,
            height: 154,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: 'rgba(239,243,255,0.72)',
            border: '2.5px dashed rgba(47,91,255,0.48)',
            ...riseStyle(slotIn, 18),
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 34,
              top: 6,
              fontFamily: headingFontFamily,
              fontSize: 94,
              fontWeight: 700,
              lineHeight: 1,
              color: COLORS.accent,
              opacity: frame >= cMentions ? Math.min(1, qPop * 2.4) : 0,
              transform: `scale(${0.7 + 0.3 * qPop})`,
              transformOrigin: 'center center',
            }}
          >
            ?
          </div>
          <div
            style={{
              position: 'absolute',
              right: 20,
              top: 18,
              display: 'inline-flex',
              alignItems: 'center',
              height: 42,
              padding: '0 16px',
              borderRadius: 10,
              backgroundColor: '#FFFFFF',
              border: '1.5px solid rgba(47,91,255,0.30)',
              fontFamily: monoFontFamily,
              fontSize: 23,
              fontWeight: 700,
              letterSpacing: 0.4,
              color: COLORS.ink,
              whiteSpace: 'nowrap',
              ...riseStyle(tagIn, 10),
            }}
          >
            the missing condition
          </div>
          {/* Red underline marks only the empty slot's missing clause */}
          <div
            style={{
              position: 'absolute',
              left: 156,
              top: 112,
              width: 520,
              height: 5,
              borderRadius: 3,
              backgroundColor: COLORS.error,
              transformOrigin: 'left center',
              transform: `scaleX(${underlineP})`,
              opacity: underlineP > 0 ? 1 : 0,
            }}
          />
        </div>
      </SceneCard>
    </Layout>
  );
};
