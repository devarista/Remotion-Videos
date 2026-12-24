import type {FC} from 'react';
import {CheckCircle} from '@phosphor-icons/react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  easeProgress,
  enterAt,
  riseStyle,
  springPop,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {GlassPrCard} from './GlassPrCard';

const GREEN = '#2BD47E';
const SECOND_W = 240;
const SECOND_H = Math.round((252 * SECOND_W) / 560);

/**
 * PAYOFF — the glass card gets fixed on screen: owner attaches on "owner",
 * the card shrinks and splits off a second smaller card on "smaller", a
 * seniors chip lands on "best", and the merged check stamps on "moves".
 */
export const PayoffScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cGive = cue('payoff', 0);
  const cOwner = cue('payoff', 6);
  const cSmaller = cue('payoff', 12);
  const cBest = cue('payoff', 16);
  const cMoves = cue('payoff', 24);

  const cardIn = enterAt(frame, cGive, 14);
  const ownerOn = frame >= cOwner;
  const splitP = easeProgress(frame, cSmaller, Math.round(0.6 * fps));
  const seniorsIn = enterAt(frame, cBest, 12);
  const merged = frame >= cMoves;
  const mergePop = springPop(frame, fps, cMoves, 12, 230, 0.55);

  const mainW = Math.round(540 - splitP * 130);
  const mainH = Math.round((252 * mainW) / 560);
  const secondX = Math.round(splitP * 30);
  const state = merged ? 'merged' : 'open';
  const owner = ownerOn ? 'attached' : 'none';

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
        {/* hero glass card stage */}
        <div style={{position: 'relative', height: 300, width: '100%'}}>
          <div
            style={{
              ...riseStyle(cardIn, 22),
              position: 'absolute',
              left: 0,
              top: 0,
              width: mainW,
              height: mainH,
            }}
          >
            <GlassPrCard diffProgress={1} owner={owner} state={state} width={mainW} />
          </div>
          {/* split-off smaller card */}
          <div
            style={{
              position: 'absolute',
              left: 430,
              top: 0,
              width: SECOND_W,
              height: SECOND_H,
              opacity: splitP,
              transform: `translateX(${secondX}px)`,
            }}
          >
            <GlassPrCard diffProgress={1} owner="attached" state={state} width={SECOND_W} />
          </div>
          {/* merged check stamp */}
          <div
            style={{
              position: 'absolute',
              right: 16,
              top: 6,
              width: 110,
              height: 110,
              borderRadius: 55,
              backgroundColor: GREEN,
              border: '5px solid rgba(244,247,255,0.9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: Math.min(1, mergePop * 2),
              transform: `scale(${0.5 + 0.5 * Math.min(1, mergePop)}) rotate(${-10 + 10 * Math.min(1, mergePop)}deg)`,
            }}
          >
            <CheckCircle size={62} weight="fill" color="#FFFFFF" />
          </div>
        </div>

        {/* fix chips row */}
        <div style={{marginTop: 22, display: 'flex', gap: 16, flexWrap: 'wrap'}}>
          <span
            style={{
              ...riseStyle(enterAt(frame, cOwner, 10), 16),
              fontFamily: monoFontFamily,
              fontWeight: 700,
              fontSize: 24,
              letterSpacing: 1,
              color: GREEN,
              backgroundColor: 'rgba(43,212,126,0.14)',
              border: '2px solid rgba(43,212,126,0.45)',
              borderRadius: 999,
              padding: '10px 22px',
              whiteSpace: 'nowrap',
            }}
          >
            1 · NAME AN OWNER
          </span>
          <span
            style={{
              ...riseStyle(enterAt(frame, cSmaller, 10), 16),
              fontFamily: monoFontFamily,
              fontWeight: 700,
              fontSize: 24,
              letterSpacing: 1,
              color: GREEN,
              backgroundColor: 'rgba(43,212,126,0.14)',
              border: '2px solid rgba(43,212,126,0.45)',
              borderRadius: 999,
              padding: '10px 22px',
              whiteSpace: 'nowrap',
            }}
          >
            2 · SMALLER PULLS
          </span>
          <span
            style={{
              ...riseStyle(seniorsIn, 16),
              fontFamily: monoFontFamily,
              fontWeight: 700,
              fontSize: 24,
              letterSpacing: 1,
              color: GREEN,
              backgroundColor: 'rgba(43,212,126,0.14)',
              border: '2px solid rgba(43,212,126,0.45)',
              borderRadius: 999,
              padding: '10px 22px',
              whiteSpace: 'nowrap',
            }}
          >
            3 · SENIORS KEEP CODING
          </span>
        </div>

        <div
          style={{
            ...riseStyle(enterAt(frame, cMoves, 14), 18),
            marginTop: 28,
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 40,
            lineHeight: '48px',
            color: '#F4F7FF',
            whiteSpace: 'nowrap',
          }}
        >
          Then the card <span style={{color: GREEN}}>moves</span> — and merges.
        </div>
      </div>
    </AbsoluteFill>
  );
};
