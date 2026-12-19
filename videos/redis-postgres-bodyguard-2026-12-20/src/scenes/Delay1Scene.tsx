import type {FC} from 'react';
import {LockKey, UsersThree} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {easeProgress, enterAt, hit, riseStyle, springPop, wiggle} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {BodyguardGlyph, VaultGlyph} from '../illustrations';

/**
 * DELAY 1 — archetype: metaphor-seed (House Style v3.8, roll 8/11).
 * "Every vault needs a bodyguard at the door. The vault remembers. The
 * bodyguard handles the crowd." Two-role analogy seed; the Answer beat names
 * the roles (Postgres = vault, Redis = bodyguard).
 */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cEvery = cue('delay1', 0);
  const cBodyguard = cue('delay1', 4);
  const cRemembers = cue('delay1', 10);
  const cHandles = cue('delay1', 13);
  const cCrowd = cue('delay1', 15);

  const shellIn = enterAt(frame, cEvery, 14);
  const vaultIn = enterAt(frame, cEvery, 14);
  const bodyguardIn = enterAt(frame, cBodyguard, 14);
  const bodyguardPop = springPop(frame, fps, cBodyguard, 12, 220, 0.6);

  const chip1Pop = springPop(frame, fps, cRemembers, 12, 230, 0.6);
  const chip2Pop = springPop(frame, fps, cHandles, 12, 230, 0.6);
  const crowdGlow = enterAt(frame, cCrowd, 12);
  const dialTurn = -75 * (1 - easeProgress(frame, cRemembers, 16));

  const buddyHop =
    -4 * hit(frame, cRemembers + 2, 8, 0.55) -
    6 * hit(frame, cHandles + 2, 8, 0.55) -
    4 * hit(frame, cCrowd + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cHandles, 6, 8, 0.85);

  return (
    <Layout beatIndex={1}>
      <SceneCard
        title="vault + bodyguard"
        reveal={[
          {at: cEvery, bottom: 320},
          {at: cRemembers, bottom: 408},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Two-role analogy tiles */}
        <div style={{position: 'absolute', left: 20, top: 20, width: 786, height: 298}}>
          {/* vault tile */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 384,
              height: 298,
              borderRadius: 26,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.22)',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              paddingTop: 24,
              ...riseStyle(vaultIn, 22),
            }}
          >
            <VaultGlyph width={206} height={185} dialTurn={dialTurn} />
            <div
              style={{
                marginTop: 14,
                fontFamily: monoFontFamily,
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: 2.4,
                color: COLORS.accent,
              }}
            >
              THE VAULT
            </div>
          </div>

          {/* bodyguard tile */}
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              width: 384,
              height: 298,
              borderRadius: 26,
              backgroundColor: '#F1FAF5',
              border: '2px solid rgba(24,180,107,0.28)',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              paddingTop: 24,
              opacity: bodyguardIn,
              transform: `translateY(${(1 - bodyguardIn) * 22}px) scale(${
                0.94 + 0.06 * bodyguardPop
              })`,
              boxShadow: `0 0 0 ${3 * crowdGlow}px rgba(24,180,107,${0.16 * crowdGlow})`,
            }}
          >
            <BodyguardGlyph width={214} height={192} />
            <div
              style={{
                marginTop: 8,
                fontFamily: monoFontFamily,
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: 2.4,
                color: '#0E8A54',
              }}
            >
              THE BODYGUARD
            </div>
          </div>
        </div>

        {/* Role chips row */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 338,
            width: 786,
            height: 68,
            display: 'flex',
            gap: 18,
          }}
        >
          {/* vault role chip */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: frame >= cRemembers ? Math.min(1, chip1Pop * 2.4) : 0,
              transform: `scale(${0.78 + 0.22 * chip1Pop})`,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                height: 64,
                padding: '0 24px',
                borderRadius: 999,
                backgroundColor: COLORS.accentSoft,
                border: '2px solid rgba(47,91,255,0.3)',
                boxSizing: 'border-box',
                fontFamily: headingFontFamily,
                fontSize: 30,
                fontWeight: 700,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              <LockKey size={30} weight="bold" color={COLORS.accent} />
              remembers
            </div>
          </div>

          {/* bodyguard role chip */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: frame >= cHandles ? Math.min(1, chip2Pop * 2.4) : 0,
              transform: `scale(${0.78 + 0.22 * chip2Pop})`,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                height: 64,
                padding: '0 18px',
                borderRadius: 999,
                backgroundColor: COLORS.accentSoft,
                border: '2px solid rgba(47,91,255,0.3)',
                boxSizing: 'border-box',
                fontFamily: headingFontFamily,
                fontSize: 28,
                fontWeight: 700,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              <UsersThree size={28} weight="bold" color={COLORS.accent} />
              handles the crowd
              <span style={{display: 'inline-flex', gap: 4, marginLeft: 2}}>
                {[0, 1, 2].map((i) => {
                  const p = springPop(frame, fps, cCrowd + i * 2, 12, 260, 0.5);
                  return (
                    <span
                      key={i}
                      style={{
                        width: 9,
                        height: 9,
                        borderRadius: 5,
                        backgroundColor: COLORS.accent,
                        opacity: frame >= cCrowd + i * 2 ? Math.min(1, p * 2) : 0,
                        transform: `scale(${p})`,
                      }}
                    />
                  );
                })}
              </span>
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
