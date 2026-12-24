import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {WrongStamp} from '../../../../src/shared/components/WrongStamp';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  enterAt,
  hit,
  riseStyle,
  springPop,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {GlassPrCard} from './GlassPrCard';

const INK = '#EAF0FF';
const BLUE = '#5B8CFF';
const RED = '#FF5A5A';

/**
 * DELAY 1 — new dark cinematic format. The
 * wrong-belief panel stamps in on "queue"; below it the LinearB chip and
 * heading land, and the hero glass card waits behind the glass queue gate,
 * its empty owner slot pulsing on "Nobody".
 */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cYou = cue('delay1', 0);
  const cSlowly = cue('delay1', 6);
  const cLinearB = cue('delay1', 7);
  const cWait = cue('delay1', 10);
  const cThe = cue('delay1', 11);
  const cQueue = cue('delay1', 16);
  const cNobody = cue('delay1', 17);

  const panelIn = enterAt(frame, cYou, 12);
  const beliefIn = enterAt(frame, cSlowly, 12);
  const chipIn = enterAt(frame, cLinearB, 12);
  const headingIn = enterAt(frame, cWait, 12);
  const laneIn = enterAt(frame, cThe, 14);

  const pop = springPop(frame, fps, cQueue, 10, 240, 0.6);
  const popClamped = Math.min(1, pop);
  const stampOpacity = Math.min(1, pop * 2.2);
  const stampTransform = `rotate(${-8 - 10 * (1 - popClamped)}deg) scale(${1.34 - 0.34 * popClamped})`;

  const dimIn = enterAt(frame, cQueue, 8);
  const beliefOpacity = beliefIn * (1 - 0.45 * dimIn);

  const ownerPulse = 1 + 0.1 * hit(frame, cNobody, 6, 0.55);

  return (
    <AbsoluteFill style={{backgroundColor: 'transparent'}}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 1450,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* wrong-belief panel (relative; the stamp is clipped inside it) */}
        <div
          style={{
            ...riseStyle(panelIn, 24),
            position: 'relative',
            overflow: 'hidden',
            width: 876,
            height: 232,
            backgroundColor: 'rgba(255,90,90,0.10)',
            border: '1.5px solid rgba(255,90,90,0.35)',
            borderRadius: 20,
            boxShadow: '0 32px 80px rgba(0,0,0,0.45)',
            padding: '30px 34px',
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
                color: RED,
                whiteSpace: 'nowrap',
              }}
            >
              THE USUAL STORY
            </div>
            <div
              style={{
                marginTop: 16,
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 46,
                lineHeight: '54px',
                color: INK,
              }}
            >
              Reviewers read AI code slowly
            </div>
          </div>
          {pop > 0.001 ? (
            <div
              style={{
                position: 'absolute',
                right: 14,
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
              color: BLUE,
              backgroundColor: 'rgba(47,91,255,0.18)',
              border: '1.5px solid rgba(91,140,255,0.45)',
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
              color: INK,
              whiteSpace: 'nowrap',
            }}
          >
            The wait = the queue
          </div>
        </div>

        {/* queue lane: hero card behind the glass gate, box sized to the card */}
        <div
          style={{
            ...riseStyle(laneIn, 24),
            marginTop: 34,
            position: 'relative',
            width: 600,
            height: 270,
          }}
        >
          <div
            style={{
              transform: `scale(${ownerPulse})`,
              transformOrigin: 'top left',
              width: 600,
              height: 270,
            }}
          >
            <GlassPrCard diffProgress={1} owner="none" state="open" width={600} />
          </div>
          <div
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: 210,
              height: '100%',
              borderRadius: '0 20px 20px 0',
              borderLeft: '3px solid rgba(91,140,255,0.6)',
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(91,140,255,0.22) 0 14px, rgba(91,140,255,0.06) 14px 30px)',
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
