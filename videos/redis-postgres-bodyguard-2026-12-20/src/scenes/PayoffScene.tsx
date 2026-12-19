import type {FC, ReactNode} from 'react';
import {
  Check,
  Database,
  Lightning,
  LockKey,
  ShieldCheck,
  Timer,
} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  EASE_IN_OUT,
  enterAt,
  hit,
  riseStyle,
  springPop,
  tween,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

const dataChip = (loose = false): React.CSSProperties => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  padding: loose ? '7px 15px' : '8px 16px',
  borderRadius: 12,
  backgroundColor: COLORS.accentSoft,
  border: '2px solid rgba(47,91,255,0.3)',
  color: COLORS.accent,
  fontFamily: headingFontFamily,
  fontSize: 28,
  fontWeight: 700,
  lineHeight: 1,
  whiteSpace: 'nowrap',
});

const AllocationCard: FC<{
  enter: number;
  icon: typeof Lightning;
  title: string;
  chips: Array<{label: string; at: number; pop: number}>;
  checkAt: number;
  checkPop: number;
  children?: ReactNode;
}> = ({enter, icon, title, chips, checkAt, checkPop, children}) => (
  <div
    style={{
      position: 'relative',
      width: 385,
      height: 156,
      borderRadius: 22,
      backgroundColor: '#F8F6F0',
      border: `2px solid ${COLORS.cardBorder}`,
      boxSizing: 'border-box',
      padding: '14px 18px',
      ...riseStyle(enter, 20),
    }}
  >
    <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
      <IconBadge icon={icon} tone="softAccent" size={46} />
      <span
        style={{
          fontFamily: headingFontFamily,
          fontSize: 32,
          fontWeight: 700,
          color: COLORS.ink,
          lineHeight: 1.05,
        }}
      >
        {title}
      </span>
    </div>
    {checkAt >= 0 && checkPop > 0.001 ? (
      <span
        style={{
          position: 'absolute',
          right: 14,
          top: 14,
          opacity: Math.min(1, checkPop * 2.2),
          transform: `scale(${0.7 + 0.3 * checkPop})`,
        }}
      >
        <IconBadge icon={Check} tone="pass" size={34} radius={17} />
      </span>
    ) : null}
    <div style={{marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 8}}>{children}</div>
  </div>
);

/** PAYOFF — "Sessions and hot reads go in Redis. Orders and money stay in Postgres.
 * Protect the vault. Jitter your TTLs. Let one request rebuild a missing key
 * while the rest wait." */
