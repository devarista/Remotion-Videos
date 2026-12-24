import type {CSSProperties, FC} from 'react';
import {XCircle} from '@phosphor-icons/react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {monoFontFamily} from '../../../../src/shared/fonts';
import {
  easeProgress,
  enterAt,
  springPop,
} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
import {cue} from '../cues';
import {PhysicalPrCard} from './PhysicalPrCard';

const LIME = '#FF8A3D';
const RED = '#EA868E';
const AMBER = '#C9855B';

const CARD_W = 620;
const CARD_H = (252 * CARD_W) / 560;
const MARGIN = 26;
const FRAME_W = CARD_W + MARGIN * 2;
const FRAME_H = CARD_H + MARGIN * 2;
const ARM = 54;

/** Two heartbeats, then a long flatline. viewBox 640x70. */
const ECG_POINTS =
  '0,35 70,35 88,35 100,14 112,56 124,35 190,35 208,35 220,10 232,60 244,35 320,35 640,35';

const bracketStyle = (
  p: number,
  origin: string,
  edges: {top?: boolean; right?: boolean; bottom?: boolean; left?: boolean},
  pos: {top?: number; right?: number; bottom?: number; left?: number},
): CSSProperties => ({
  position: 'absolute',
  width: ARM,
  height: ARM,
  top: pos.top,
  right: pos.right,
  bottom: pos.bottom,
  left: pos.left,
  borderTop: edges.top
    ? '3px solid rgba(232,234,232,0.8)'
    : undefined,
  borderRight: edges.right
    ? '3px solid rgba(232,234,232,0.8)'
    : undefined,
  borderBottom: edges.bottom
    ? '3px solid rgba(232,234,232,0.8)'
    : undefined,
  borderLeft: edges.left
    ? '3px solid rgba(232,234,232,0.8)'
    : undefined,
  opacity: p,
  transform: `scale(${0.6 + 0.4 * p})`,
  transformOrigin: origin,
});

/**
 * REHOOK (v3 reference style) — the same metallic PR card, now framed by
 * camera focus brackets on "blocking". Under it an ECG line draws two
 * heartbeats then flatlines: "THE CODE?" takes a red X pop, and "THE
 * QUEUE?" lights amber on its cue word.
 */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const beatDur = BEATS[3].durationInFrames;

  const cSo = cue('rehook', 0);
  const cBlocking = cue('rehook', 5);
  const cQueue = cue('rehook', 10);

  // camera: slow push-in over the whole beat + rack-focus blur-in
  const camP = easeProgress(frame, 0, beatDur);
  const blurIn = enterAt(frame, 0, 10);

  const cardIn = enterAt(frame, cSo, 12);
  const bob = Math.sin(frame / 16) * 6;
  const bracketP = enterAt(frame, cBlocking, 10);

  const ecgP = easeProgress(frame, cSo, 40);

  const codePop = springPop(frame, fps, cBlocking, 12, 220, 0.55);
  const queueIn = enterAt(frame, cQueue, 8);
  const queueLit = frame >= cQueue;

  return (
    <AbsoluteFill style={{backgroundColor: 'transparent'}}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 1450,
          transform: `scale(${1.02 + 0.05 * camP})`,
          transformOrigin: 'center 42%',
          filter: `blur(${10 * (1 - blurIn)}px)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 380,
            left: 0,
            width: 1080,
            height: 1070,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-start',
            boxSizing: 'border-box',
            paddingTop: 260,
          }}
        >
          {/* focus-bracket frame around the card */}
          <div
            style={{
              position: 'relative',
              width: FRAME_W,
              height: FRAME_H,
              opacity: cardIn,
              transform: `translateY(${(1 - cardIn) * 24 + bob}px)`,
            }}
          >
            {/* corner brackets — scaleIn on "blocking" */}
            <div
              style={bracketStyle(
                bracketP,
                'left top',
                {top: true, left: true},
                {top: 0, left: 0},
              )}
            />
            <div
              style={bracketStyle(
                bracketP,
                'right top',
                {top: true, right: true},
                {top: 0, right: 0},
              )}
            />
            <div
              style={bracketStyle(
                bracketP,
                'left bottom',
                {bottom: true, left: true},
                {bottom: 0, left: 0},
              )}
            />
            <div
              style={bracketStyle(
                bracketP,
                'right bottom',
                {bottom: true, right: true},
                {bottom: 0, right: 0},
              )}
            />
            {/* the stuck card */}
            <div
              style={{
                position: 'absolute',
                left: MARGIN,
                top: MARGIN,
                width: CARD_W,
                height: CARD_H,
                perspective: 1000,
              }}
            >
              <PhysicalPrCard
                diffProgress={1}
                owner="none"
                state="open"
                width={CARD_W}
                tiltY={Math.sin(frame / 20) * 2}
              />
            </div>
          </div>

          {/* ECG — two beats then flatline, stroke-drawn from beat start */}
          <svg
            width="640"
            height="70"
            viewBox="0 0 640 70"
            style={{marginTop: 44, display: 'block'}}
          >
            <polyline
              points={ECG_POINTS}
              fill="none"
              stroke="rgba(255,138,61,0.18)"
              strokeWidth="4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <polyline
              points={ECG_POINTS}
              fill="none"
              stroke={LIME}
              strokeWidth="4"
              strokeLinejoin="round"
              strokeLinecap="round"
              pathLength={1000}
              strokeDasharray={1000}
              strokeDashoffset={1000 * (1 - ecgP)}
            />
          </svg>

          {/* verdict chips */}
          <div
            style={{
              marginTop: 22,
              width: 640,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            {/* THE CODE? — red X pop on "blocking" */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                opacity: Math.min(1, codePop * 2.5),
                transform: `scale(${Math.max(0.001, codePop)})`,
                transformOrigin: 'left center',
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 23,
                letterSpacing: 3,
                color: '#EDEDED',
                backgroundColor: 'rgba(18,24,31,0.85)',
                border: '1.5px solid rgba(234,134,142,0.55)',
                borderRadius: 999,
                padding: '10px 20px',
              }}
            >
              <XCircle size={22} weight="fill" color={RED} />
              THE CODE?
            </div>

            {/* THE QUEUE? — dim until "queue", then the amber border lights */}
            <div
              style={{
                opacity: queueLit ? 1 : 0.4,
                transform: `translateY(${(1 - queueIn) * 14}px)`,
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 23,
                letterSpacing: 3,
                color: queueLit ? '#EDEDED' : '#A3A3A3',
                backgroundColor: 'rgba(18,24,31,0.85)',
                border: `1.5px solid ${queueLit ? AMBER : 'rgba(201,133,91,0.25)'}`,
                borderRadius: 999,
                padding: '10px 20px',
                boxShadow: queueLit
                  ? '0 0 22px rgba(201,133,91,0.35)'
                  : 'none',
              }}
            >
              THE QUEUE?
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
