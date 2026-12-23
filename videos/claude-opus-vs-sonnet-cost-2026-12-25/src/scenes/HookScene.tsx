import type {FC} from 'react';
import {Check} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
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
 * HOOK — "Stop paying double for Opus. Sonnet does the same work."
 * Two price-tag tiles: Opus $4 (red, 2× chip on "double") vs Sonnet $2
 * (green, check chip on "work"). Anthropic marks per House Style v3.13.
 */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cStop = cue('hook', 0);
  const cDouble = cue('hook', 2);
  const cOpus = cue('hook', 4);
  const cSonnet = cue('hook', 5);
  const cWork = cue('hook', 9);

  const shellIn = enterAt(frame, cStop, 14);
  const opusIn = enterAt(frame, cStop, 12);
  const doublePop = springPop(frame, fps, cDouble, 12, 230, 0.6);
  const doublePing = Math.max(0, ping(frame, cDouble, 5, 0.8));
  const sonnetIn = enterAt(frame, cSonnet, 12);
  const sonnetPop = springPop(frame, fps, cSonnet, 12, 220, 0.6);
  const workPop = springPop(frame, fps, cWork, 12, 230, 0.6);
  const workGlow = hit(frame, cWork, 7, 0.55);

  const buddyHop =
    -5 * hit(frame, cDouble + 2, 8, 0.55) - 6 * hit(frame, cWork + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cOpus, 5, 8, 0.85) + wiggle(frame, cWork, 6, 8, 0.85);

  const tileLabel: React.CSSProperties = {
    fontFamily: monoFontFamily,
    fontSize: 28,
    fontWeight: 700,
    letterSpacing: 1.6,
    color: COLORS.ink,
    lineHeight: 1.1,
  };
  const tileSub: React.CSSProperties = {
    marginTop: 4,
    fontFamily: monoFontFamily,
    fontSize: 23,
    fontWeight: 600,
    color: COLORS.secondary,
  };

  return (
    <Layout beatIndex={0}>
      <SceneCard
        title="stop paying double"
        reveal={[
          {at: cStop, bottom: 320},
          {at: cSonnet, bottom: 410},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Two price-tag tiles */}
        <div style={{position: 'absolute', left: 20, top: 20, width: 786, height: 282}}>
          {/* OPUS tile — $4, red 2× chip */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 384,
              height: 282,
              borderRadius: 26,
              backgroundColor: COLORS.errorSoft,
              border: '2px solid rgba(239,68,68,0.35)',
              boxSizing: 'border-box',
              padding: '22px 24px',
              ...riseStyle(opusIn, 22),
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <div>
                <div style={tileLabel}>OPUS 5.6</div>
                <div style={tileSub}>per 1M input tokens</div>
              </div>
            </div>
            <div
              style={{
                marginTop: 26,
                fontFamily: headingFontFamily,
                fontSize: 118,
                fontWeight: 700,
                letterSpacing: '-0.04em',
                lineHeight: 0.95,
                color: '#D92D2D',
                transform: `scale(${1 + 0.04 * doublePing})`,
                transformOrigin: 'left bottom',
                whiteSpace: 'nowrap',
              }}
            >
              $4
            </div>
            {frame >= cDouble ? (
              <span
                style={{
                  position: 'absolute',
                  right: 22,
                  bottom: 22,
                  display: 'inline-flex',
                  alignItems: 'center',
                  height: 52,
                  padding: '0 20px',
                  borderRadius: 999,
                  backgroundColor: COLORS.error,
                  color: '#FFFFFF',
                  fontFamily: headingFontFamily,
                  fontSize: 30,
                  fontWeight: 700,
                  lineHeight: 1,
                  opacity: Math.min(1, doublePop * 2.4),
                  transform: `scale(${0.75 + 0.25 * doublePop})`,
                  boxShadow: '0 8px 20px rgba(239,68,68,0.30)',
                }}
              >
                2×
              </span>
            ) : null}
          </div>

          {/* SONNET tile — $2, green check on "work" */}
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              width: 384,
              height: 282,
              borderRadius: 26,
              backgroundColor: COLORS.passSoft,
              border: '2px solid rgba(24,180,107,0.34)',
              boxSizing: 'border-box',
              padding: '22px 24px',
              opacity: sonnetIn,
              transform: `translateY(${(1 - sonnetIn) * 22}px) scale(${0.94 + 0.06 * sonnetPop})`,
              boxShadow: `0 0 0 ${3 * workGlow}px rgba(24,180,107,${0.18 * workGlow})`,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <div>
                <div style={tileLabel}>SONNET 5.6</div>
                <div style={tileSub}>per 1M input tokens</div>
              </div>
            </div>
            <div
              style={{
                marginTop: 26,
                fontFamily: headingFontFamily,
                fontSize: 118,
                fontWeight: 700,
                letterSpacing: '-0.04em',
                lineHeight: 0.95,
                color: '#0E8A54',
                whiteSpace: 'nowrap',
              }}
            >
              $2
            </div>
            {frame >= cWork ? (
              <span
                style={{
                  position: 'absolute',
                  right: 22,
                  top: 20,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  height: 52,
                  padding: '0 18px',
                  borderRadius: 999,
                  backgroundColor: COLORS.pass,
                  color: '#FFFFFF',
                  fontFamily: headingFontFamily,
                  fontSize: 28,
                  fontWeight: 700,
                  lineHeight: 1,
                  opacity: Math.min(1, workPop * 2.4),
                  transform: `scale(${0.75 + 0.25 * workPop})`,
                  boxShadow: '0 8px 20px rgba(24,180,107,0.30)',
                }}
              >
                <Check size={26} weight="bold" color="#FFFFFF" />
                same work
              </span>
            ) : null}
          </div>
        </div>

        {/* Bottom strip — verdict line on "work" */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 322,
            width: 786,
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            opacity: frame >= cWork ? Math.min(1, workPop * 2.4) : 0,
            transform: `scale(${0.85 + 0.15 * workPop})`,
          }}
        >
          <IconBadge icon={Check} tone="pass" size={44} radius={22} />
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 34,
              fontWeight: 700,
              color: COLORS.ink,
              whiteSpace: 'nowrap',
            }}
          >
            Half the price. Same work.
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
