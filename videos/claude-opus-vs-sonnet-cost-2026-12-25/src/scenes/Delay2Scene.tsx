import type {FC} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {ManimClip} from '../../../../src/shared/components/ManimClip';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  enterAt,
  hit,
  ping,
  riseStyle,
  springPop,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * DELAY 2 — "Opus 5.6 scores 65 on the Intelligence Index. Sonnet 5.6 scores
 * 59. But Opus costs twice as much — four dollars versus two dollars per
 * million input tokens."
 * Score bars are the Manim clip `score-bars` (65 vs 59); the price row below
 * ($4 at "four", $2 at "two") is Remotion. Red "2×" chip on "twice".
 */
export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cOpus = cue('delay2', 0);
  const cBut = cue('delay2', 12);
  const cCosts = cue('delay2', 14);
  const cTwice = cue('delay2', 15);
  const cFour = cue('delay2', 19);
  const cTwo = cue('delay2', 22);
  const cTokens = cue('delay2', 27);

  const shellIn = enterAt(frame, cOpus, 14);
  const priceHeadIn = enterAt(frame, cBut, 12);
  const twicePop = springPop(frame, fps, cTwice, 12, 230, 0.6);
  const twicePing = Math.max(0, ping(frame, cTwice, 5, 0.8));
  const opusPriceIn = enterAt(frame, cCosts, 12);
  const opusPricePop = springPop(frame, fps, cFour, 12, 230, 0.6);
  const sonnetPriceIn = enterAt(frame, cTwo, 12);
  const sonnetPricePop = springPop(frame, fps, cTwo, 12, 230, 0.6);
  const tokensIn = enterAt(frame, cTokens, 10);

  const buddyHop =
    -5 * hit(frame, cTwice + 2, 8, 0.55) - 6 * hit(frame, cFour + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cTwice, 6, 8, 0.85);

  const priceCard = (
    name: string,
    price: string,
    tone: 'red' | 'green',
    enter: number,
    pop: number,
  ): React.ReactNode => {
    const isRed = tone === 'red';
    return (
      <div
        style={{
          width: 384,
          height: 150,
          borderRadius: 24,
          backgroundColor: isRed ? COLORS.errorSoft : COLORS.passSoft,
          border: `2px solid ${isRed ? 'rgba(239,68,68,0.35)' : 'rgba(24,180,107,0.34)'}`,
          boxSizing: 'border-box',
          padding: '18px 22px',
          ...riseStyle(enter, 18),
          transform: `translateY(${(1 - enter) * 18}px) scale(${0.9 + 0.1 * pop})`,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 27,
              fontWeight: 700,
              letterSpacing: 1.4,
              color: COLORS.ink,
              whiteSpace: 'nowrap',
            }}
          >
            {name}
          </span>
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: headingFontFamily,
            fontSize: 76,
            fontWeight: 700,
            letterSpacing: '-0.035em',
            lineHeight: 1,
            color: isRed ? '#D92D2D' : '#0E8A54',
            whiteSpace: 'nowrap',
          }}
        >
          {price}
        </div>
      </div>
    );
  };

  return (
    <Layout beatIndex={2}>
      <SceneCard
        title="65 vs 59"
        reveal={[
          {at: cOpus, bottom: 466},
          {at: cBut, bottom: 732},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Manim score bars: Opus 65 vs Sonnet 59. The portrait clip's chart
            sits centered with large margins, so the frameless embed is scaled
            up and cropped by this overflow-hidden box to read at phone size. */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 10,
            width: 786,
            height: 440,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              transform: 'scale(1.9)',
              transformOrigin: '50% 52%',
            }}
          >
            <ManimClip
              clipId="score-bars"
              beat="delay2"
              startFrame={cOpus}
              height={440}
              frameless
            />
          </div>
        </div>

        {/* Price row header — 2× chip on "twice" */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 466,
            width: 786,
            height: 52,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            ...riseStyle(priceHeadIn, 14),
          }}
        >
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 36,
              fontWeight: 700,
              color: COLORS.ink,
              whiteSpace: 'nowrap',
            }}
          >
            But double the price
          </span>
          {frame >= cTwice ? (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: 48,
                padding: '0 18px',
                borderRadius: 999,
                backgroundColor: COLORS.error,
                color: '#FFFFFF',
                fontFamily: headingFontFamily,
                fontSize: 28,
                fontWeight: 700,
                lineHeight: 1,
                opacity: Math.min(1, twicePop * 2.4),
                transform: `scale(${0.75 + 0.25 * twicePop + 0.04 * twicePing})`,
                boxShadow: '0 8px 20px rgba(239,68,68,0.30)',
              }}
            >
              2×
            </span>
          ) : null}
        </div>

        {/* Price cards */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 530,
            width: 786,
            height: 150,
            display: 'flex',
            gap: 18,
          }}
        >
          {priceCard('OPUS', '$4', 'red', opusPriceIn, opusPricePop)}
          {frame >= cTwo
            ? priceCard('SONNET', '$2', 'green', sonnetPriceIn, sonnetPricePop)
            : <div style={{width: 384, height: 150}} />}
        </div>

        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 692,
            width: 786,
            height: 30,
            textAlign: 'center',
            fontFamily: monoFontFamily,
            fontSize: 24,
            fontWeight: 600,
            color: COLORS.secondary,
            opacity: tokensIn,
          }}
        >
          per 1M input tokens
        </div>
      </SceneCard>
    </Layout>
  );
};
