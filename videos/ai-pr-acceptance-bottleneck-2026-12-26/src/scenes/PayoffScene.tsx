import type {FC} from 'react';
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {BEATS} from '../constants';
import {
  headingFontFamily,
  monoFontFamily,
} from '../../../../src/shared/fonts';
import {
  easeProgress,
  enterAt,
  riseStyle,
  springPop,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {PhysicalPrCard} from './PhysicalPrCard';

const LIME = '#C7FC48';
const SECOND_W = 240;
const SECOND_H = Math.round((252 * SECOND_W) / 560);
const CARD_TOP = 72;

const CLAMP = {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
} as const;

/** 4-point sparkle star (24x24 viewBox), lime fill. */
const Star: FC<{size: number}> = ({size}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    style={{display: 'block'}}
  >
    <path
      d="M12 0 L15 9 L24 12 L15 15 L12 24 L9 15 L0 12 L9 9 Z"
      fill={LIME}
    />
  </svg>
);

const SPARKLES = [
  {x: 6, y: 8, s: 30, dx: -16, dy: -10},
  {x: 100, y: 2, s: 22, dx: 12, dy: -14},
  {x: 108, y: 54, s: 34, dx: 18, dy: 8},
  {x: 36, y: 62, s: 20, dx: -6, dy: 16},
];

/**
 * PAYOFF — the physical PR card gets fixed on screen: a swinging owner tag
 * lands on "owner" (card owner flips to attached), the main card shrinks
 * and splits off a second smaller card on "smaller", a seniors chip lands
 * on "best", and on "moves" both cards merge with a sparkle burst + lime
 * check. Camera: scale push-in over the beat + 10f blur-in (rack focus).
 */
export const PayoffScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cGive = cue('payoff', 0);
  const cOwner = cue('payoff', 6);
  const cSmaller = cue('payoff', 12);
  const cBest = cue('payoff', 16);
  const cMoves = cue('payoff', 24);

  const beatDur = BEATS[5].durationInFrames;
  const camScale = interpolate(frame, [0, beatDur], [1.02, 1.07], CLAMP);
  const blur = interpolate(frame, [0, 10], [9, 0], CLAMP);

  const cardIn = enterAt(frame, cGive, 14);
  const ownerOn = frame >= cOwner;
  const splitP = easeProgress(frame, cSmaller, 18);
  const seniorsIn = enterAt(frame, cBest, 12);
  const merged = frame >= cMoves;
  const mergePop = springPop(frame, fps, cMoves, 12, 230, 0.55);
  const tagPop = springPop(frame, fps, cOwner, 12, 230, 0.55);
  const sparkP = enterAt(frame, cMoves, 16);

  const mainW = Math.round(540 - splitP * 130);
  const mainH = Math.round((252 * mainW) / 560);
  const secondX = Math.round(splitP * 24);
  const state = merged ? 'merged' : 'open';
  const owner = ownerOn ? 'attached' : 'none';

  const chipStyle = {
    fontFamily: monoFontFamily,
    fontWeight: 700 as const,
    fontSize: 24,
    letterSpacing: 1,
    color: LIME,
    backgroundColor: 'rgba(13,16,22,0.72)',
    border: '1.5px solid rgba(199,252,72,0.4)',
    borderRadius: 999,
    padding: '10px 22px',
    whiteSpace: 'nowrap' as const,
  };

  return (
    <AbsoluteFill style={{backgroundColor: 'transparent'}}>
      {/* camera wrapper: slow push-in + rack-focus blur-in */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${camScale})`,
          transformOrigin: 'center center',
          filter: blur > 0.05 ? `blur(${blur}px)` : undefined,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 102,
            right: 102,
            top: 630,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* hero card stage */}
          <div style={{position: 'relative', height: 330, width: '100%'}}>
            <div
              style={{
                ...riseStyle(cardIn, 22),
                position: 'absolute',
                left: 0,
                top: CARD_TOP,
                width: mainW,
                height: mainH,
              }}
            >
              <PhysicalPrCard
                diffProgress={1}
                owner={owner}
                state={state}
                width={mainW}
              />
            </div>
            {/* split-off smaller card */}
            <div
              style={{
                position: 'absolute',
                left: 436,
                top: CARD_TOP,
                width: SECOND_W,
                height: SECOND_H,
                opacity: splitP,
                transform: `translate(${secondX}px, ${(1 - splitP) * 14}px)`,
              }}
            >
              <PhysicalPrCard
                diffProgress={1}
                owner="attached"
                state={state}
                width={SECOND_W}
              />
            </div>
            {/* swinging owner price-tag on a string to the card corner */}
            <div
              style={{
                position: 'absolute',
                left: mainW - 30,
                top: CARD_TOP - 78,
                width: 210,
                height: 64,
                opacity: enterAt(frame, cOwner, 8),
                zIndex: 3,
                pointerEvents: 'none',
              }}
            >
              <svg
                width={210}
                height={64}
                style={{
                  position: 'absolute',
                  inset: 0,
                  overflow: 'visible',
                }}
              >
                <line
                  x1={16}
                  y1={32}
                  x2={30}
                  y2={78}
                  stroke="rgba(255,255,255,0.75)"
                  strokeWidth={2.5}
                />
              </svg>
              <div
                style={{
                  position: 'relative',
                  width: 210,
                  height: 64,
                  backgroundColor: LIME,
                  borderRadius: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingLeft: 18,
                  boxSizing: 'border-box',
                  boxShadow: '0 10px 24px rgba(0,0,0,0.45)',
                  transform: `rotate(-8deg) scale(${tagPop})`,
                  transformOrigin: '16px 32px',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 9,
                    top: '50%',
                    marginTop: -7,
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    backgroundColor: '#0B0F14',
                    border: '2px solid rgba(11,15,20,0.55)',
                    boxSizing: 'border-box',
                  }}
                />
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontWeight: 700,
                    fontSize: 25,
                    letterSpacing: 1,
                    color: '#10150A',
                    whiteSpace: 'nowrap',
                  }}
                >
                  ANA · OWNER
                </span>
              </div>
            </div>
            {/* merged check circle at the main card bottom-right corner */}
            <div
              style={{
                position: 'absolute',
                left: mainW - 46,
                top: CARD_TOP + mainH - 46,
                width: 92,
                height: 92,
                borderRadius: 46,
                backgroundColor: LIME,
                boxShadow: '0 0 32px rgba(199,252,72,0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: Math.min(1, mergePop * 2),
                transform: `scale(${0.5 + 0.5 * Math.min(1, mergePop)})`,
                zIndex: 4,
                pointerEvents: 'none',
              }}
            >
              <svg width={54} height={54} viewBox="0 0 100 100">
                <path
                  d="M18 54 L42 78 L82 26"
                  fill="none"
                  stroke="#0B1206"
                  strokeWidth={13}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            {/* sparkle burst at the same corner, fading out over ~16f */}
            {frame >= cMoves ? (
              <div
                style={{
                  position: 'absolute',
                  left: mainW - 70,
                  top: CARD_TOP + mainH - 46,
                  width: 140,
                  height: 92,
                  opacity: 1 - sparkP,
                  transform: `scale(${0.4 + sparkP * 0.8})`,
                  transformOrigin: 'center center',
                  zIndex: 5,
                  pointerEvents: 'none',
                }}
              >
                {SPARKLES.map((st, i) => (
                  <div
                    key={i}
                    style={{
                      position: 'absolute',
                      left: st.x,
                      top: st.y,
                      transform: `translate(${st.dx * sparkP}px, ${st.dy * sparkP}px)`,
                    }}
                  >
                    <Star size={st.s} />
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          {/* fix chips row */}
          <div style={{marginTop: 10, display: 'flex', gap: 16, flexWrap: 'wrap'}}>
            <span style={{...riseStyle(enterAt(frame, cOwner, 10), 16), ...chipStyle}}>
              1 · NAME AN OWNER
            </span>
            <span style={{...riseStyle(enterAt(frame, cSmaller, 10), 16), ...chipStyle}}>
              2 · SMALLER PULLS
            </span>
            <span style={{...riseStyle(seniorsIn, 16), ...chipStyle}}>
              3 · SENIORS KEEP CODING
            </span>
          </div>

          <div
            style={{
              ...riseStyle(enterAt(frame, cMoves, 14), 18),
              marginTop: 26,
              fontFamily: headingFontFamily,
              fontWeight: 700,
              fontSize: 40,
              lineHeight: '48px',
              color: '#F4F7FF',
              whiteSpace: 'nowrap',
            }}
          >
            Then the card <span style={{color: LIME}}>moves</span> — and merges.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
