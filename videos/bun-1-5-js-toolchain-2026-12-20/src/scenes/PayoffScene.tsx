import type {FC} from 'react';
import {
  CheckCircle,
  Info,
  Lightning,
  Monitor,
} from '@phosphor-icons/react';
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

/** 100 = warm-up JIT speed; compiled Express / Fastify run 11% / 20% slower. */
const BAR_MAX = 120;
const JIT_PCT = (100 / BAR_MAX) * 100;

const PairBar: FC<{pct: number; color: string; grow: number}> = ({
  pct,
  color,
  grow,
}) => (
  <div
    style={{
      height: 12,
      width: '100%',
      borderRadius: 999,
      backgroundColor: '#F0EDE6',
      overflow: 'hidden',
    }}
  >
    <div
      style={{
        height: '100%',
        width: `${pct}%`,
        borderRadius: 999,
        backgroundColor: color,
        transformOrigin: 'left center',
        transform: `scaleX(${grow})`,
      }}
    />
  </div>
);

/**
 * PAYOFF — "Keep it for CLIs and serverless. A warmed-up JIT still wins:
 * compiled Express runs 11% slower, Fastify 20%. You only build for your own
 * platform." Green good-fit chips, a neutral ink/orange warm-up comparison
 * card, and a blue caveat panel (platform target, no language server,
 * command list, existing scripts still win). No red — trade-offs are neutral.
 */
