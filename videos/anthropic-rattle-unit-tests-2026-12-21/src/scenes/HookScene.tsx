import type {FC} from 'react';
import {CheckCircle, ListChecks, ShieldCheck} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  enterAt,
  hit,
  riseStyle,
  springPop,
  tween,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * HOOK — "Anthropic just built a language to kill unit tests." (Hook verbatim.)
 * A neutral unit_tests card (3 blue sample cases, not green/red) enters on
 * "built"; a requires/ensures contract card enters on "language"; on "kill"
 * the test card dims; on "tests" a green "for all inputs" proof seal lands.
 */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const c0 = cue('hook', 0); // "Anthropic"
  const cBuilt = cue('hook', 2); // "built"
  const cLang = cue('hook', 4); // "language"
  const cKill = cue('hook', 6); // "kill"
  const cTests = cue('hook', 8); // "tests"

  const shellIn = enterAt(frame, c0, 14);
  const unitIn = enterAt(frame, cBuilt, 12);
  const contractIn = enterAt(frame, cLang, 12);
  const dimP = tween(frame, cKill, 10, 0, 1);
  const sealPop = springPop(frame, fps, cTests, 11, 240, 0.65);

  const buddyHop = -6 * hit(frame, cTests + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cTests, 6, 8, 0.85);

  const cases = ['case 1', 'case 2', 'case 3'];

  return (
    <Layout beatIndex={0}>
      <SceneCard
        title="kill unit tests"
        reveal={[
          {at: cBuilt, bottom: 174},
          {at: cLang, bottom: 372},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Neutral unit_tests card — sample cases in blue/ink, never green */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 22,
            width: 782,
            height: 152,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '16px 22px',
            opacity: unitIn * (1 - 0.55 * dimP),
            transform: `translateY(${(1 - unitIn) * 18}px) scale(${
              1 - 0.03 * dimP
            })`,
            transformOrigin: 'left center',
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <IconBadge icon={ListChecks} tone="softAccent" size={50} />
            <div>
              <div
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 32,
                  fontWeight: 700,
                  lineHeight: 1,
                  color: COLORS.ink,
                }}
              >
                unit_tests
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 600,
                  lineHeight: 1,
                  color: COLORS.secondary,
                }}
              >
                3 sample cases
              </div>
            </div>
            <span
              style={{
                marginLeft: 'auto',
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 600,
                letterSpacing: 1.2,
                color: COLORS.secondary,
              }}
            >
              spot checks
            </span>
          </div>
          <div style={{display: 'flex', gap: 12, marginTop: 14}}>
            {cases.map((label) => (
              <div
                key={label}
                style={{
                  flex: 1,
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: COLORS.accentSoft,
                  border: '1.5px solid rgba(47,91,255,0.24)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  fontFamily: monoFontFamily,
                  fontSize: 25,
                  fontWeight: 700,
                  color: COLORS.ink,
                }}
              >
                {label}
                <CheckCircle size={25} weight="fill" color={COLORS.accent} />
              </div>
            ))}
          </div>
        </div>

        {/* Contract card — requires / ensures, with proof seal landing on "tests" */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 188,
            width: 782,
            height: 184,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.28)',
            padding: '14px 20px',
            ...riseStyle(contractIn, 20),
          }}
        >
          <div style={{display: 'flex', height: '100%'}}>
            <div style={{width: 500, paddingLeft: 2}}>
              <div
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 23,
                  fontWeight: 700,
                  letterSpacing: 1.6,
                  color: COLORS.accent,
                  lineHeight: 1,
                  textTransform: 'uppercase',
                }}
              >
                contract
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: monoFontFamily,
                  fontSize: 28,
                  fontWeight: 600,
                  lineHeight: 1.25,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                <span style={{color: COLORS.accent, fontWeight: 700}}>
                  requires
                </span>{' '}
                index &lt; length
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: monoFontFamily,
                  fontSize: 28,
                  fontWeight: 600,
                  lineHeight: 1.25,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                <span style={{color: COLORS.accent, fontWeight: 700}}>
                  ensures
                </span>
                {'  '}result is in bounds
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: monoFontFamily,
                  fontSize: 23,
                  fontWeight: 600,
                  color: COLORS.secondary,
                  lineHeight: 1,
                }}
              >
                written in AnTT
              </div>
            </div>

            {/* proof tile → green "for all inputs" seal on "tests" */}
            <div
              style={{
                position: 'relative',
                marginLeft: 'auto',
                width: 230,
                height: 148,
                borderRadius: 20,
                border: `2px dashed rgba(47,91,255,0.34)`,
                backgroundColor: 'rgba(255,255,255,0.55)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <ShieldCheck
                size={42}
                weight="duotone"
                color={COLORS.accent}
              />
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  color: COLORS.accent,
                  lineHeight: 1,
                }}
              >
                proof
              </span>
              {frame >= cTests ? (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 20,
                    backgroundColor: COLORS.passSoft,
                    border: `3px solid ${COLORS.pass}`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 4,
                    opacity: Math.min(1, sealPop * 2.4),
                    transform: `scale(${0.84 + 0.16 * sealPop})`,
                    boxShadow: '0 10px 24px rgba(24,180,107,0.18)',
                  }}
                >
                  <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                    <CheckCircle
                      size={34}
                      weight="fill"
                      color={COLORS.pass}
                    />
                    <span
                      style={{
                        fontFamily: headingFontFamily,
                        fontSize: 29,
                        fontWeight: 700,
                        letterSpacing: '-0.01em',
                        color: '#0E8A54',
                        lineHeight: 1,
                      }}
                    >
                      for all inputs
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: monoFontFamily,
                      fontSize: 23,
                      fontWeight: 700,
                      letterSpacing: 1.2,
                      color: COLORS.pass,
                      lineHeight: 1,
                    }}
                  >
                    PROVED
                  </span>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
