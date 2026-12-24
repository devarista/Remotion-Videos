import type {FC} from 'react';
import {User} from '@phosphor-icons/react';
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

const AMBER = '#F5A524';
const GREEN = '#2BD47E';
const CARD_W = 470;
const CARD_H = Math.round((252 * CARD_W) / 560);

/**
 * ANSWER — the reviewer reaches in. On "reached" the glass card travels
 * +80px through the gate (which fades to 0.15), the reviewer avatar pops,
 * and the amber clock stops at the value it reached on that cue. The short
 * green review segment completes on "faster"; the verdict lands on "looked".
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cOnce = cue('answer', 0);
  const cReviewer = cue('answer', 2);
  const cReached = cue('answer', 4);
  const cFaster = cue('answer', 10);
  const cLooked = cue('answer', 21);

  const headIn = enterAt(frame, cOnce, 12);
  const cardIn = enterAt(frame, cOnce, 14);
  const avatarIn = enterAt(frame, cReviewer, 10);
  const verdictIn = enterAt(frame, cLooked, 14);
  const passP = easeProgress(frame, cReached, Math.round(0.8 * fps));
  const reviewP = easeProgress(frame, cFaster, Math.round(0.5 * fps));
  const avatarPop = springPop(frame, fps, cReached, 12, 230, 0.55);
  const handDeg = Math.min(
    140,
    Math.max(0, (Math.min(frame, cReached) - cOnce) * 0.9),
  );
  const gateOpacity = 1 - passP * 0.85;
  const cardX = passP * 80;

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
        <div style={riseStyle(headIn, 18)}>
          <div
            style={{
              fontFamily: headingFontFamily,
              fontWeight: 700,
              fontSize: 44,
              lineHeight: '54px',
              color: '#F4F7FF',
              maxWidth: 720,
            }}
          >
            Once reached, review runs <span style={{color: GREEN}}>faster</span>
          </div>
        </div>

        {/* stage: card travels through gate to reviewer */}
        <div style={{marginTop: 28, position: 'relative', height: 300, width: '100%'}}>
          {/* reviewer avatar */}
          <div
            style={{
              position: 'absolute',
              right: 10,
              top: 0,
              width: 144,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
              opacity: avatarIn,
            }}
          >
            <div
              style={{
                width: 104,
                height: 104,
                borderRadius: 52,
                backgroundColor: 'rgba(47,91,255,0.22)',
                border: '3px solid rgba(124,151,255,0.7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${0.6 + 0.4 * Math.min(1, avatarPop)})`,
              }}
            >
              <User size={52} weight="fill" color="#8FB0FF" />
            </div>
            <div
              style={{
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 21,
                letterSpacing: 1,
                color: '#8FB0FF',
                whiteSpace: 'nowrap',
              }}
            >
              REVIEWER
            </div>
          </div>

          {/* hero glass card travels right through the gate */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: CARD_W,
              height: CARD_H,
              opacity: cardIn,
              transform: `translateY(${(1 - cardIn) * 24}px) translateX(${cardX}px)`,
            }}
          >
            <GlassPrCard diffProgress={1} owner="none" state="open" width={CARD_W} />
          </div>
          {/* glass gate the card passes through */}
          <div
            style={{
              position: 'absolute',
              left: 360,
              top: 0,
              width: 110,
              height: CARD_H,
              borderRadius: 14,
              background:
                'repeating-linear-gradient(90deg, rgba(91,140,255,0.32) 0 12px, rgba(91,140,255,0.10) 12px 26px)',
              borderLeft: '3px solid rgba(124,151,255,0.7)',
              borderRight: '3px solid rgba(124,151,255,0.7)',
              boxSizing: 'border-box',
              opacity: gateOpacity,
              pointerEvents: 'none',
            }}
          />

          {/* wait clock, lower right — clear of the card's travel path; stops at "reached" */}
          <div style={{position: 'absolute', right: 14, top: 198}}>
            <svg width={84} height={84} viewBox="0 0 220 220" aria-hidden>
              <circle
                cx={110}
                cy={110}
                r={98}
                fill="rgba(10,16,34,0.92)"
                stroke={AMBER}
                strokeWidth={12}
              />
              <line
                x1={110}
                y1={110}
                x2={110}
                y2={42}
                stroke="#FFD166"
                strokeWidth={11}
                strokeLinecap="round"
                transform={`rotate(${handDeg} 110 110)`}
              />
              <circle cx={110} cy={110} r={12} fill={AMBER} />
            </svg>
          </div>
        </div>

        {/* fast review segment */}
        <div style={{marginTop: 8}}>
          <div
            style={{
              fontFamily: monoFontFamily,
              fontWeight: 700,
              fontSize: 22,
              letterSpacing: 2,
              color: GREEN,
            }}
          >
            REVIEW SEGMENT — FAST
          </div>
          <div
            style={{
              marginTop: 10,
              width: 420,
              height: 26,
              borderRadius: 13,
              backgroundColor: 'rgba(226,234,255,0.10)',
              border: '1px solid rgba(226,234,255,0.16)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: '100%',
                backgroundColor: GREEN,
                borderRadius: 13,
                transform: `scaleX(${reviewP})`,
                transformOrigin: 'left center',
              }}
            />
          </div>
        </div>

        <div
          style={{
            ...riseStyle(verdictIn, 18),
            marginTop: 26,
            width: '100%',
            boxSizing: 'border-box',
            backgroundColor: 'rgba(47,91,255,0.18)',
            border: '2px solid rgba(91,140,255,0.45)',
            borderRadius: 18,
            padding: '20px 26px',
          }}
        >
          <span
            style={{
              fontFamily: headingFontFamily,
              fontWeight: 700,
              fontSize: 34,
              lineHeight: '42px',
              color: '#F4F7FF',
            }}
          >
            Almost all the delay happened <span style={{color: AMBER}}>before</span> anyone
            looked.
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