export const PayoffScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const c0 = cue('payoff', 0); // "Keep"
  const cClis = cue('payoff', 3); // "CLIs"
  const cServerless = cue('payoff', 5); // "serverless"
  const cWarm = cue('payoff', 6); // "A"
  const cWins = cue('payoff', 10); // "wins"
  const cCompiled = cue('payoff', 11); // "compiled"
  const c11 = cue('payoff', 14); // "11%"
  const cFastify = cue('payoff', 16); // "Fastify"
  const c20 = cue('payoff', 17); // "20%"
  const cYou = cue('payoff', 18); // "You"
  const cBuild = cue('payoff', 20); // "build"

  const shellIn = enterAt(frame, c0, 14);
  const goodIn = enterAt(frame, c0, 12);
  const b1In = enterAt(frame, cWarm, 12);
  const b2In = enterAt(frame, cCompiled, 12);
  const b3In = enterAt(frame, cFastify, 12);
  const caveatIn = enterAt(frame, cYou, 12);

  const clisPop = springPop(frame, fps, cClis, 12, 230, 0.6);
  const serverlessPop = springPop(frame, fps, cServerless, 12, 230, 0.6);
  const coldPop = springPop(frame, fps, cServerless + 10, 12, 230, 0.6);

  const grow1 = easeProgress(frame, cCompiled, 22);
  const grow2 = easeProgress(frame, cFastify, 22);
  const pop11 = hit(frame, c11, 6, 0.6);
  const pop20 = hit(frame, c20, 6, 0.6);

  const chip1Pop = springPop(frame, fps, cYou, 12, 230, 0.6);
  const chip2Pop = springPop(frame, fps, cBuild, 12, 230, 0.6);
  const row3In = enterAt(frame, cBuild + 8, 10);

  const buddyHop =
    -5 * hit(frame, cWins + 2, 8, 0.55) -
    5 * hit(frame, cYou + 2, 8, 0.55) -
    4 * hit(frame, c11 + 1, 8, 0.55) -
    4 * hit(frame, c20 + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cWins, 6, 8, 0.85);

  const chipStyle = (cueFrame: number, pop: number) => ({
    display: 'inline-flex',
    alignItems: 'center',
    height: 58,
    padding: '0 24px',
    borderRadius: 999,
    backgroundColor: COLORS.passSoft,
    border: '2px solid rgba(24,180,107,0.34)',
    color: '#0E8A54',
    fontFamily: headingFontFamily,
    fontSize: 29,
    fontWeight: 700,
    lineHeight: 1,
    whiteSpace: 'nowrap' as const,
    opacity: frame >= cueFrame ? Math.min(1, pop * 2.4) : 0,
    transform: `scale(${0.78 + 0.22 * pop})`,
  });

  return (
    <Layout beatIndex={5}>
      <SceneCard
        title="when to ship compiled"
        reveal={[
          {at: c0, bottom: 132},
          {at: cWarm, bottom: 200},
          {at: cCompiled, bottom: 294},
          {at: cFastify, bottom: 388},
          {at: cYou, bottom: 624},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Block A — good fit chips */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 22,
            width: 782,
            height: 100,
            ...riseStyle(goodIn, 16),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
            <CheckCircle size={24} weight="fill" color="#0E8A54" />
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1.2,
                lineHeight: 1,
                color: '#0E8A54',
              }}
            >
              GOOD FIT
            </span>
          </div>
          <div style={{marginTop: 12, display: 'flex', gap: 12}}>
            <span style={chipStyle(cClis, clisPop)}>CLIs</span>
            <span style={chipStyle(cServerless, serverlessPop)}>
              serverless
            </span>
            <span style={chipStyle(cServerless + 10, coldPop)}>
              cold starts
            </span>
          </div>
        </div>

        {/* B1 — warm-up verdict header */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 134,
            width: 782,
            height: 56,
            boxSizing: 'border-box',
            borderRadius: 16,
            backgroundColor: '#F4F2EC',
            border: '2px solid rgba(13,15,20,0.12)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '0 18px',
            ...riseStyle(b1In, 16),
          }}
        >
          <IconBadge icon={Lightning} tone="ink" size={36} radius={10} />
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 31,
              fontWeight: 700,
              letterSpacing: '-0.015em',
              lineHeight: 1,
              color: COLORS.ink,
              whiteSpace: 'nowrap',
            }}
          >
            Warmed-up JIT still wins
          </span>
          <span
            style={{
              marginLeft: 'auto',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: COLORS.ink,
              }}
            />
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                color: COLORS.secondary,
                lineHeight: 1,
              }}
            >
              JIT
            </span>
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: COLORS.rust,
                marginLeft: 6,
              }}
            />
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                color: COLORS.secondary,
                lineHeight: 1,
              }}
            >
              compiled
            </span>
          </span>
        </div>

        {/* B2 — Express row */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 198,
            width: 782,
            height: 86,
            boxSizing: 'border-box',
            borderRadius: 16,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '0 18px',
            ...riseStyle(b2In, 16),
          }}
        >
          <span
            style={{
              width: 108,
              flex: '0 0 auto',
              fontFamily: monoFontFamily,
              fontSize: 28,
              fontWeight: 700,
              lineHeight: 1,
              color: COLORS.ink,
            }}
          >
            Express
          </span>
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <PairBar pct={JIT_PCT} color={COLORS.ink} grow={grow1} />
            <PairBar
              pct={((100 + 11) / BAR_MAX) * 100}
              color={COLORS.rust}
              grow={grow1}
            />
          </div>
          <span
            style={{
              width: 186,
              flex: '0 0 auto',
              textAlign: 'right',
              fontFamily: headingFontFamily,
              fontSize: 31,
              fontWeight: 700,
              letterSpacing: '-0.015em',
              lineHeight: 1,
              color: COLORS.ink,
              whiteSpace: 'nowrap',
              transform: `scale(${1 + 0.1 * pop11})`,
              transformOrigin: 'right center',
            }}
          >
            11% slower
          </span>
        </div>

        {/* B3 — Fastify row */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 292,
            width: 782,
            height: 86,
            boxSizing: 'border-box',
            borderRadius: 16,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '0 18px',
            ...riseStyle(b3In, 16),
          }}
        >
          <span
            style={{
              width: 108,
              flex: '0 0 auto',
              fontFamily: monoFontFamily,
              fontSize: 28,
              fontWeight: 700,
              lineHeight: 1,
              color: COLORS.ink,
            }}
          >
            Fastify
          </span>
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <PairBar pct={JIT_PCT} color={COLORS.ink} grow={grow2} />
            <PairBar
              pct={((100 + 20) / BAR_MAX) * 100}
              color={COLORS.rust}
              grow={grow2}
            />
          </div>
          <span
            style={{
              width: 186,
              flex: '0 0 auto',
              textAlign: 'right',
              fontFamily: headingFontFamily,
              fontSize: 31,
              fontWeight: 700,
              letterSpacing: '-0.015em',
              lineHeight: 1,
              color: COLORS.ink,
              whiteSpace: 'nowrap',
              transform: `scale(${1 + 0.1 * pop20})`,
              transformOrigin: 'right center',
            }}
          >
            20% slower
          </span>
        </div>

        {/* Block C — caveat panel */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 400,
            width: 782,
            height: 214,
            boxSizing: 'border-box',
            borderRadius: 20,
            backgroundColor: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.22)',
            padding: '14px 18px',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            ...riseStyle(caveatIn, 16),
          }}
        >
          <span
            style={{
              alignSelf: 'flex-start',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              height: 50,
              padding: '0 18px',
              borderRadius: 14,
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(47,91,255,0.28)',
              color: COLORS.accent,
              fontFamily: headingFontFamily,
              fontSize: 27,
              fontWeight: 600,
              lineHeight: 1,
              whiteSpace: 'nowrap',
              opacity: frame >= cYou ? Math.min(1, chip1Pop * 2.4) : 0,
              transform: `scale(${0.82 + 0.18 * chip1Pop})`,
              transformOrigin: 'left center',
            }}
          >
            <Monitor size={26} weight="bold" color={COLORS.accent} />
            builds target your platform
          </span>
          <span
            style={{
              alignSelf: 'flex-start',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              height: 50,
              padding: '0 18px',
              borderRadius: 14,
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(47,91,255,0.28)',
              color: COLORS.accent,
              fontFamily: headingFontFamily,
              fontSize: 27,
              fontWeight: 600,
              lineHeight: 1,
              whiteSpace: 'nowrap',
              opacity: frame >= cBuild ? Math.min(1, chip2Pop * 2.4) : 0,
              transform: `scale(${0.82 + 0.18 * chip2Pop})`,
              transformOrigin: 'left center',
            }}
          >
            <Info size={26} weight="bold" color={COLORS.accent} />
            bun check: no language server
          </span>
          <div
            style={{
              marginTop: 2,
              paddingTop: 8,
              borderTop: '1.5px solid rgba(47,91,255,0.18)',
              ...riseStyle(row3In, 8),
            }}
          >
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                lineHeight: 1.2,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
              }}
            >
              bun check · bun lint · bun fmt · bun test
            </div>
            <div
              style={{
                marginTop: 4,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                lineHeight: 1.2,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              existing scripts still win — use --no-script
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
