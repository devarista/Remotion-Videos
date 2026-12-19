import type {FC} from 'react';
import {Database, Lightning, Warning, X} from '@phosphor-icons/react';
import {interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  EASE_IN_OUT,
  EASE_OUT,
  easeProgress,
  enterAt,
  hit,
  ping,
  riseStyle,
  springPop,
  tween,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

const TTL_R = 20;
const TTL_C = 2 * Math.PI * TTL_R;

/** REHOOK — "If Redis dies, every request hits Postgres at once. That's a stampede." */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cRedis = cue('rehook', 1);
  const cDies = cue('rehook', 2);
  const cEvery = cue('rehook', 3);
  const cRequest = cue('rehook', 4);
  const cHits = cue('rehook', 5);
  const cPostgres = cue('rehook', 6);
  const cOnce = cue('rehook', 8);
  const cStampede = cue('rehook', 11);

  const shellIn = enterAt(frame, cRedis, 14);
  const redisIn = enterAt(frame, cRedis, 12);
  const diesP = enterAt(frame, cDies, 8);
  const downPop = springPop(frame, fps, cDies, 11, 240, 0.6);
  const nodeShake =
    frame >= cDies
      ? Math.sin((frame - cDies) * 2.6) * Math.exp(-(frame - cDies) / 5) * 5
      : 0;

  // TTL ring is full when the node lands at the Redis cue and snaps to empty on "dies".
  const ttlLeft =
    frame <= cRedis
      ? 1
      : frame >= cDies
        ? 0
        : Math.max(0, 1 - (frame - cRedis) / Math.max(1, cDies - cRedis));
  const ttlOffset = TTL_C * (1 - ttlLeft);

  const vaultIn = enterAt(frame, cEvery, 12);
  const vaultPulse = Math.max(0, ping(frame, cPostgres, 6, 0.6));
  const fillP = easeProgress(frame, cPostgres + 3, 22);
  const filled = Math.min(100, Math.floor(fillP * 100));
  const fullPop = Math.max(0, springPop(frame, fps, cOnce, 10, 240, 0.6));
  const fullGlow = hit(frame, cOnce, 7, 0.55);
  const meterColor = interpolateColors(fillP, [0, 0.5, 1], [
    COLORS.accent,
    '#F59E0B',
    COLORS.error,
  ]);

  // 6 request pills in a 2×3 grid between the nodes.
  const pills = Array.from({length: 6}, (_, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const appearAt = cRequest + i * 2;
    const appear = springPop(frame, fps, appearAt, 12, 230, 0.6);
    const launch = tween(frame, cHits + i * 1.2, 16, 0, 1, EASE_IN_OUT);
    const fade = tween(frame, cHits + i * 1.2 + 6, 12, 0, 1, EASE_OUT);
    return {
      i,
      appearAt,
      appear,
      launch,
      fade,
      left: 262 + col * 96,
      top: 132 + row * 56,
      dx: launch * 300,
      dy: -launch * (row - 1) * 22,
    };
  });

  const stIn = springPop(frame, fps, cStampede, 10, 240, 0.6);
  const ringP = tween(frame, cStampede, 16, 0, 1, EASE_OUT);
  const shake =
    frame >= cStampede
      ? Math.sin((frame - cStampede) * 2.8) * Math.exp(-(frame - cStampede) / 4.5) * 7
      : 0;
  const stampVisible = frame >= cStampede;

  const buddyHop =
    -4 * hit(frame, cDies + 2, 8, 0.55) - 7 * hit(frame, cStampede + 2, 8, 0.55);
  const buddyTilt =
    wiggle(frame, cDies, 6, 8, 0.85) + wiggle(frame, cStampede, 8, 8, 0.85);

  const nodeBg = interpolateColors(diesP, [0, 1], ['#F8F6F0', COLORS.errorSoft]);
  const nodeBorder = interpolateColors(diesP, [0, 1], [COLORS.cardBorder, 'rgba(239,68,68,0.5)']);
  const ringColor = interpolateColors(diesP, [0, 1], [COLORS.accent, COLORS.error]);

  return (
    <Layout beatIndex={3}>
      <SceneCard
        title="cache stampede"
        reveal={[
          {at: cRedis, bottom: 444},
          {at: cStampede, bottom: 560},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Diagram stage */}
        <div
          style={{
            position: 'absolute',
            left: 24,
            top: 16,
            width: 778,
            height: 420,
          }}
        >
          {/* Redis bodyguard node */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 46,
              width: 238,
              height: 268,
              borderRadius: 24,
              backgroundColor: nodeBg,
              border: `2px solid ${nodeBorder}`,
              boxSizing: 'border-box',
              padding: 16,
              opacity: redisIn,
              transform: `translateY(${(1 - redisIn) * 20}px) translateX(${nodeShake}px)`,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <IconBadge icon={Lightning} tone="softAccent" size={46} />
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 26,
                  fontWeight: 700,
                  letterSpacing: 1.2,
                  color: COLORS.ink,
                }}
              >
                REDIS
              </span>
            </div>

            <div
              style={{
                marginTop: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '7px 14px',
                  borderRadius: 999,
                  backgroundColor: COLORS.accentSoft,
                  border: '2px solid rgba(47,91,255,0.3)',
                  color: COLORS.accent,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                }}
              >
                hot key
              </span>
              <svg width={50} height={50} viewBox="0 0 50 50" style={{display: 'block'}}>
                <circle cx="25" cy="25" r={TTL_R} fill="#FFFFFF" stroke="#E7E3DA" strokeWidth="6" />
                <circle
                  cx="25"
                  cy="25"
                  r={TTL_R}
                  fill="none"
                  stroke={ringColor}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={`${TTL_C} ${TTL_C}`}
                  strokeDashoffset={ttlOffset}
                  transform="rotate(-90 25 25)"
                />
                <circle cx="25" cy="25" r="4" fill={ringColor} />
              </svg>
            </div>

            <div style={{marginTop: 18, position: 'relative', height: 48}}>
              {frame < cDies ? (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '8px 16px',
                    borderRadius: 999,
                    backgroundColor: COLORS.passSoft,
                    border: '2px solid rgba(24,180,107,0.34)',
                    color: '#0E8A54',
                    fontFamily: monoFontFamily,
                    fontSize: 24,
                    fontWeight: 700,
                    opacity: 1 - diesP,
                  }}
                >
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: COLORS.pass,
                    }}
                  />
                  online
                </span>
              ) : (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '8px 16px',
                    borderRadius: 999,
                    backgroundColor: '#FFFFFF',
                    border: '2px solid rgba(239,68,68,0.5)',
                    color: '#D92D2D',
                    fontFamily: monoFontFamily,
                    fontSize: 24,
                    fontWeight: 700,
                    opacity: Math.min(1, downPop * 2.2),
                    transform: `scale(${0.8 + 0.2 * downPop})`,
                    transformOrigin: 'left center',
                  }}
                >
                  <X size={24} weight="bold" color={COLORS.error} />
                  down
                </span>
              )}
            </div>
          </div>

          {/* Request pills */}
          {pills.map((p) => {
            if (frame < p.appearAt) {
              return null;
            }
            const fill = interpolateColors(p.launch, [0, 1], [
              COLORS.accentSoft,
              COLORS.errorSoft,
            ]);
            const stroke = interpolateColors(p.launch, [0, 1], [
              'rgba(47,91,255,0.35)',
              'rgba(239,68,68,0.55)',
            ]);
            const ink = interpolateColors(p.launch, [0, 1], [COLORS.accent, '#D92D2D']);
            return (
              <div
                key={p.i}
                style={{
                  position: 'absolute',
                  left: p.left,
                  top: p.top,
                  width: 86,
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: fill,
                  border: `2px solid ${stroke}`,
                  boxSizing: 'border-box',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  color: ink,
                  opacity: Math.min(1, p.appear * 2.2) * (1 - 0.92 * p.fade),
                  transform: `translate(${p.dx}px, ${p.dy}px) scale(${0.7 + 0.3 * p.appear})`,
                  zIndex: 3,
                }}
              >
                req
              </div>
            );
          })}

          {/* Postgres vault node with 100 connection slots */}
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 12,
              width: 286,
              height: 326,
              borderRadius: 24,
              backgroundColor: '#F8F6F0',
              border: `2px solid ${COLORS.cardBorder}`,
              boxSizing: 'border-box',
              padding: 16,
              opacity: vaultIn,
              transform: `translateY(${(1 - vaultIn) * 20}px) scale(${
                0.95 + 0.05 * vaultIn + 0.04 * vaultPulse
              })`,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <IconBadge icon={Database} tone="softAccent" size={46} />
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 26,
                  fontWeight: 700,
                  letterSpacing: 1.2,
                  color: COLORS.ink,
                }}
              >
                POSTGRES
              </span>
            </div>

            <div
              style={{
                marginTop: 16,
                width: 216,
                display: 'flex',
                flexWrap: 'wrap',
                gap: 4,
              }}
            >
              {Array.from({length: 100}, (_, i) => {
                const on = i < filled;
                return (
                  <span
                    key={i}
                    style={{
                      width: 18,
                      height: 12,
                      borderRadius: 3,
                      backgroundColor: on
                        ? i < 70
                          ? meterColor
                          : COLORS.error
                        : '#E7E3DA',
                    }}
                  />
                );
              })}
            </div>

            <div
              style={{
                marginTop: 12,
                transform: `scale(${1 + 0.06 * fullGlow})`,
                transformOrigin: 'left center',
              }}
            >
              <div
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 28,
                  fontWeight: 700,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  color: interpolateColors(fillP, [0, 1], [COLORS.ink, COLORS.error]),
                  textShadow: `0 0 ${10 * fullGlow}px rgba(239,68,68,${0.35 * fullGlow})`,
                }}
              >
                {filled} / 100
              </div>
              <div style={{marginTop: 6, height: 30, position: 'relative'}}>
                {frame < cOnce ? (
                  <span
                    style={{
                      fontFamily: monoFontFamily,
                      fontSize: 24,
                      fontWeight: 600,
                      lineHeight: '30px',
                      color: COLORS.secondary,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    connections
                  </span>
                ) : (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      height: 30,
                      padding: '0 12px',
                      borderRadius: 999,
                      backgroundColor: COLORS.error,
                      color: '#FFFFFF',
                      fontFamily: monoFontFamily,
                      fontSize: 24,
                      fontWeight: 700,
                      lineHeight: 1,
                      opacity: Math.min(1, fullPop * 2.2),
                      transform: `scale(${0.75 + 0.25 * fullPop})`,
                      transformOrigin: 'left center',
                    }}
                  >
                    maxed
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Stampede label block */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 458,
            width: 826,
            height: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {stampVisible ? (
            <>
              <div
                style={{
                  position: 'absolute',
                  width: 560,
                  height: 92,
                  borderRadius: 28,
                  border: '4px solid rgba(239,68,68,0.45)',
                  opacity: (1 - ringP) * 0.85,
                  transform: `scale(${1 + 0.26 * ringP})`,
                }}
              />
              <div
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '14px 32px',
                  borderRadius: 24,
                  backgroundColor: COLORS.errorSoft,
                  border: '3px solid rgba(239,68,68,0.5)',
                  boxShadow: '0 12px 30px rgba(239,68,68,0.18)',
                  opacity: Math.min(1, stIn * 2.2),
                  transform: `translateX(${shake}px) scale(${
                    0.86 + 0.14 * stIn
                  })`,
                }}
              >
                <Warning size={48} weight="fill" color={COLORS.error} />
                <span
                  style={{
                    fontFamily: headingFontFamily,
                    fontSize: 58,
                    fontWeight: 700,
                    letterSpacing: '-0.01em',
                    lineHeight: 1,
                    color: '#D92D2D',
                    whiteSpace: 'nowrap',
                  }}
                >
                  CACHE STAMPEDE
                </span>
              </div>
            </>
          ) : null}
        </div>
      </SceneCard>
    </Layout>
  );
};
