import type {FC} from 'react';
import {interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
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
import {BodyguardGlyph, VaultGlyph} from '../illustrations';

/** CLOSING — "What do you think? Is Redis a bodyguard, or a real database?" */
export const ClosingScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cWhat = cue('closing', 0);
  const cIs = cue('closing', 4);
  const cRedis = cue('closing', 5);
  const cBodyguard = cue('closing', 7);
  const cOr = cue('closing', 8);
  const cReal = cue('closing', 10);
  const cDatabase = cue('closing', 11);

  const shellIn = enterAt(frame, cWhat, 14);

  const titleIn = enterAt(frame, cWhat, 12);
  const titlePop = springPop(frame, fps, cWhat, 12, 220, 0.6);
  const questionIn = enterAt(frame, cIs, 12);

  const tableauVaultIn = enterAt(frame, cRedis + 2, 12);
  const tableauGuardIn = enterAt(frame, cBodyguard, 12);
  const tableauGuardPop = springPop(frame, fps, cBodyguard, 12, 220, 0.6);

  const formulaIn = enterAt(frame, cOr, 12);

  const bodyguardP = easeProgress(frame, cBodyguard, 12);
  const bodyguardPop = hit(frame, cBodyguard, 6, 0.55);
  const realP = easeProgress(frame, cReal, 12);
  const databasePop = hit(frame, cDatabase, 6, 0.55);

  const buddyHop =
    -5 * hit(frame, cBodyguard + 2, 8, 0.55) -
    4 * hit(frame, cDatabase + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cBodyguard, 6, 8, 0.85);

  const highlight = (
    p: number,
    soft: string,
    fg: string,
    pop: number,
  ): React.CSSProperties => ({
    position: 'relative',
    display: 'inline-block',
    padding: '0 12px',
    margin: '0 -2px',
    borderRadius: 14,
    backgroundColor: interpolateColors(p, [0, 1], ['rgba(255,255,255,0)', soft]),
    color: interpolateColors(p, [0, 1], [COLORS.ink, fg]),
    transform: `scale(${1 + 0.05 * pop})`,
    transformOrigin: 'center center',
    whiteSpace: 'nowrap',
  });

  return (
    <Layout beatIndex={6}>
      <SceneCard
        title="what do you think?"
        reveal={[
          {at: cWhat, bottom: 100},
          {at: cIs, bottom: 280},
          {at: cRedis + 2, bottom: 482},
          {at: cOr, bottom: 580},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Title line */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 28,
            width: 826,
            height: 72,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: headingFontFamily,
            fontSize: 62,
            fontWeight: 700,
            letterSpacing: '-0.025em',
            lineHeight: 1,
            color: COLORS.ink,
            opacity: titleIn,
            transform: `translateY(${(1 - titleIn) * 16}px) scale(${
              0.94 + 0.06 * titlePop
            })`,
          }}
        >
          What do you think?
        </div>

        {/* Question line */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 126,
            width: 826,
            height: 150,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: headingFontFamily,
            fontSize: 58,
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1.18,
            color: COLORS.ink,
            ...riseStyle(questionIn, 16),
          }}
        >
          <div>
            Is Redis a{' '}
            <span style={highlight(bodyguardP, COLORS.passSoft, '#0E8A54', bodyguardPop)}>
              bodyguard,
            </span>
          </div>
          <div>
            or a{' '}
            <span style={highlight(realP, COLORS.accentSoft, COLORS.accent, databasePop)}>
              real database?
            </span>
          </div>
        </div>

        {/* Tableau — vault + bodyguard */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 300,
            width: 826,
            height: 178,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 26,
          }}
        >
          <div
            style={{
              width: 210,
              height: 174,
              borderRadius: 24,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.24)',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              paddingTop: 6,
              ...riseStyle(tableauVaultIn, 18),
            }}
          >
            <VaultGlyph width={112} height={101} />
            <div
              style={{
                marginTop: 4,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 2,
                color: COLORS.accent,
              }}
            >
              VAULT
            </div>
          </div>

          <div
            style={{
              width: 210,
              height: 174,
              borderRadius: 24,
              backgroundColor: '#F1FAF5',
              border: '2px solid rgba(24,180,107,0.3)',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              paddingTop: 4,
              opacity: tableauGuardIn,
              transform: `translateY(${(1 - tableauGuardIn) * 18}px) scale(${
                0.94 + 0.06 * tableauGuardPop
              })`,
            }}
          >
            <BodyguardGlyph width={122} height={110} />
            <div
              style={{
                marginTop: 2,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 2,
                color: '#0E8A54',
              }}
            >
              BODYGUARD
            </div>
          </div>
        </div>

        {/* Formula strip */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 498,
            width: 826,
            height: 78,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            fontFamily: headingFontFamily,
            fontSize: 32,
            fontWeight: 700,
            letterSpacing: '-0.01em',
            whiteSpace: 'nowrap',
            ...riseStyle(formulaIn, 12),
          }}
        >
          <span style={{color: COLORS.accent}}>VAULT = TRUTH</span>
          <span style={{color: COLORS.secondary, opacity: 0.6}}>·</span>
          <span
            style={{
              color: '#0E8A54',
              display: 'inline-block',
              transform: `scale(${1 + 0.05 * databasePop})`,
            }}
          >
            BODYGUARD = SPEED
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
