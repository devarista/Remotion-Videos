import type {FC} from 'react';
import {XCircle} from '@phosphor-icons/react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {headingFontFamily} from '../../../../src/shared/fonts';
import {enterAt, riseStyle, springPop} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {GlassPrCard} from './GlassPrCard';

const AMBER = '#F5A524';
const RED = '#F87171';
const CARD_W = 470;
const CARD_H = Math.round((252 * CARD_W) / 560);

/**
 * REHOOK — same glass PR card, now stuck at the gate. "THE CODE?" takes a
 * red X on "blocking"; "THE QUEUE?" lights amber on "queue". The amber
 * clock hand sweeps continuously so the hold never freezes.
 */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cSo = cue('rehook', 0);
  const cBlocking = cue('rehook', 5);
  const cQueue = cue('rehook', 10);

  const cardIn = enterAt(frame, cSo, 14);
  const codeIn = enterAt(frame, cBlocking, 12);
  const queueIn = enterAt(frame, cQueue, 12);
  const xPop = springPop(frame, fps, cBlocking, 12, 220, 0.55);
  const handDeg = frame * 1.05;

  return (
    <AbsoluteFill style={{backgroundColor: 'transparent'}}>
      <div
        style={{
          position: 'absolute',
          left: 102,
          right: 102,
          top: 232,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* hero glass card stuck at the gate + sweeping clock */}
        <div style={{display: 'flex', alignItems: 'flex-start'}}>
          <div
            style={{
              ...riseStyle(cardIn, 24),
              position: 'relative',
              width: CARD_W,
              height: CARD_H,
              flexShrink: 0,
            }}
          >
            <GlassPrCard diffProgress={1} owner="none" state="open" width={CARD_W} />
            <div
              style={{
                position: 'absolute',
                right: 0,
                top: 0,
                width: 110,
                height: CARD_H,
                borderRadius: '0 14px 14px 0',
                background:
                  'repeating-linear-gradient(90deg, rgba(91,140,255,0.28) 0 12px, rgba(91,140,255,0.08) 12px 26px)',
                borderLeft: '3px solid rgba(124,151,255,0.65)',
                boxSizing: 'border-box',
                pointerEvents: 'none',
              }}
            />
          </div>
          <div style={{...riseStyle(cardIn, 18), marginLeft: 'auto', flexShrink: 0}}>
            <svg width={148} height={148} viewBox="0 0 220 220" aria-hidden>
              <circle
                cx={110}
                cy={110}
                r={98}
                fill="rgba(10,16,34,0.92)"
                stroke={AMBER}
                strokeWidth={10}
              />
              <line
                x1={110}
                y1={110}
                x2={110}
                y2={42}
                stroke="#FFD166"
                strokeWidth={9}
                strokeLinecap="round"
                transform={`rotate(${handDeg} 110 110)`}
              />
              <circle cx={110} cy={110} r={11} fill={AMBER} />
            </svg>
          </div>
        </div>

        {/* hypothesis chips */}
        <div style={{marginTop: 28, display: 'flex', gap: 20, width: '100%'}}>
          <div
            style={{
              ...riseStyle(codeIn, 18),
              position: 'relative',
              flexGrow: 1,
              backgroundColor: 'rgba(13,22,42,0.72)',
              border: '2px solid rgba(226,234,255,0.16)',
              borderRadius: 16,
              padding: '20px 24px',
              height: 104,
              boxSizing: 'border-box',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 34,
                color: '#F4F7FF',
                whiteSpace: 'nowrap',
              }}
            >
              THE CODE?
            </div>
            <div
              style={{
                position: 'absolute',
                right: 18,
                top: 16,
                opacity: Math.min(1, xPop * 2),
                transform: `scale(${0.6 + 0.4 * Math.min(1, xPop)})`,
                display: xPop <= 0.001 ? 'none' : 'block',
              }}
            >
              <XCircle size={64} weight="fill" color={RED} />
            </div>
          </div>
          <div
            style={{
              ...riseStyle(queueIn, 18),
              flexGrow: 1,
              backgroundColor:
                frame >= cQueue ? 'rgba(245,165,36,0.14)' : 'rgba(13,22,42,0.72)',
              border: `2px solid ${frame >= cQueue ? AMBER : 'rgba(245,165,36,0.35)'}`,
              borderRadius: 16,
              padding: '20px 24px',
              height: 104,
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 34,
                color: AMBER,
                whiteSpace: 'nowrap',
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
