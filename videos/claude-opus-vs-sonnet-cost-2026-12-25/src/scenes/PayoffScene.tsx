import type {FC} from 'react';
import {Check, Gauge, RocketLaunch} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  easeProgress,
  enterAt,
  hit,
  riseStyle,
  springPop,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * PAYOFF — "Use Sonnet 5.6 for most work. Save Opus for the hard stuff — the
 * long agentic tasks where that six-point gap actually matters. And drop
 * effort to low whenever quality holds."
 * Decision stack: Sonnet for most work (green) → Opus for hard agentic tasks
 * (orange) → effort gauge pinned to LOW (blue) on "low".
 */
export const PayoffScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cUse = cue('payoff', 0);
  const cSonnet = cue('payoff', 1);
  const cSave = cue('payoff', 6);
  const cOpus = cue('payoff', 7);
  const cAgentic = cue('payoff', 15);
  const cMatters = cue('payoff', 22);
  const cDrop = cue('payoff', 24);
  const cLow = cue('payoff', 27);
  const cHolds = cue('payoff', 30);

  const shellIn = enterAt(frame, cUse, 14);
  const cardAIn = enterAt(frame, cUse, 12);
  const checkAPop = springPop(frame, fps, cSonnet, 12, 230, 0.6);
  const cardBIn = enterAt(frame, cSave, 12);
  const opusPop = springPop(frame, fps, cOpus, 12, 230, 0.6);
  const agenticGlow = hit(frame, cAgentic, 7, 0.55);
  const gapPop = springPop(frame, fps, cMatters, 12, 230, 0.6);
  const cardCIn = enterAt(frame, cDrop, 12);
  const lowP = easeProgress(frame, cLow, 14);
  const lowPop = springPop(frame, fps, cLow, 12, 230, 0.6);
  const holdPop = springPop(frame, fps, cHolds, 12, 230, 0.6);

  const buddyHop =
    -4 * hit(frame, cAgentic + 2, 8, 0.55) - 6 * hit(frame, cLow + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cLow, 6, 8, 0.85);

  const cardBase: React.CSSProperties = {
    position: 'absolute',
    left: 20,
    width: 786,
    height: 172,
    borderRadius: 24,
    boxSizing: 'border-box',
    padding: '18px 24px',
  };

  return (
    <Layout beatIndex={5}>
      <SceneCard
        title="pick the right one"
        reveal={[
          {at: cUse, bottom: 202},
          {at: cSave, bottom: 394},
          {at: cDrop, bottom: 586},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* A — most work → Sonnet */}
        <div
          style={{
            ...cardBase,
            top: 20,
            backgroundColor: COLORS.passSoft,
            border: '2px solid rgba(24,180,107,0.34)',
            ...riseStyle(cardAIn, 20),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 38,
                  fontWeight: 700,
                  letterSpacing: '-0.015em',
                  color: COLORS.ink,
                  lineHeight: 1.05,
                  whiteSpace: 'nowrap',
                }}
              >
                Most work <span style={{color: '#0E8A54'}}>→ Sonnet 5.6</span>
              </div>
              <div
                style={{
                  marginTop: 3,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 600,
                  color: COLORS.secondary,
                }}
              >
                $2 · half the price
              </div>
            </div>
            {frame >= cSonnet ? (
              <span
                style={{
                  marginLeft: 'auto',
                  opacity: Math.min(1, checkAPop * 2.4),
                  transform: `scale(${0.7 + 0.3 * checkAPop})`,
                }}
              >
                <IconBadge icon={Check} tone="pass" size={46} radius={23} />
              </span>
            ) : null}
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: headingFontFamily,
              fontSize: 27,
              fontWeight: 600,
              color: COLORS.secondary,
              lineHeight: 1.25,
            }}
          >
            Everyday coding, drafts, fixes — Sonnet carries it.
          </div>
        </div>

        {/* B — hard agentic tasks → Opus */}
        <div
          style={{
            ...cardBase,
            top: 212,
            backgroundColor: '#FFF1EB',
            border: '2px solid rgba(232,69,28,0.32)',
            ...riseStyle(cardBIn, 20),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <IconBadge icon={RocketLaunch} tone="error" size={54} />
            <div>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 38,
                  fontWeight: 700,
                  letterSpacing: '-0.015em',
                  color: COLORS.ink,
                  lineHeight: 1.05,
                  whiteSpace: 'nowrap',
                  opacity: frame >= cOpus ? Math.min(1, opusPop * 2.4) : 0.45,
                }}
              >
                Hard tasks <span style={{color: COLORS.rust}}>→ Opus</span>
              </div>
              <div
                style={{
                  marginTop: 3,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 600,
                  color: COLORS.secondary,
                }}
              >
                save the premium model
              </div>
            </div>
            {frame >= cMatters ? (
              <span
                style={{
                  marginLeft: 'auto',
                  display: 'inline-flex',
                  alignItems: 'center',
                  height: 48,
                  padding: '0 18px',
                  borderRadius: 999,
                  backgroundColor: COLORS.rust,
                  color: '#FFFFFF',
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  opacity: Math.min(1, gapPop * 2.4),
                  transform: `scale(${0.8 + 0.2 * gapPop})`,
                }}
              >
                6-PT GAP
              </span>
            ) : null}
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: headingFontFamily,
              fontSize: 27,
              fontWeight: 600,
              color: COLORS.ink,
              lineHeight: 1.25,
              boxShadow: `0 0 ${12 * agenticGlow}px rgba(232,69,28,${0.20 * agenticGlow})`,
              display: 'inline-block',
              borderRadius: 8,
              paddingRight: 8,
            }}
          >
            Long <span style={{color: COLORS.rust, fontWeight: 700}}>agentic</span>{' '}
            tasks where the gap matters.
          </div>
        </div>

        {/* C — drop effort to low */}
        <div
          style={{
            ...cardBase,
            top: 404,
            backgroundColor: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.28)',
            ...riseStyle(cardCIn, 20),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <IconBadge icon={Gauge} tone="softAccent" size={54} />
            <div>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 38,
                  fontWeight: 700,
                  letterSpacing: '-0.015em',
                  color: COLORS.ink,
                  lineHeight: 1.05,
                  whiteSpace: 'nowrap',
                }}
              >
                Drop effort to <span style={{color: COLORS.accent}}>low</span>
              </div>
              <div
                style={{
                  marginTop: 3,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 600,
                  color: COLORS.secondary,
                }}
              >
                whenever quality holds
              </div>
            </div>
            {frame >= cHolds ? (
              <span
                style={{
                  marginLeft: 'auto',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  height: 48,
                  padding: '0 18px',
                  borderRadius: 999,
                  backgroundColor: COLORS.passSoft,
                  border: '2px solid rgba(24,180,107,0.40)',
                  color: '#0E8A54',
                  fontFamily: headingFontFamily,
                  fontSize: 25,
                  fontWeight: 700,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  opacity: Math.min(1, holdPop * 2.4),
                  transform: `scale(${0.8 + 0.2 * holdPop})`,
                }}
              >
                <Check size={24} weight="bold" color={COLORS.pass} />
                quality holds
              </span>
            ) : null}
          </div>

          {/* Effort gauge: low lit on "low" */}
          <div style={{marginTop: 18, display: 'flex', gap: 10}}>
            {['LOW', 'MEDIUM', 'HIGH', 'XHIGH', 'MAX'].map((level, i) => {
              const lit = i === 0 ? lowP : 0;
              return (
                <span
                  key={level}
                  style={{
                    flex: 1,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: 52,
                    borderRadius: 14,
                    backgroundColor: i === 0 && frame >= cLow ? COLORS.accent : '#FFFFFF',
                    border: `2px solid ${i === 0 && frame >= cLow ? COLORS.accent : 'rgba(47,91,255,0.30)'}`,
                    color: i === 0 && frame >= cLow ? '#FFFFFF' : COLORS.secondary,
                    fontFamily: monoFontFamily,
                    fontSize: 23,
                    fontWeight: 700,
                    letterSpacing: 0.6,
                    lineHeight: 1,
                    opacity: i === 0 ? 0.45 + 0.55 * lit : 1,
                    transform: i === 0 ? `scale(${1 + 0.06 * lowPop})` : undefined,
                  }}
                >
                  {level}
                </span>
              );
            })}
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
