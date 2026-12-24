import type {FC} from 'react';
import {CheckCircle} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  easeProgress,
  enterAt,
  riseStyle,
  springPop,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {HeroPrCard} from './HeroPrCard';

/**
 * PAYOFF — the hero card gets fixed on screen: owner chip attaches on
 * "owner" (card's own owner slot flips), the card splits into two smaller
 * cards on "smaller", a seniors chip lands on "best", and the merged check
 * stamps on "moves". One object, morphing — not three fresh cards.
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
  const secondX = Math.round(splitP * 36);

  return (
    <Layout beatIndex={5}>
      <SceneCard
        title="FIX THE CARD'S JOURNEY"
        reveal={[
          {at: cGive, bottom: 400},
          {at: cSmaller, bottom: 490},
          {at: cMoves, bottom: 600},
        ]}
      >
        {/* hero card stage */}
        <div style={{position: 'relative', height: 300}}>
          <div
            style={{
              ...riseStyle(cardIn, 22),
              position: 'absolute',
              left: 0,
              top: 0,
              width: mainW,
              height: Math.round(252 * (mainW / 560)),
            }}
          >
            <HeroPrCard
              diffProgress={1}
              owner={ownerOn ? 'attached' : 'none'}
              state={merged ? 'merged' : 'open'}
              width={mainW}
            />
          </div>
          {/* split-off smaller card */}
          <div
            style={{
              position: 'absolute',
              left: 430,
              top: 96,
              width: 240,
              height: 108,
              opacity: splitP,
              transform: `translateX(${secondX}px)`,
            }}
          >
            <HeroPrCard diffProgress={1} owner={ownerOn ? 'attached' : 'none'} state={merged ? 'merged' : 'open'} width={240} />
          </div>
          {/* merged check stamp */}
          <div
            style={{
              position: 'absolute',
              right: 8,
              top: 8,
              width: 110,
              height: 110,
              borderRadius: 55,
              backgroundColor: COLORS.pass,
              border: '5px solid #FFFFFF',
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
              color: COLORS.pass,
              backgroundColor: COLORS.passSoft,
              border: '2px solid rgba(24,180,107,0.4)',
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
              color: COLORS.pass,
              backgroundColor: COLORS.passSoft,
              border: '2px solid rgba(24,180,107,0.4)',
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
              color: COLORS.pass,
              backgroundColor: COLORS.passSoft,
              border: '2px solid rgba(24,180,107,0.4)',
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
            color: COLORS.ink,
            whiteSpace: 'nowrap',
          }}
        >
          Then the card <span style={{color: COLORS.pass}}>moves</span> — and merges.
        </div>
      </SceneCard>
    </Layout>
  );
};
