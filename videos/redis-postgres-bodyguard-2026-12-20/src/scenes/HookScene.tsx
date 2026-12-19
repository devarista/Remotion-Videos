import type {FC} from 'react';
import {Database, Lightning} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
import {COLORS, CARD_SHADOW} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  countUp,
  easeProgress,
  enterAt,
  fmtInt,
  hit,
  ping,
  riseStyle,
  springPop,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * HOOK — "Postgres defaults to 100 connections. One Redis handles over
 * 100,000 operations a second." (Hook verbatim; orange hero numerals only.)
 */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cPostgres = cue('hook', 0);
  const cDefaults = cue('hook', 1);
  const c100 = cue('hook', 3);
  const cConn = cue('hook', 4);
  const cRedis = cue('hook', 6);
  const c100k = cue('hook', 9);
  const cOps = cue('hook', 10);

  const shellIn = enterAt(frame, cPostgres, 14);

  const header1In = enterAt(frame, cPostgres, 12);
  const hero1In = enterAt(frame, c100, 10);
  const sub1In = enterAt(frame, cConn, 10);
  const value100 = countUp(frame, c100, 20, 100);
  const num1Pop = Math.max(0, ping(frame, c100, 5, 0.8));

  const vsPop = springPop(frame, fps, cDefaults, 12, 230, 0.6);
  const vsVisible = frame >= cDefaults;

  const header2In = enterAt(frame, cRedis, 12);
  const hero2In = enterAt(frame, c100k, 10);
  const sub2In = enterAt(frame, cOps, 10);
  const value100k = countUp(frame, c100k, 22, 100000);
  const num2Pop = Math.max(0, ping(frame, c100k, 5, 0.8));

  const buddyHop =
    -5 * hit(frame, c100 + 2, 8, 0.55) - 6 * hit(frame, c100k + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cRedis, 5, 8, 0.85);

  return (
    <Layout beatIndex={0}>
      <SceneCard
        title="connections vs operations"
        reveal={[
          {at: cPostgres, bottom: 252},
          {at: cRedis, bottom: 436},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* ROW 1 — Postgres: default 100 connections */}
        <div
          style={{
            position: 'absolute',
            left: 26,
            top: 22,
            width: 774,
            height: 166,
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 46,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              ...riseStyle(header1In, 18),
            }}
          >
            <IconBadge icon={Database} tone="softAccent" size={62} />
            <div>
              <div
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 30,
                  fontWeight: 700,
                  letterSpacing: 1.4,
                  lineHeight: 1.1,
                  color: COLORS.ink,
                }}
              >
                POSTGRES
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 600,
                  color: COLORS.secondary,
                }}
              >
                max_connections
              </div>
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              textAlign: 'right',
              ...riseStyle(hero1In, 18),
            }}
          >
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 122,
                fontWeight: 700,
                lineHeight: 0.9,
                letterSpacing: '-0.035em',
                color: COLORS.rust,
                transform: `scale(${1 + 0.035 * num1Pop})`,
                transformOrigin: 'right bottom',
                whiteSpace: 'nowrap',
              }}
            >
              {fmtInt(value100)}
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: headingFontFamily,
                fontSize: 30,
                fontWeight: 600,
                color: COLORS.ink,
                ...riseStyle(sub1In, 10),
              }}
            >
              default connections
            </div>
          </div>
        </div>

        {/* VS chip between the two rows */}
        {vsVisible ? (
          <div
            style={{
              position: 'absolute',
              left: 387 - 27,
              top: 196,
              width: 54,
              height: 54,
              borderRadius: 27,
              backgroundColor: COLORS.card,
              border: `2px solid ${COLORS.cardBorder}`,
              boxShadow: CARD_SHADOW,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: monoFontFamily,
              fontSize: 26,
              fontWeight: 700,
              color: COLORS.ink,
              opacity: Math.min(1, vsPop * 2.2),
              transform: `scale(${0.7 + 0.3 * vsPop})`,
              zIndex: 4,
            }}
          >
            vs
          </div>
        ) : null}

        {/* ROW 2 — Redis: over 100,000 operations a second */}
        <div
          style={{
            position: 'absolute',
            left: 26,
            top: 266,
            width: 774,
            height: 166,
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 46,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              ...riseStyle(header2In, 18),
            }}
          >
            <IconBadge icon={Lightning} tone="softAccent" size={62} />
            <div>
              <div
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 30,
                  fontWeight: 700,
                  letterSpacing: 1.4,
                  lineHeight: 1.1,
                  color: COLORS.ink,
                }}
              >
                REDIS
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 600,
                  color: COLORS.secondary,
                }}
              >
                single instance
              </div>
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              textAlign: 'right',
              ...riseStyle(hero2In, 18),
            }}
          >
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 122,
                fontWeight: 700,
                lineHeight: 0.9,
                letterSpacing: '-0.035em',
                color: COLORS.rust,
                transform: `scale(${1 + 0.035 * num2Pop})`,
                transformOrigin: 'right bottom',
                whiteSpace: 'nowrap',
              }}
            >
              {fmtInt(value100k)}
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: headingFontFamily,
                fontSize: 30,
                fontWeight: 600,
                color: COLORS.ink,
                ...riseStyle(sub2In, 10),
              }}
            >
              operations / second
            </div>
          </div>
        </div>

        {/* subtle top hairline accent so the two-row card reads as one table */}
        <div
          style={{
            position: 'absolute',
            left: 26,
            top: 258,
            width: 774,
            height: 2,
            backgroundColor: COLORS.cardBorder,
            opacity: easeProgress(frame, cRedis, 14),
          }}
        />
      </SceneCard>
    </Layout>
  );
};
