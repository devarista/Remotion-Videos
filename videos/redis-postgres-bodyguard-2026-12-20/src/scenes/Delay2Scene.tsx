import type {FC} from 'react';
import {
  ArrowRight,
  Quotes,
  ShieldCheck,
} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {MeterBar, SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  easeProgress,
  enterAt,
  hit,
  ping,
  riseStyle,
  springPop,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

const chipStyle = (color: string, bg: string, border: string): React.CSSProperties => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  padding: '8px 16px',
  borderRadius: 999,
  backgroundColor: bg,
  border: `2px solid ${border}`,
  color,
  fontFamily: monoFontFamily,
  fontSize: 28,
  fontWeight: 700,
  lineHeight: 1,
  whiteSpace: 'nowrap',
});

/**
 * DELAY 2 — "RDB snapshots can lose minutes. AOF everysec can lose a second.
 * Redis's docs say run both for Postgres-level safety."
 */
export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cRDB = cue('delay2', 0);
  const cLose1 = cue('delay2', 3);
  const cMinutes = cue('delay2', 4);
  const cAOF = cue('delay2', 5);
  const cEverysec = cue('delay2', 6);
  const cLose2 = cue('delay2', 8);
  const cSecond = cue('delay2', 10);
  const cRedisDocs = cue('delay2', 11);
  const cDocs = cue('delay2', 12);
  const cRun = cue('delay2', 14);
  const cPG = cue('delay2', 17);
  const cSafety = cue('delay2', 18);

  const shellIn = enterAt(frame, cRDB, 14);
  const row1In = enterAt(frame, cRDB, 12);
  const value1In = enterAt(frame, cMinutes, 10);
  const value1Pop = springPop(frame, fps, cMinutes, 11, 230, 0.6);
  const num1Pop = Math.max(0, ping(frame, cMinutes, 5, 0.8));

  const row2In = enterAt(frame, cAOF, 12);
  const evPop = springPop(frame, fps, cEverysec, 12, 230, 0.6);
  const value2In = enterAt(frame, cSecond, 10);
  const value2Pop = springPop(frame, fps, cSecond, 11, 230, 0.6);
  const num2Pop = Math.max(0, ping(frame, cSecond, 5, 0.8));

  const docsIn = enterAt(frame, cRedisDocs, 12);
  const sourceIn = enterAt(frame, cDocs, 10);
  const run1Pop = springPop(frame, fps, cRun, 12, 230, 0.6);
  const run2Pop = springPop(frame, fps, cRun + 2, 12, 230, 0.6);
  const safetyIn = enterAt(frame, cPG, 10);
  const safetyPop = springPop(frame, fps, cSafety, 10, 240, 0.6);
  const safetyGlow = hit(frame, cSafety, 7, 0.55);

  const buddyHop =
    -4 * hit(frame, cMinutes + 2, 8, 0.55) -
    4 * hit(frame, cSecond + 2, 8, 0.55) -
    6 * hit(frame, cSafety + 2, 8, 0.55);

  const accentChip = chipStyle(COLORS.accent, COLORS.accentSoft, 'rgba(47,91,255,0.3)');

  return (
    <Layout beatIndex={2}>
      <SceneCard
        title="durability on a crash"
        reveal={[
          {at: cRDB, bottom: 174},
          {at: cAOF, bottom: 338},
          {at: cRedisDocs, bottom: 556},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
      >
        {/* ROW 1 — RDB snapshot: loses minutes */}
        <div
          style={{
            position: 'absolute',
            left: 24,
            top: 22,
            width: 778,
            height: 150,
            borderRadius: 24,
            backgroundColor: '#F8F6F0',
            border: `2px solid ${COLORS.cardBorder}`,
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            padding: '0 24px',
            ...riseStyle(row1In, 20),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <span style={accentChip}>RDB</span>
            <div>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 34,
                  fontWeight: 700,
                  color: COLORS.ink,
                  lineHeight: 1.05,
                }}
              >
                snapshot
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: headingFontFamily,
                  fontSize: 26,
                  fontWeight: 600,
                  color: COLORS.secondary,
                  lineHeight: 1.15,
                }}
              >
                point-in-time copy
              </div>
            </div>
          </div>

          <div
            style={{
              marginLeft: 'auto',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
            }}
          >
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 52,
                fontWeight: 700,
                lineHeight: 1,
                letterSpacing: '-0.02em',
                color: COLORS.error,
                opacity: value1In,
                transform: `translateY(${(1 - value1In) * 12}px) scale(${
                  0.86 + 0.14 * value1Pop
                }) scale(${1 + 0.03 * num1Pop})`,
                transformOrigin: 'right center',
                whiteSpace: 'nowrap',
              }}
            >
              − minutes
            </div>
            <div
              style={{
                width: 230,
                marginTop: 8,
                opacity: frame >= cLose1 ? 1 : 0,
              }}
            >
              <MeterBar
                value={easeProgress(frame, cLose1, 16)}
                color={COLORS.error}
                track="#F7E4E4"
                height={10}
              />
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                color: COLORS.secondary,
                opacity: value1In,
              }}
            >
              latest writes
            </div>
          </div>
        </div>

        {/* ROW 2 — AOF everysec: loses a second */}
        <div
          style={{
            position: 'absolute',
            left: 24,
            top: 186,
            width: 778,
            height: 150,
            borderRadius: 24,
            backgroundColor: '#F8F6F0',
            border: `2px solid ${COLORS.cardBorder}`,
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            padding: '0 24px',
            ...riseStyle(row2In, 20),
          }}
        >
          <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <span style={accentChip}>AOF</span>
              {frame >= cEverysec ? (
                <span
                  style={{
                    ...accentChip,
                    opacity: Math.min(1, evPop * 2.4),
                    transform: `scale(${0.8 + 0.2 * evPop})`,
                    transformOrigin: 'left center',
                  }}
                >
                  everysec
                </span>
              ) : null}
            </div>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 26,
                fontWeight: 600,
                color: COLORS.secondary,
                lineHeight: 1.15,
              }}
            >
              append-only file
            </div>
          </div>

          <div
            style={{
              marginLeft: 'auto',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
            }}
          >
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 52,
                fontWeight: 700,
                lineHeight: 1,
                letterSpacing: '-0.02em',
                color: COLORS.error,
                opacity: value2In,
                transform: `translateY(${(1 - value2In) * 12}px) scale(${
                  0.86 + 0.14 * value2Pop
                }) scale(${1 + 0.03 * num2Pop})`,
                transformOrigin: 'right center',
                whiteSpace: 'nowrap',
              }}
            >
              − 1 second
            </div>
            <div
              style={{
                width: 230,
                marginTop: 8,
                opacity: frame >= cLose2 ? 1 : 0,
              }}
            >
              <MeterBar
                value={easeProgress(frame, cLose2, 14)}
                color={COLORS.error}
                track="#F7E4E4"
                height={10}
              />
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                color: COLORS.secondary,
                opacity: value2In,
              }}
            >
              up to one second
            </div>
          </div>
        </div>

        {/* ROW 3 — Redis docs: use both persistence methods */}
        <div
          style={{
            position: 'absolute',
            left: 24,
            top: 350,
            width: 778,
            height: 200,
            borderRadius: 24,
            backgroundColor: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.26)',
            boxSizing: 'border-box',
            padding: '16px 24px',
            ...riseStyle(docsIn, 20),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <Quotes size={32} weight="fill" color={COLORS.accent} />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 30,
                fontWeight: 700,
                color: COLORS.ink,
                lineHeight: 1.1,
              }}
            >
              “use both persistence methods”
            </span>
          </div>
          <div
            style={{
              marginTop: 4,
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 600,
              color: COLORS.secondary,
              ...riseStyle(sourceIn, 8),
            }}
          >
            redis.io/docs · persistence
          </div>

          <div
            style={{
              marginTop: 14,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            {frame >= cRun ? (
              <span
                style={{
                  ...accentChip,
                  opacity: Math.min(1, run1Pop * 2.4),
                  transform: `scale(${0.8 + 0.2 * run1Pop})`,
                }}
              >
                RDB
              </span>
            ) : null}
            {frame >= cRun ? (
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 30,
                  fontWeight: 700,
                  color: COLORS.secondary,
                  opacity: Math.min(1, run1Pop * 2.4),
                }}
              >
                +
              </span>
            ) : null}
            {frame >= cRun ? (
              <span
                style={{
                  ...accentChip,
                  opacity: Math.min(1, run2Pop * 2.4),
                  transform: `scale(${0.8 + 0.2 * run2Pop})`,
                }}
              >
                AOF
              </span>
            ) : null}
            {frame >= cRun ? (
              <ArrowRight
                size={28}
                weight="bold"
                color={COLORS.secondary}
                style={{opacity: Math.min(1, run2Pop * 2.4)}}
              />
            ) : null}
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '9px 18px',
                borderRadius: 999,
                backgroundColor: COLORS.passSoft,
                border: '2px solid rgba(24,180,107,0.34)',
                color: '#0E8A54',
                fontFamily: headingFontFamily,
                fontSize: 30,
                fontWeight: 700,
                lineHeight: 1,
                whiteSpace: 'nowrap',
                opacity: safetyIn,
                transform: `translateY(${(1 - safetyIn) * 10}px) scale(${
                  1 + 0.06 * (safetyPop - 1) * 2 + 0.03 * safetyGlow
                })`,
                boxShadow: `0 0 ${12 * safetyGlow}px rgba(24,180,107,${0.35 * safetyGlow})`,
              }}
            >
              <ShieldCheck size={30} weight="fill" color={COLORS.pass} />
              Postgres-level safety
            </span>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
