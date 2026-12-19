import type {FC} from 'react';
import {ArrowRight} from '@phosphor-icons/react';
import {interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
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
import {BodyguardGlyph, VaultGlyph} from '../illustrations';

/** One token dot that travels across a legend arrow on its narration cue. */
const ArrowRunner: FC<{at: number; color: string}> = ({at, color}) => {
  const frame = useCurrentFrame();
  const t = frame - at;
  if (t < 0 || t > 18) {
    return null;
  }
  const p = tween(frame, at, 14, 0, 1, EASE_IN_OUT);
  const opacity =
    Math.min(1, tween(frame, at, 3, 0, 1)) * (1 - tween(frame, at + 11, 5, 0, 1));
  return (
    <span
      style={{
        position: 'absolute',
        left: -2 + 22 * p,
        top: '50%',
        width: 10,
        height: 10,
        marginTop: -5,
        borderRadius: 5,
        backgroundColor: color,
        boxShadow: '0 0 0 2px rgba(255,255,255,0.9)',
        opacity,
        pointerEvents: 'none',
      }}
    />
  );
};

/** ANSWER — "Postgres is the vault. Redis is the bodyguard at the door, serving
 * hot reads from RAM in microseconds so Postgres only sees writes and misses.
 * Vault keeps the truth. Bodyguard brings the speed."
 * Reuses the exact Delay 1 VaultGlyph + BodyguardGlyph tiles, now named.
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cPostgres = cue('answer', 0);
  const cVault = cue('answer', 3);
  const cRedis = cue('answer', 4);
  const cBodyguard = cue('answer', 7);
  const cServing = cue('answer', 11);
  const cReads = cue('answer', 13);
  const cMicro = cue('answer', 17);
  const cWrites = cue('answer', 22);
  const cMisses = cue('answer', 24);
  const cVault2 = cue('answer', 25);
  const cTruth = cue('answer', 28);
  const cSpeed = cue('answer', 32);

  const shellIn = enterAt(frame, cPostgres, 14);

  const vaultIn = enterAt(frame, cPostgres, 14);
  const vaultLabelIn = enterAt(frame, cVault, 10);
  const vaultGlow =
    hit(frame, cWrites + 2, 7, 0.55) + hit(frame, cMisses + 2, 7, 0.55) * 0.8;

  const guardIn = enterAt(frame, cRedis, 14);
  const guardPop = springPop(frame, fps, cRedis, 12, 220, 0.6);
  const guardLabelIn = enterAt(frame, cBodyguard, 10);
  const guardGlow =
    hit(frame, cServing + 2, 7, 0.55) +
    hit(frame, cReads + 2, 7, 0.55) * 0.8 +
    hit(frame, cMicro + 2, 7, 0.55);

  const legend1Pop = springPop(frame, fps, cServing, 12, 230, 0.6);
  const legend2Pop = springPop(frame, fps, cWrites, 12, 230, 0.6);

  const formulaIn = enterAt(frame, cVault2, 12);
  const truthP = enterAt(frame, cTruth, 12);
  const truthPop = hit(frame, cTruth, 6, 0.55);
  const speedP = enterAt(frame, cSpeed, 12);
  const speedPop = hit(frame, cSpeed, 6, 0.55);

  const buddyHop =
    -4 * hit(frame, cTruth + 2, 8, 0.55) -
    6 * hit(frame, cSpeed + 2, 8, 0.55) -
    4 * hit(frame, cReads + 2, 8, 0.55);
  const buddyTilt =
    wiggle(frame, cBodyguard, 5, 8, 0.85) + wiggle(frame, cSpeed, 6, 8, 0.85);

  const pillBase: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '18px 26px',
    borderRadius: 18,
    border: '2px solid',
    fontFamily: headingFontFamily,
    fontSize: 31,
    fontWeight: 700,
    letterSpacing: '-0.01em',
    lineHeight: 1,
    whiteSpace: 'nowrap',
  };

  return (
    <Layout beatIndex={4}>
      <SceneCard
        title="the bodyguard model"
        reveal={[
          {at: cPostgres, bottom: 322},
          {at: cServing, bottom: 424},
          {at: cVault2, bottom: 570},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Tiles row — same glyphs as Delay 1, now named */}
        <div style={{position: 'absolute', left: 20, top: 20, width: 786, height: 300}}>
          {/* Postgres = the vault */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 384,
              height: 300,
              borderRadius: 26,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.24)',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              paddingTop: 10,
              ...riseStyle(vaultIn, 22),
              boxShadow: `0 0 0 ${3.5 * vaultGlow}px rgba(47,91,255,${0.16 * Math.min(1, vaultGlow)})`,
            }}
          >
            <VaultGlyph width={166} height={149} />
            <div
              style={{
                marginTop: 8,
                textAlign: 'center',
                ...riseStyle(vaultLabelIn, 10),
              }}
            >
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 34,
                  fontWeight: 700,
                  color: COLORS.ink,
                  lineHeight: 1.05,
                }}
              >
                Postgres{' '}
                <span style={{color: COLORS.accent, fontWeight: 600}}>· the vault</span>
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
                1 process per connection
              </div>
            </div>
          </div>

          {/* Redis = the bodyguard */}
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              width: 384,
              height: 300,
              borderRadius: 26,
              backgroundColor: '#F1FAF5',
              border: '2px solid rgba(24,180,107,0.28)',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              paddingTop: 6,
              opacity: guardIn,
              transform: `translateY(${(1 - guardIn) * 22}px) scale(${
                0.94 + 0.06 * guardPop
              })`,
              boxShadow: `0 0 0 ${3.5 * guardGlow}px rgba(24,180,107,${0.16 * Math.min(1, guardGlow)})`,
            }}
          >
            <BodyguardGlyph width={178} height={160} />
            <div
              style={{
                marginTop: 2,
                textAlign: 'center',
                opacity: guardLabelIn,
                transform: `translateY(${(1 - guardLabelIn) * 10}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 34,
                  fontWeight: 700,
                  color: COLORS.ink,
                  lineHeight: 1.05,
                }}
              >
                Redis{' '}
                <span style={{color: '#0E8A54', fontWeight: 600}}>· bodyguard</span>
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
                RAM · microseconds
              </div>
            </div>
          </div>
        </div>

        {/* Legend row */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 340,
            width: 786,
            height: 80,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
          }}
        >
          {/* hot reads -> bodyguard */}
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              height: 62,
              padding: '0 20px',
              borderRadius: 999,
              backgroundColor: COLORS.passSoft,
              border: '2px solid rgba(24,180,107,0.34)',
              color: '#0E8A54',
              fontFamily: headingFontFamily,
              fontSize: 28,
              fontWeight: 700,
              whiteSpace: 'nowrap',
              opacity: frame >= cServing ? Math.min(1, legend1Pop * 2.4) : 0,
              transform: `scale(${0.8 + 0.2 * legend1Pop})`,
            }}
          >
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: 6,
                backgroundColor: COLORS.pass,
              }}
            />
            hot reads
            <span
              style={{
                position: 'relative',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 24,
                height: 24,
              }}
            >
              <ArrowRight size={24} weight="bold" color="#0E8A54" />
              <ArrowRunner at={cReads} color={COLORS.pass} />
            </span>
            bodyguard
          </span>

          {/* writes + misses -> vault */}
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              height: 62,
              padding: '0 20px',
              borderRadius: 999,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.3)',
              color: COLORS.accent,
              fontFamily: headingFontFamily,
              fontSize: 28,
              fontWeight: 700,
              whiteSpace: 'nowrap',
              opacity: frame >= cWrites ? Math.min(1, legend2Pop * 2.4) : 0,
              transform: `scale(${0.8 + 0.2 * legend2Pop})`,
            }}
          >
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: 6,
                backgroundColor: COLORS.accent,
              }}
            />
            writes + misses
            <span
              style={{
                position: 'relative',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 24,
                height: 24,
              }}
            >
              <ArrowRight size={24} weight="bold" color={COLORS.accent} />
              <ArrowRunner at={cWrites} color={COLORS.accent} />
              <ArrowRunner at={cMisses} color={COLORS.accent} />
            </span>
            vault
          </span>
        </div>

        {/* Formula strip */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 446,
            width: 786,
            height: 120,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            ...riseStyle(formulaIn, 16),
          }}
        >
          <span
            style={{
              ...pillBase,
              backgroundColor: interpolateColors(truthP, [0, 1], ['#F4F2EC', COLORS.accentSoft]),
              borderColor: interpolateColors(truthP, [0, 1], ['rgba(13,15,20,0.12)', 'rgba(47,91,255,0.45)']),
              color: interpolateColors(truthP, [0, 1], [COLORS.secondary, COLORS.accent]),
              transform: `scale(${1 + 0.05 * truthPop})`,
            }}
          >
            VAULT = TRUTH
          </span>
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 44,
              fontWeight: 700,
              color: COLORS.secondary,
              opacity: 0.6,
            }}
          >
            ·
          </span>
          <span
            style={{
              ...pillBase,
              backgroundColor: interpolateColors(speedP, [0, 1], ['#F4F2EC', COLORS.passSoft]),
              borderColor: interpolateColors(speedP, [0, 1], ['rgba(13,15,20,0.12)', 'rgba(24,180,107,0.45)']),
              color: interpolateColors(speedP, [0, 1], [COLORS.secondary, '#0E8A54']),
              transform: `scale(${1 + 0.05 * speedPop})`,
            }}
          >
            BODYGUARD = SPEED
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
