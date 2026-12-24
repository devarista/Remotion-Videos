import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {WrongStamp} from '../../../../src/shared/components/WrongStamp';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  easeProgress,
  enterAt,
  hit,
  riseStyle,
  springPop,
} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
import {cue} from '../cues';
import {PhysicalPrCard} from './PhysicalPrCard';

const LIME = '#FF8A3D';

/**
 * DELAY 1 — v3 example style. The wrong-belief panel lands on "slowly" and
 * dims when the stamp slams in on "queue"; below it the LinearB chip and
 * heading set up the queue lane — ghost slabs stacked behind the physical
 * PR card, a glass gate strip at its right edge, and the NO OWNER callout
 * leader-lining to the empty owner slot on "Nobody". Camera push-in +
 * rack-focus blur-in under the whole beat, as in the Hook.
 */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const beatDuration = BEATS[1].durationInFrames;
  const cSlowly = cue('delay1', 6);
  const cLinearB = cue('delay1', 7);
  const cWait = cue('delay1', 10);
  const cThe = cue('delay1', 11);
  const cQueue = cue('delay1', 16);
  const cNobody = cue('delay1', 17);

  const cameraScale = 1.02 + 0.05 * easeProgress(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const panelIn = enterAt(frame, cSlowly, 12);
  const kickerIn = enterAt(frame, cSlowly, 12);
  const beliefIn = enterAt(frame, cSlowly, 12);
  const dimIn = enterAt(frame, cQueue, 8);
  const beliefOpacity = beliefIn * (1 - 0.55 * dimIn);

  const pop = springPop(frame, fps, cQueue, 10, 240, 0.6);
  const popClamped = Math.min(1, pop);
  const stampOpacity = Math.min(1, pop * 2.2);
  const stampTransform = `rotate(${-8 - 10 * (1 - popClamped)}deg) scale(${1.34 - 0.34 * popClamped})`;

  const chipIn = enterAt(frame, cLinearB, 12);
  const headingIn = enterAt(frame, cWait, 12);

  const laneIn = enterAt(frame, cThe, 14);
  // Stacking animation: ghost cards slide in one-by-one behind the hero
  // card on "queue", staggered 7f apart (full opacity once stacked).
  const ghostPs = [0, 1, 2].map((i) => easeProgress(frame, cQueue + i * 7, 14));

  const lanePulse = 1 + 0.06 * hit(frame, cNobody, 8, 0.5);

  const calloutIn = enterAt(frame, cNobody, 10);
  const leaderIn = enterAt(frame, cNobody, 12);

  return (
    <AbsoluteFill style={{backgroundColor: 'transparent'}}>
      {/* camera wrapper: slow push-in + rack-focus blur-in over the beat */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 1450,
          transform: `scale(${cameraScale})`,
          transformOrigin: 'center 40%',
          filter: `blur(${cameraBlur}px)`,
        }}
      >
        <div
          style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-start',
            paddingTop: 620,
            boxSizing: 'border-box',
          }}
        >
          {/* wrong-belief panel (relative; the stamp is clipped inside it) */}
          <div
            style={{
              ...riseStyle(panelIn, 24),
              position: 'relative',
              overflow: 'hidden',
              width: 876,
              height: 210,
              backgroundColor: '#1E1E1E',
              border: '1.5px solid rgba(255,255,255,0.14)',
              borderRadius: 18,
              padding: '28px 34px',
              boxSizing: 'border-box',
            }}
          >
            <div style={{opacity: beliefOpacity, maxWidth: 540}}>
              <div
                style={{
                  fontFamily: monoFontFamily,
                  fontWeight: 700,
                  fontSize: 21,
                  letterSpacing: 3,
                  color: '#A3A3A3',
                  whiteSpace: 'nowrap',
                  opacity: kickerIn,
                }}
              >
                THE USUAL STORY
              </div>
              <div
                style={{
                  marginTop: 16,
                  fontFamily: headingFontFamily,
                  fontWeight: 700,
                  fontSize: 44,
                  lineHeight: '52px',
                  color: '#EDEDED',
                }}
              >
                Reviewers read AI code slowly
              </div>
            </div>
            {pop > 0.001 ? (
              <div
                style={{
                  position: 'absolute',
                  right: 16,
                  top: 10,
                  width: 190,
                  height: 190,
                  opacity: stampOpacity,
                  transform: stampTransform,
                  transformOrigin: 'center center',
                }}
              >
                <WrongStamp size={190} />
              </div>
            ) : null}
          </div>

          {/* chip + heading */}
          <div
            style={{
              marginTop: 36,
              display: 'flex',
              alignItems: 'center',
              gap: 18,
            }}
          >
            <span
              style={{
                ...riseStyle(chipIn, 16),
                display: 'flex',
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 24,
                letterSpacing: 2,
                color: LIME,
                backgroundColor: 'transparent',
                border: '1.5px solid rgba(255,138,61,0.5)',
                borderRadius: 999,
                padding: '9px 20px',
                whiteSpace: 'nowrap',
              }}
            >
              LINEARB TRACED IT
            </span>
            <div
              style={{
                ...riseStyle(headingIn, 16),
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 42,
                lineHeight: '48px',
                color: '#EDEDED',
                whiteSpace: 'nowrap',
              }}
            >
              The wait = the queue
            </div>
          </div>

          {/* queue lane: ghost slabs behind the hero card, glass gate right */}
          <div
            style={{
              ...riseStyle(laneIn, 24),
              marginTop: 110,
              position: 'relative',
              width: 700,
              height: 297,
            }}
          >
            <div
              style={{
                position: 'relative',
                width: 660,
                height: 297,
                transform: `scale(${lanePulse})`,
                transformOrigin: 'center center',
              }}
            >
              {/* ghost slabs: slide in and stack behind the hero card on
                  "queue", staggered — full opacity once stacked */}
              {[
                [12, 9],
                [24, 18],
                [36, 27],
              ].map(([gx, gy], i) => {
                const p = ghostPs[i];
                return (
                  <div
                    key={i}
                    style={{
                      position: 'absolute',
                      left: gx,
                      top: gy,
                      width: 660,
                      height: 297,
                      borderRadius: 18,
                      backgroundColor: '#1E1E1E',
                      border: '1.5px solid rgba(255,255,255,0.18)',
                      opacity: p,
                      transform: `translate(${(1 - p) * 84}px, ${(1 - p) * -36}px)`,
                    }}
                  />
                );
              })}
              {/* hero card */}
              <div style={{position: 'absolute', left: 0, top: 0}}>
                <PhysicalPrCard
                  diffProgress={1}
                  owner="none"
                  state="open"
                  width={660}
                />
              </div>
              {/* glass gate strip at the right edge */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: 120,
                  height: '100%',
                  borderRadius: '0 18px 18px 0',
                  borderLeft: '2px solid rgba(255,255,255,0.4)',
                  backgroundImage:
                    'repeating-linear-gradient(90deg, rgba(255,255,255,0.14) 0 12px, rgba(255,255,255,0.04) 12px 26px)',
                }}
              />
            </div>

            {/* NO OWNER callout above the lane's right area, leader to the slot */}
            <div
              style={{
                position: 'absolute',
                right: 84,
                top: -84,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                opacity: calloutIn,
              }}
            >
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontWeight: 700,
                  fontSize: 24,
                  letterSpacing: 4,
                  color: '#EDEDED',
                  whiteSpace: 'nowrap',
                }}
              >
                NO OWNER
              </span>
              <span
                style={{
                  display: 'block',
                  width: 2,
                  height: 36,
                  marginTop: 8,
                  backgroundColor: 'rgba(255,255,255,0.7)',
                  transform: `scaleY(${leaderIn})`,
                  transformOrigin: 'center top',
                }}
              />
              <span
                style={{
                  display: 'block',
                  width: 10,
                  height: 10,
                  marginTop: 2,
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
