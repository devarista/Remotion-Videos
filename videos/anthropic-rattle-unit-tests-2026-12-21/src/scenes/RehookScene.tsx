import type {FC} from 'react';
import {Bug, CheckCircle} from '@phosphor-icons/react';
import {interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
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

const PARSER_ROWS = ['expected a pattern', "expected '{'", 'expected a token'];
const GRAMMAR_ROWS = ['match-arm rule', 'trait-bound rule', 'type-target rule'];

/**
 * REHOOK — "The next day, a researcher reported three bugs in Rattle's
 * verified parser."
 * Blue `parser` ↔ `grammar` panels enter with a green MATCH check; three red
 * bug pins land on the parser output rows and the grammar rules turn red,
 * while the parser's green proof check stays green; the `proof still passes`
 * tag pops on "verified". Red = bugs/wrong rules; green = proof intact.
 */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cThe = cue('rehook', 0); // "The"
  const cDay = cue('rehook', 2); // "day"
  const cResearcher = cue('rehook', 4); // "researcher"
  const cReported = cue('rehook', 5); // "reported"
  const cThree = cue('rehook', 6); // "three"
  const cBugs = cue('rehook', 7); // "bugs"
  const cRattles = cue('rehook', 9); // "Rattle's"
  const cVerified = cue('rehook', 10); // "verified"
  const cParser = cue('rehook', 11); // "parser"

  const shellIn = enterAt(frame, cThe, 14);
  const kickerIn = enterAt(frame, cDay, 10);
  const panelsIn = enterAt(frame, cResearcher, 14);
  const matchPop = springPop(frame, fps, cReported, 11, 240, 0.65);
  const redP = tween(frame, cBugs, 10, 0, 1);
  const tagIn = enterAt(frame, cVerified, 10);
  const proofPulse = hit(frame, cParser, 8, 0.6);
  const badgePulse = hit(frame, cRattles, 8, 0.55);

  const pinAt = [cThree, cThree + 6, cThree + 12];

  const buddyHop = -5 * hit(frame, cThree + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cThree, 6, 8, 0.85);

  return (
    <Layout beatIndex={3}>
      <SceneCard
        title="verified parser"
        reveal={[
          {at: cDay, bottom: 64},
          {at: cResearcher, bottom: 320},
          {at: cVerified, bottom: 386},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* date + issue kicker */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 20,
            width: 782,
            height: 44,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            ...riseStyle(kickerIn, 10),
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              height: 40,
              padding: '0 15px',
              borderRadius: 10,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.28)',
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 0.6,
              color: COLORS.accent,
              whiteSpace: 'nowrap',
            }}
          >
            DEC 18, 2026
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              height: 40,
              padding: '0 14px',
              borderRadius: 10,
              backgroundColor: '#FFFFFF',
              border: `2px solid ${COLORS.cardBorder}`,
              fontFamily: monoFontFamily,
              fontSize: 23,
              fontWeight: 700,
              color: COLORS.secondary,
              whiteSpace: 'nowrap',
            }}
          >
            issue #53 · reported
          </span>
        </div>

        {/* pair block */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 82,
            width: 826,
            height: 238,
            ...riseStyle(panelsIn, 18),
          }}
        >
          {/* parser panel */}
          <div
            style={{
              position: 'absolute',
              left: 22,
              top: 0,
              width: 334,
              height: 238,
              boxSizing: 'border-box',
              borderRadius: 22,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.28)',
              padding: '14px 14px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                height: 36,
              }}
            >
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 34,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: COLORS.ink,
                  lineHeight: 1,
                }}
              >
                parser
              </span>
              <span
                style={{
                  marginLeft: 'auto',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  height: 32,
                  padding: '0 9px',
                  borderRadius: 9,
                  backgroundColor: COLORS.passSoft,
                  border: '1.5px solid rgba(24,180,107,0.34)',
                  fontFamily: monoFontFamily,
                  fontSize: 21,
                  fontWeight: 700,
                  color: '#0E8A54',
                  whiteSpace: 'nowrap',
                  transform: `scale(${1 + 0.05 * badgePulse})`,
                }}
              >
                <CheckCircle size={20} weight="fill" color={COLORS.pass} />
                proof
              </span>
            </div>
            <div style={{marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8}}>
              {PARSER_ROWS.map((row, i) => {
                const at = pinAt[i];
                const shown = frame >= at;
                const pop = springPop(frame, fps, at, 11, 235, 0.6);
                return (
                  <div
                    key={row}
                    style={{
                      position: 'relative',
                      height: 48,
                      boxSizing: 'border-box',
                      borderRadius: 12,
                      backgroundColor: shown ? COLORS.errorSoft : '#FFFFFF',
                      border: shown
                        ? '1.5px solid rgba(239,68,68,0.34)'
                        : `1.5px solid ${COLORS.cardBorder}`,
                      display: 'flex',
                      alignItems: 'center',
                      padding: '0 10px',
                      fontFamily: monoFontFamily,
                      fontSize: 23,
                      fontWeight: 600,
                      color: shown ? '#D92D2D' : COLORS.ink,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {row}
                    {shown ? (
                      <span
                        style={{
                          position: 'absolute',
                          right: -10,
                          top: -10,
                          width: 34,
                          height: 34,
                          borderRadius: 17,
                          backgroundColor: COLORS.error,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          opacity: Math.min(1, pop * 2.4),
                          transform: `scale(${0.6 + 0.4 * pop})`,
                          boxShadow: '0 6px 12px rgba(239,68,68,0.25)',
                        }}
                      >
                        <Bug size={21} weight="fill" color="#FFFFFF" />
                      </span>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>

          {/* center MATCH link */}
          <div
            style={{
              position: 'absolute',
              left: 356,
              top: 76,
              width: 114,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 3,
              opacity: frame >= cReported ? Math.min(1, matchPop * 2.4) : 0,
              transform: `scale(${0.78 + 0.22 * matchPop})`,
            }}
          >
            <CheckCircle size={40} weight="fill" color={COLORS.pass} />
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: 0.4,
                color: '#0E8A54',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              MATCH ✓
            </span>
          </div>

          {/* grammar panel */}
          <div
            style={{
              position: 'absolute',
              left: 470,
              top: 0,
              width: 334,
              height: 238,
              boxSizing: 'border-box',
              borderRadius: 22,
              backgroundColor: interpolateColors(redP, [0, 1], [
                COLORS.accentSoft,
                COLORS.errorSoft,
              ]),
              border: `2px solid ${interpolateColors(redP, [0, 1], [
                'rgba(47,91,255,0.28)',
                'rgba(239,68,68,0.48)',
              ])}`,
              padding: '14px 14px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                height: 36,
              }}
            >
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 34,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: COLORS.ink,
                  lineHeight: 1,
                }}
              >
                grammar
              </span>
              <span
                style={{
                  marginLeft: 'auto',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  height: 32,
                  padding: '0 10px',
                  borderRadius: 9,
                  backgroundColor: frame >= cBugs ? COLORS.error : '#FFFFFF',
                  border: `1.5px solid ${
                    frame >= cBugs
                      ? COLORS.error
                      : 'rgba(47,91,255,0.28)'
                  }`,
                  fontFamily: monoFontFamily,
                  fontSize: 21,
                  fontWeight: 700,
                  color: frame >= cBugs ? '#FFFFFF' : COLORS.accent,
                  whiteSpace: 'nowrap',
                }}
              >
                {frame >= cBugs ? 'wrong rules' : 'spec'}
              </span>
            </div>
            <div style={{marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8}}>
              {GRAMMAR_ROWS.map((row) => (
                <div
                  key={row}
                  style={{
                    height: 48,
                    boxSizing: 'border-box',
                    borderRadius: 12,
                    backgroundColor: interpolateColors(redP, [0, 1], [
                      '#FFFFFF',
                      COLORS.errorSoft,
                    ]),
                    border: `1.5px solid ${interpolateColors(redP, [0, 1], [
                      COLORS.cardBorder,
                      'rgba(239,68,68,0.45)',
                    ])}`,
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 12px',
                    fontFamily: monoFontFamily,
                    fontSize: 24,
                    fontWeight: 600,
                    color: interpolateColors(redP, [0, 1], [
                      COLORS.ink,
                      '#D92D2D',
                    ]),
                    whiteSpace: 'nowrap',
                  }}
                >
                  {row}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* green proof-still-passes tag */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 338,
            width: 826,
            height: 46,
            display: 'flex',
            justifyContent: 'center',
            ...riseStyle(tagIn, 10),
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 9,
              height: 46,
              padding: '0 18px',
              borderRadius: 14,
              backgroundColor: COLORS.passSoft,
              border: '2px solid rgba(24,180,107,0.36)',
              transform: `scale(${1 + 0.04 * proofPulse})`,
            }}
          >
            <CheckCircle size={26} weight="fill" color={COLORS.pass} />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: '-0.01em',
                color: '#0E8A54',
                whiteSpace: 'nowrap',
              }}
            >
              proof still passes
            </span>
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 22,
                fontWeight: 600,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              (parser vs grammar)
            </span>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
