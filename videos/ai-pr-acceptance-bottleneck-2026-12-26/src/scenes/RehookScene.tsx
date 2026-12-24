import type {FC} from 'react';
import {XCircle} from '@phosphor-icons/react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {enterAt, riseStyle, springPop} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {HeroPrCard} from './HeroPrCard';

const AMBER = '#D97706';

/**
 * REHOOK — split question around the SAME hero card, now stuck at the glass
 * gate. The "code?" chip takes a red X on "blocking"; the "queue?" chip
 * lights on "queue". The amber clock hand sweeps in the corner (idle life)
 * so the hold never freezes.
 */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();

  const cSo = cue('rehook', 0);
  const cBlocking = cue('rehook', 5);
  const cQueue = cue('rehook', 10);

  const cardIn = enterAt(frame, cSo, 14);
  const codeIn = enterAt(frame, cBlocking, 12);
  const queueIn = enterAt(frame, cQueue, 12);
  const xPop = springPop(frame, 30, cBlocking, 12, 220, 0.55);
  const handDeg = -55 + frame * 1.05;
  const creep = Math.min(12, Math.max(0, (frame - cSo) * 0.12));

  return (
    <Layout beatIndex={3}>
      <SceneCard
        title="WAIT — WHICH IS IT?"
        reveal={[
          {at: cSo, bottom: 340},
          {at: cBlocking, bottom: 470},
          {at: cQueue, bottom: 580},
        ]}
      >
        {/* hero card stuck at the glass gate + sweeping clock */}
        <div style={{display: 'flex', alignItems: 'flex-start', gap: 26}}>
          <div style={{...riseStyle(cardIn, 24), position: 'relative', width: 470, height: 212, flexShrink: 0}}>
            <div style={{transform: `translateX(${-creep}px)`}}>
              <HeroPrCard diffProgress={1} owner="none" state="open" width={470} />
            </div>
            <div
              style={{
                position: 'absolute',
                right: 0,
                top: 0,
                width: 110,
                height: 212,
                borderRadius: '0 14px 14px 0',
                background:
                  'repeating-linear-gradient(90deg, rgba(47,91,255,0.16) 0 12px, rgba(47,91,255,0.05) 12px 26px)',
                borderLeft: '3px solid rgba(47,91,255,0.5)',
                boxSizing: 'border-box',
                pointerEvents: 'none',
              }}
            />
          </div>
          <div style={{...riseStyle(cardIn, 18), flexShrink: 0}}>
            <svg width={148} height={148} viewBox="0 0 220 220" aria-hidden>
              <circle cx={110} cy={110} r={98} fill="#FFFFFF" stroke={AMBER} strokeWidth={10} />
              <line
                x1={110}
                y1={110}
                x2={110}
                y2={42}
                stroke={COLORS.error}
                strokeWidth={9}
                strokeLinecap="round"
                transform={`rotate(${handDeg} 110 110)`}
              />
              <circle cx={110} cy={110} r={11} fill={AMBER} />
            </svg>
          </div>
        </div>

        {/* hypothesis chips */}
        <div style={{marginTop: 28, display: 'flex', gap: 20}}>
          <div
            style={{
              ...riseStyle(codeIn, 18),
              position: 'relative',
              flexGrow: 1,
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(13,15,20,0.14)',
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
                color: COLORS.ink,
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
              <XCircle size={64} weight="fill" color={COLORS.error} />
            </div>
          </div>
          <div
            style={{
              ...riseStyle(queueIn, 18),
              flexGrow: 1,
              backgroundColor: '#FFF7E8',
              border: `2px solid ${frame >= cQueue ? AMBER : 'rgba(217,119,6,0.45)'}`,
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
      </SceneCard>
    </Layout>
  );
};