export const PayoffScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cSessions = cue('payoff', 0);
  const cReads = cue('payoff', 3);
  const cRedis = cue('payoff', 6);
  const cOrders = cue('payoff', 7);
  const cMoney = cue('payoff', 9);
  const cPostgres = cue('payoff', 12);
  const cProtect = cue('payoff', 13);
  const cJitter = cue('payoff', 16);
  const cTTLs = cue('payoff', 18);
  const cLet = cue('payoff', 19);
  const cOne = cue('payoff', 20);
  const cRequest = cue('payoff', 21);
  const cRebuild = cue('payoff', 22);
  const cKey = cue('payoff', 25);
  const cWait = cue('payoff', 29);

  const shellIn = enterAt(frame, cSessions, 14);

  const redisCardIn = enterAt(frame, cSessions, 12);
  const sessionsPop = springPop(frame, fps, cSessions + 7, 12, 230, 0.6);
  const hotReadsPop = springPop(frame, fps, cReads, 12, 230, 0.6);
  const redisCheck = springPop(frame, fps, cRedis, 11, 240, 0.6);

  const pgCardIn = enterAt(frame, cOrders, 12);
  const ordersPop = springPop(frame, fps, cOrders + 7, 12, 230, 0.6);
  const moneyPop = springPop(frame, fps, cMoney, 12, 230, 0.6);
  const pgCheck = springPop(frame, fps, cPostgres, 11, 240, 0.6);

  const headerIn = enterAt(frame, cProtect, 12);

  const fix1In = enterAt(frame, cJitter, 12);
  const ttlValues = ['55m', '58m', '60m', '63m', '65m'];
  const ttlPcts = [10, 30, 50, 70, 90];
  const ttlPops = ttlValues.map((_, i) =>
    springPop(frame, fps, cTTLs + i * 3, 12, 230, 0.6),
  );

  const fix2In = enterAt(frame, cLet, 12);
  const pillPops = [0, 1, 2, 3].map((i) =>
    springPop(frame, fps, cOne + i * 2, 12, 230, 0.6),
  );
  const moverPop = springPop(frame, fps, cOne + 8, 12, 230, 0.6);
  const moverDx =
    96 * tween(frame, cRequest, 8, 0, 1, EASE_IN_OUT) +
    174 * tween(frame, cRebuild, 12, 0, 1, EASE_IN_OUT);
  const keyPop = springPop(frame, fps, cKey, 10, 240, 0.6);
  const keyGlow = hit(frame, cKey, 7, 0.55);

  const buddyHop =
    -4 * hit(frame, cRedis + 2, 8, 0.55) -
    4 * hit(frame, cKey + 2, 8, 0.55) -
    6 * hit(frame, cWait + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cProtect, 5, 8, 0.85);

  return (
    <Layout beatIndex={5}>
      <SceneCard
        title="who does what"
        reveal={[
          {at: cSessions, bottom: 178},
          {at: cProtect, bottom: 246},
          {at: cJitter, bottom: 440},
          {at: cLet, bottom: 658},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Block A — allocation cards */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 20,
            width: 786,
            height: 156,
            display: 'flex',
            gap: 16,
          }}
        >
          <AllocationCard
            enter={redisCardIn}
            icon={Lightning}
            title="Redis"
            chips={[]}
            checkAt={cRedis}
            checkPop={redisCheck}
          >
            {frame >= cSessions + 7 ? (
              <span
                style={{
                  ...dataChip(),
                  opacity: Math.min(1, sessionsPop * 2.4),
                  transform: `scale(${0.8 + 0.2 * sessionsPop})`,
                }}
              >
                Sessions
              </span>
            ) : null}
            {frame >= cReads ? (
              <span
                style={{
                  ...dataChip(),
                  opacity: Math.min(1, hotReadsPop * 2.4),
                  transform: `scale(${0.8 + 0.2 * hotReadsPop})`,
                }}
              >
                hot reads
              </span>
            ) : null}
          </AllocationCard>

          {frame >= cOrders ? (
            <AllocationCard
              enter={pgCardIn}
              icon={Database}
              title="Postgres"
              chips={[]}
              checkAt={cPostgres}
              checkPop={pgCheck}
            >
              {frame >= cOrders + 7 ? (
                <span
                  style={{
                    ...dataChip(),
                    opacity: Math.min(1, ordersPop * 2.4),
                    transform: `scale(${0.8 + 0.2 * ordersPop})`,
                  }}
                >
                  Orders
                </span>
              ) : null}
              {frame >= cMoney ? (
                <span
                  style={{
                    ...dataChip(),
                    opacity: Math.min(1, moneyPop * 2.4),
                    transform: `scale(${0.8 + 0.2 * moneyPop})`,
                  }}
                >
                  money
                </span>
              ) : null}
            </AllocationCard>
          ) : (
            <div style={{width: 385, height: 156}} />
          )}
        </div>

        {/* Block B — GUARD THE VAULT header */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 192,
            width: 786,
            height: 52,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            ...riseStyle(headerIn, 18),
          }}
        >
          <IconBadge icon={ShieldCheck} tone="pass" size={48} />
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 38,
              fontWeight: 700,
              letterSpacing: '-0.01em',
              color: COLORS.ink,
              lineHeight: 1,
            }}
          >
            GUARD THE VAULT
          </span>
        </div>

        {/* Block C1 — Jitter TTLs */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 258,
            width: 786,
            height: 180,
            borderRadius: 24,
            backgroundColor: '#F4FBF7',
            border: '2px solid rgba(24,180,107,0.3)',
            boxSizing: 'border-box',
            padding: '16px 22px',
            ...riseStyle(fix1In, 20),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <IconBadge icon={Timer} tone="pass" size={52} />
            <div>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 36,
                  fontWeight: 700,
                  color: COLORS.ink,
                  lineHeight: 1.05,
                }}
              >
                Jitter TTLs
              </div>
              <div
                style={{
                  marginTop: 3,
                  fontFamily: headingFontFamily,
                  fontSize: 26,
                  fontWeight: 600,
                  color: COLORS.secondary,
                  lineHeight: 1.15,
                }}
              >
                staggered expiry
              </div>
            </div>
          </div>

          <div style={{position: 'relative', marginTop: 14, height: 78}}>
            {/* expiry track */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 20,
                height: 12,
                borderRadius: 999,
                backgroundColor: '#E3F1EA',
              }}
            />
            {ttlValues.map((value, i) => {
              const p = ttlPops[i];
              return (
                <span key={value}>
                  <span
                    style={{
                      position: 'absolute',
                      left: `${ttlPcts[i]}%`,
                      top: 16,
                      width: 20,
                      height: 20,
                      borderRadius: 10,
                      backgroundColor: COLORS.pass,
                      border: '3px solid #FFFFFF',
                      boxSizing: 'border-box',
                      opacity: frame >= cTTLs + i * 3 ? Math.min(1, p * 2.4) : 0,
                      transform: `translateX(-50%) scale(${p})`,
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      left: `${ttlPcts[i]}%`,
                      top: 42,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: 40,
                      padding: '0 14px',
                      borderRadius: 10,
                      backgroundColor: '#FFFFFF',
                      border: '2px solid rgba(24,180,107,0.35)',
                      color: '#0E8A54',
                      fontFamily: monoFontFamily,
                      fontSize: 24,
                      fontWeight: 700,
                      lineHeight: 1,
                      whiteSpace: 'nowrap',
                      opacity: frame >= cTTLs + i * 3 ? Math.min(1, p * 2.4) : 0,
                      transform: `translateX(-50%) scale(${0.75 + 0.25 * p})`,
                    }}
                  >
                    {value}
                  </span>
                </span>
              );
            })}
          </div>
        </div>

        {/* Block C2 — One request rebuilds */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 454,
            width: 786,
            height: 200,
            borderRadius: 24,
            backgroundColor: '#F4FBF7',
            border: '2px solid rgba(24,180,107,0.3)',
            boxSizing: 'border-box',
            padding: '16px 22px',
            ...riseStyle(fix2In, 20),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <IconBadge icon={LockKey} tone="pass" size={52} />
            <div>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 36,
                  fontWeight: 700,
                  color: COLORS.ink,
                  lineHeight: 1.05,
                }}
              >
                One request rebuilds
              </div>
              <div
                style={{
                  marginTop: 3,
                  fontFamily: headingFontFamily,
                  fontSize: 26,
                  fontWeight: 600,
                  color: COLORS.secondary,
                  lineHeight: 1.15,
                }}
              >
                the rest wait
              </div>
            </div>
          </div>

          {/* coalescing visual */}
          <div style={{position: 'relative', marginTop: 12, height: 96, width: 742}}>
            {/* lock gate */}
            <div
              style={{
                position: 'absolute',
                left: 310,
                top: 7,
                width: 52,
                height: 52,
                borderRadius: 26,
                backgroundColor: '#FFFFFF',
                border: `2px solid ${COLORS.ink}`,
                boxSizing: 'border-box',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 5,
              }}
            >
              <LockKey size={28} weight="bold" color={COLORS.ink} />
            </div>

            {/* waiting pills */}
            {[0, 1, 2, 3].map((i) => {
              if (frame < cOne + i * 2) {
                return null;
              }
              const flipAt = cWait + i * 2;
              const flipDone = frame >= flipAt;
              const flipP = flipDone ? springPop(frame, fps, flipAt, 12, 240, 0.5) : 0;
              const p = pillPops[i];
              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: i * 74,
                    top: 10,
                    width: 68,
                    height: 46,
                    borderRadius: 12,
                    backgroundColor: flipDone ? COLORS.passSoft : COLORS.accentSoft,
                    border: `2px solid ${
                      flipDone ? 'rgba(24,180,107,0.45)' : 'rgba(47,91,255,0.35)'
                    }`,
                    boxSizing: 'border-box',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: Math.min(1, p * 2.4),
                    transform: `scale(${flipDone ? 0.86 + 0.14 * flipP : 0.75 + 0.25 * p})`,
                  }}
                >
                  {flipDone ? (
                    <Check size={26} weight="bold" color="#0E8A54" />
                  ) : (
                    <span
                      style={{
                        fontFamily: monoFontFamily,
                        fontSize: 24,
                        fontWeight: 700,
                        color: COLORS.accent,
                        lineHeight: 1,
                      }}
                    >
                      req
                    </span>
                  )}
                </div>
              );
            })}

            {/* chosen request pill (passes the lock gate to the vault) */}
            {frame >= cOne + 8 ? (
              <div
                style={{
                  position: 'absolute',
                  left: 296,
                  top: 10,
                  width: 74,
                  height: 46,
                  borderRadius: 12,
                  backgroundColor: COLORS.accent,
                  border: `2px solid ${COLORS.accent}`,
                  boxSizing: 'border-box',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  lineHeight: 1,
                  zIndex: 4,
                  opacity: Math.min(1, moverPop * 2.4),
                  transform: `translateX(${moverDx}px) scale(${0.75 + 0.25 * moverPop})`,
                  boxShadow: '0 6px 16px rgba(47,91,255,0.22)',
                }}
              >
                req
              </div>
            ) : null}

            {/* vault badge */}
            <div style={{position: 'absolute', left: 684, top: 0, width: 56, height: 56}}>
              <IconBadge icon={Database} tone="softAccent" size={56} />
            </div>

            {/* fresh key chip */}
            {frame >= cKey ? (
              <span
                style={{
                  position: 'absolute',
                  left: 606,
                  top: 58,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  height: 40,
                  padding: '0 14px',
                  borderRadius: 999,
                  backgroundColor: COLORS.passSoft,
                  border: '2px solid rgba(24,180,107,0.45)',
                  color: '#0E8A54',
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  opacity: Math.min(1, keyPop * 2.2),
                  transform: `scale(${0.75 + 0.25 * keyPop})`,
                  transformOrigin: 'left center',
                  boxShadow: `0 0 ${11 * keyGlow}px rgba(24,180,107,${0.35 * keyGlow})`,
                  zIndex: 6,
                }}
              >
                <Check size={22} weight="bold" color={COLORS.pass} />
                key
              </span>
            ) : null}
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
