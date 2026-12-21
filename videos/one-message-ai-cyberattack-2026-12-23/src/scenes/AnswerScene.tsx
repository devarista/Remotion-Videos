import type {FC} from 'react';
import {ShieldCheck, Sparkle, Stack} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  enterAt,
  hit,
  riseStyle,
  springPop,
  tween,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * ANSWER — "So Nadella wants a structural advantage for defense. Powerful models
 * reach defenders early. Defence mixes models from many labs, priced by compute,
 * not token profit."
 * Three stacked rows: structural-advantage shield card; "defenders get it
 * early" pass strip; mixed-model chips priced by compute (green) vs token
 * profit (struck red). Blue = neutral facts; green = defender fix;
 * red = profit-markup contrast only.
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cSo = cue('answer', 0); // "So"
  const cNadella = cue('answer', 1); // "Nadella"
  const cWants = cue('answer', 2); // "wants"
  const cA = cue('answer', 3); // "a"
  const cStructural = cue('answer', 4); // "structural"
  const cAdvantage = cue('answer', 5); // "advantage"
  const cFor = cue('answer', 6); // "for"
  const cDefence = cue('answer', 7); // "defence." (spoken; display uses US spelling)
  const cPowerful = cue('answer', 8); // "Powerful"
  const cModels = cue('answer', 9); // "models"
  const cReach = cue('answer', 10); // "reach"
  const cDefenders = cue('answer', 11); // "defenders"
  const cEarly = cue('answer', 12); // "early."
  const cDefence2 = cue('answer', 13); // "Defence"
  const cMixes = cue('answer', 14); // "mixes"
  const cModels2 = cue('answer', 15); // "models"
  const cFrom = cue('answer', 16); // "from"
  const cMany = cue('answer', 17); // "many"
  const cLabs = cue('answer', 18); // "labs,"
  const cPriced = cue('answer', 19); // "priced"
  const cBy = cue('answer', 20); // "by"
  const cCompute = cue('answer', 21); // "compute,"
  const cNot = cue('answer', 22); // "not"
  const cToken = cue('answer', 23); // "token"
  const cProfit = cue('answer', 24); // "profit."

  const shellIn = enterAt(frame, cSo, 14);
  const shieldIn = enterAt(frame, cNadella, 12);
  const structuralIn = enterAt(frame, cStructural, 10);
  const structuralPop = springPop(frame, fps, cStructural, 11, 235, 0.65);
  const advantagePulse = hit(frame, cAdvantage, 8, 0.55);
  const shieldPop = springPop(frame, fps, cAdvantage, 11, 235, 0.65);
  const earlyIn = enterAt(frame, cPowerful, 12);
  const earlyPop = springPop(frame, fps, cEarly, 11, 235, 0.65);
  const earlyPulse = hit(frame, cEarly, 8, 0.55);
  const mixIn = enterAt(frame, cDefence2, 12);
  const chipPops = [
    springPop(frame, fps, cMixes, 11, 235, 0.65),
    springPop(frame, fps, cFrom, 11, 235, 0.65),
    springPop(frame, fps, cLabs, 11, 235, 0.65),
  ];
  const chipDims = [cMixes, cFrom, cLabs].map((at) =>
    tween(frame, at, 16, 0, 1),
  );
  const pricedIn = enterAt(frame, cPriced, 10);
  const computePop = springPop(frame, fps, cCompute, 11, 235, 0.65);
  const computePulse = hit(frame, cCompute, 8, 0.55);
  const notTone = tween(frame, cNot, 8, 0, 1);
  const profitStrike = enterAt(frame, cNot, 14);

  const buddyHop =
    -5 * hit(frame, cAdvantage + 1, 8, 0.55) -
    5 * hit(frame, cEarly + 1, 8, 0.55) -
    5 * hit(frame, cCompute + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cAdvantage, 6, 8, 0.85);

  const CHIPS = [
    {label: 'lab A'},
    {label: 'lab B'},
    {label: 'lab C'},
  ];

  return (
    <Layout beatIndex={4}>
      <SceneCard
        title="the fix"
        reveal={[
          {at: cSo, bottom: 152},
          {at: cPowerful, bottom: 310},
          {at: cDefence2, bottom: 640},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — structural advantage */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 122,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: COLORS.passSoft,
            border: '2px solid rgba(24,180,107,0.34)',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            padding: '0 22px',
            opacity: shieldIn,
            transform: `translateY(${(1 - shieldIn) * 12}px)`,
          }}
        >
          <span
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              backgroundColor: '#10b981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              transform: `scale(${(0.92 + 0.08 * shieldPop) * (1 + 0.03 * advantagePulse)})`,
              transformOrigin: 'center center',
            }}
          >
            <ShieldCheck size={20} weight="fill" color="#FFFFFF" />
          </span>
          <div style={{minWidth: 0}}>
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1.4,
                color: '#0E8A54',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              NADELLA WANTS
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: headingFontFamily,
                fontSize: 38,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
                opacity: structuralIn,
                transform: `translateY(${(1 - structuralIn) * 10}px) scale(${0.96 + 0.04 * structuralPop})`,
                transformOrigin: 'left center',
              }}
            >
              a structural advantage
            </div>
          </div>
          <span
            style={{
              marginLeft: 'auto',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              height: 42,
              padding: '0 14px',
              borderRadius: 999,
              backgroundColor: '#FFFFFF',
              border: '1.5px solid rgba(24,180,107,0.40)',
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 700,
              color: '#0E8A54',
              lineHeight: 1,
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            <Sparkle size={19} weight="fill" color={COLORS.pass} />
            for defense
          </span>
        </div>

        {/* 2 — defenders get it early */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 158,
            width: 782,
            height: 140,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${COLORS.cardBorder}`,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            padding: '0 22px',
            opacity: earlyIn,
            transform: `translateY(${(1 - earlyIn) * 12}px)`,
          }}
        >
          <span
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              backgroundColor: '#eff6ff',
              border: '2px solid #3b82f6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              transform: `scale(${(0.92 + 0.08 * earlyPop) * (1 + 0.02 * earlyPulse)})`,
              transformOrigin: 'center center',
            }}
          >
            <Sparkle size={20} weight="fill" color="#3b82f6" />
          </span>
          <div
            style={{
              transform: `rotate(${-1 * (1 - earlyPop)}deg)`,
            }}
          >
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 42,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              powerful models
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: headingFontFamily,
                fontSize: 38,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
              }}
            >
              reach defenders early
            </div>
          </div>
          <span
            style={{
              marginLeft: 'auto',
              flexShrink: 0,
              transform: `scale(${0.9 + 0.1 * earlyPop})`,
              transformOrigin: 'center center',
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: 48,
                padding: '0 16px',
                borderRadius: 14,
                backgroundColor: COLORS.accent,
                fontFamily: monoFontFamily,
                fontSize: 26,
                fontWeight: 700,
                color: '#FFFFFF',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              EARLY ACCESS
            </span>
          </span>
        </div>

        {/* 3 — mixes models, priced by compute */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 316,
            width: 782,
            height: 316,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            opacity: mixIn,
            transform: `translateY(${(1 - mixIn) * 12}px)`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              height: 36,
            }}
          >
            <span
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                backgroundColor: '#eff6ff',
                border: '2px solid #3b82f6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Stack size={20} weight="fill" color="#3b82f6" />
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 34,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: COLORS.ink,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              defense mixes models
            </span>
            <span
              style={{
                marginLeft: 'auto',
                fontFamily: monoFontFamily,
                fontSize: 22,
                fontWeight: 700,
                color: COLORS.secondary,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              many labs
            </span>
          </div>

          <div style={{position: 'relative'}}>
            {/* flow lines converge from the lab chips down into the defense node */}
            <svg
              width={742}
              height={118}
              viewBox="0 0 742 118"
              fill="none"
              style={{position: 'absolute', left: 0, top: 56, overflow: 'visible'}}
            >
              {[121, 371, 621].map((cx, i) => {
                const p = enterAt(frame, [cMixes, cFrom, cLabs][i], 14);
                return (
                  <path
                    key={cx}
                    d={`M${cx} 6 V40 Q${cx} 58 371 62 H384`}
                    stroke="#3b82f6"
                    strokeWidth={3}
                    strokeLinecap="round"
                    fill="none"
                    opacity={0.55 * p}
                    style={{
                      strokeDasharray: 70,
                      strokeDashoffset: 70 * (1 - p),
                    }}
                  />
                );
              })}
              <circle cx={371} cy={62} r={6} fill="#10b981" opacity={enterAt(frame, cLabs, 10)} />
            </svg>
            <div style={{display: 'flex', gap: 10}}>
              {CHIPS.map((chip, i) => (
                <span
                  key={chip.label}
                  style={{
                    flex: 1,
                    height: 64,
                    borderRadius: 18,
                    backgroundColor: COLORS.accentSoft,
                    border: '2px solid rgba(47,91,255,0.30)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: headingFontFamily,
                    fontSize: 30,
                    fontWeight: 700,
                    color: COLORS.accent,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                    opacity: 0.55 + 0.45 * chipDims[i],
                    transform: `scale(${0.94 + 0.06 * chipPops[i]})`,
                    transformOrigin: 'center center',
                  }}
                >
                  {chip.label}
                </span>
              ))}
            </div>
            {/* defense node the flows converge into */}
            <div
              style={{
                marginTop: 62,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                opacity: enterAt(frame, cLabs, 12),
                transform: `scale(${0.94 + 0.06 * enterAt(frame, cLabs, 14)})`,
                transformOrigin: 'center center',
              }}
            >
              <span
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  backgroundColor: '#10b981',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <ShieldCheck size={20} weight="fill" color="#FFFFFF" />
              </span>
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 30,
                  fontWeight: 700,
                  color: '#0E8A54',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                one defense
              </span>
            </div>
          </div>

          {/* pricing row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              opacity: pricedIn,
              transform: `translateY(${(1 - pricedIn) * 10}px)`,
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: 54,
                padding: '0 18px',
                borderRadius: 16,
                backgroundColor: COLORS.passSoft,
                border: '2px solid rgba(24,180,107,0.40)',
                fontFamily: headingFontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: '#0E8A54',
                lineHeight: 1,
                whiteSpace: 'nowrap',
                transform: `scale(${(0.94 + 0.06 * computePop) * (1 + 0.02 * computePulse)})`,
                transformOrigin: 'left center',
              }}
            >
              priced by compute
            </span>
            <span
              style={{
                position: 'relative',
                display: 'inline-flex',
                alignItems: 'center',
                height: 54,
                padding: '0 18px',
                borderRadius: 16,
                backgroundColor: '#FFFFFF',
                border: `2px solid ${notTone > 0.5 ? 'rgba(239,68,68,0.44)' : COLORS.cardBorder}`,
                fontFamily: headingFontFamily,
                fontSize: 32,
                fontWeight: 700,
                color: notTone > 0.5 ? '#D92D2D' : COLORS.secondary,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              not token profit
              <span
                style={{
                  position: 'absolute',
                  left: 8,
                  right: 8,
                  top: '54%',
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: COLORS.error,
                  transformOrigin: 'left center',
                  transform: `scaleX(${profitStrike}) rotate(-1deg)`,
                  opacity: profitStrike > 0 ? 1 : 0,
                }}
              />
            </span>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
