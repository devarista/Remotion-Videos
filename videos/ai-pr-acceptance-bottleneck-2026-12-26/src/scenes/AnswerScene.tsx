import type {FC} from 'react';
import {User} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {CARD_SHADOW, COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  easeProgress,
  enterAt,
  riseStyle,
  springPop,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {HeroPrCard} from './HeroPrCard';

const AMBER = '#D97706';

/**
 * ANSWER — the reviewer reaches in. The hero card travels through the glass
 * gate toward the reviewer avatar on "reached"; the gate fades as the card
 * passes; the clock (corner) stops at pickup; a short green review segment
 * completes on "faster". Verdict line lands on "looked".
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cOnce = cue('answer', 0);
  const cReached = cue('answer', 4);
  const cFaster = cue('answer', 10);
  const cLooked = cue('answer', 21);

  const headIn = enterAt(frame, cOnce, 12);
  const verdictIn = enterAt(frame, cLooked, 14);
  const passP = easeProgress(frame, cReached, Math.round(0.8 * fps));
  const reviewP = easeProgress(frame, cFaster, Math.round(0.5 * fps));
  const avatarPop = springPop(frame, fps, cReached, 12, 230, 0.55);
  const handDeg = Math.min(140, Math.max(0, (frame - cOnce) * 0.9));
  const gateOpacity = 1 - passP * 0.85;
  const cardX = passP * 80;

  return (
    <Layout beatIndex={4}>
      <SceneCard
        title="A REVIEWER REACHES IN"
        reveal={[
          {at: cOnce, bottom: 480},
          {at: cLooked, bottom: 640},
        ]}
      >
        <div style={riseStyle(headIn, 18)}>
          <div
            style={{
              fontFamily: headingFontFamily,
              fontWeight: 700,
              fontSize: 38,
              lineHeight: '46px',
              color: COLORS.ink,
              maxWidth: 640,
            }}
          >
            Once reached, review runs <span style={{color: COLORS.pass}}>faster</span>
          </div>
        </div>

        {/* stage: card travels through gate to reviewer */}
        <div style={{marginTop: 28, position: 'relative', height: 300}}>
          {/* reviewer avatar */}
          <div
            style={{
              position: 'absolute',
              right: 6,
              top: 54,
              width: 104,
              height: 104,
              borderRadius: 52,
              backgroundColor: COLORS.accentSoft,
              border: '3px solid rgba(47,91,255,0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: Math.min(1, avatarPop * 2),
              transform: `scale(${0.6 + 0.4 * Math.min(1, avatarPop)})`,
            }}
          >
            <User size={52} weight="fill" color={COLORS.accent} />
          </div>
          <div
            style={{
              position: 'absolute',
              right: 30,
              top: 168,
              fontFamily: monoFontFamily,
              fontWeight: 700,
              fontSize: 21,
              letterSpacing: 1,
              color: COLORS.accent,
              opacity: Math.min(1, avatarPop * 2),
              whiteSpace: 'nowrap',
            }}
          >
            REVIEWER
          </div>

          {/* hero card travels right through the gate */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 470,
              height: 212,
              transform: `translateX(${cardX}px)`,
            }}
          >
            <HeroPrCard diffProgress={1} owner="none" state="open" width={470} />
            {/* glass gate the card passes through */}
            <div
              style={{
                position: 'absolute',
                right: -34,
                top: 0,
                width: 76,
                height: 212,
                borderRadius: 14,
                background:
                  'repeating-linear-gradient(90deg, rgba(47,91,255,0.20) 0 12px, rgba(47,91,255,0.06) 12px 26px)',
                borderLeft: '3px solid rgba(47,91,255,0.55)',
                borderRight: '3px solid rgba(47,91,255,0.55)',
                boxSizing: 'border-box',
                opacity: gateOpacity,
                pointerEvents: 'none',
              }}
            />
          </div>

          {/* wait clock, lower right — clear of the card's travel path */}
          <div style={{position: 'absolute', right: 14, top: 198}}>
            <svg width={84} height={84} viewBox="0 0 220 220" aria-hidden>
              <circle cx={110} cy={110} r={98} fill="#FFFFFF" stroke={AMBER} strokeWidth={12} />
              <line
                x1={110}
                y1={110}
                x2={110}
                y2={42}
                stroke={COLORS.error}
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
              color: COLORS.pass,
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
              backgroundColor: 'rgba(13,15,20,0.08)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${reviewP * 100}%`,
                backgroundColor: COLORS.pass,
                borderRadius: 13,
              }}
            />
          </div>
        </div>

        {/* verdict */}
        <div
          style={{
            ...riseStyle(verdictIn, 18),
            marginTop: 26,
            backgroundColor: COLORS.accentSoft,
            borderRadius: 16,
            padding: '20px 26px',
            boxShadow: CARD_SHADOW,
          }}
        >
          <span
            style={{
              fontFamily: headingFontFamily,
              fontWeight: 700,
              fontSize: 34,
              lineHeight: '42px',
              color: COLORS.ink,
            }}
          >
            Almost all the delay happened <span style={{color: AMBER}}>before</span> anyone looked.
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
