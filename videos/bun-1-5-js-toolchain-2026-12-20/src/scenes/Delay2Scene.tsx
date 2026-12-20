import type {FC} from 'react';
import {Flask, Lightning, Terminal} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  countUp,
  enterAt,
  hit,
  riseStyle,
  springPop,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

interface BenchRow {
  enterWord: number;
  chipWord: number;
  cmd: string;
  scope: string;
  baseline: string;
  heroTarget: number;
  heroDecimals: number;
  heroUnit: string;
  mult: string;
}

/** Verified Bun 1.5 benchmarks: hub numbers from the official release post. */
const ROWS: BenchRow[] = [
  {
    enterWord: 0,
    chipWord: 7,
    cmd: 'bun check',
    scope: 'Effect · 905 files',
    baseline: 'vs tsc 7.1 · 3.22 s',
    heroTarget: 0.86,
    heroDecimals: 2,
    heroUnit: ' s',
    mult: '3.7x faster',
  },
  {
    enterWord: 9,
    chipWord: 15,
    cmd: 'bun lint',
    scope: 'Effect · 370,839 lines',
    baseline: 'vs ESLint · 36.9 s',
    heroTarget: 0.64,
    heroDecimals: 2,
    heroUnit: ' s',
    mult: '30x+ faster',
  },
  {
    enterWord: 18,
    chipWord: 24,
    cmd: 'bun fmt',
    scope: "Prettier's repo · 2,615 files",
    baseline: 'vs Prettier 3.10.2 · 9.8 s',
    heroTarget: 50,
    heroDecimals: 0,
    heroUnit: ' ms',
    mult: '196x faster',
  },
];

/**
 * DELAY 2 — "bun check beats tsc by up to 3.7 times. bun lint beats ESLint by
 * over 30 times, and bun fmt checks Prettier's repo in 50 milliseconds."
 * Three benchmark rows grow in one by one with their orange multiplier chips;
 * a blue Vitest footer pill lands last. Blue = neutral labels, orange = hero
 * times/multipliers; no red/green.
 */
export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const c0 = cue('delay2', 0); // "bun"
  const cRow2 = cue('delay2', 9); // "bun"
  const cRow3 = cue('delay2', 18); // "bun"
  const cFoot = cue('delay2', 25); // "milliseconds"
  const cChip1 = cue('delay2', 7); // "3.7"
  const cChip2 = cue('delay2', 15); // "30"
  const cChip3 = cue('delay2', 24); // "50"

  const shellIn = enterAt(frame, c0, 14);
  const footIn = enterAt(frame, cFoot, 10);

  const buddyHop =
    -4 * hit(frame, cChip1 + 2, 8, 0.55) -
    4 * hit(frame, cChip2 + 2, 8, 0.55) -
    4 * hit(frame, cChip3 + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cChip1, 5, 8, 0.85);

  return (
    <Layout beatIndex={2}>
      <SceneCard
        title="the benchmarks"
        reveal={[
          {at: c0, bottom: 196},
          {at: cRow2, bottom: 372},
          {at: cRow3, bottom: 548},
          {at: cFoot, bottom: 624},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {ROWS.map((row, i) => {
          const cEnter = cue('delay2', row.enterWord);
          const cChip = cue('delay2', row.chipWord);
          const enterP = enterAt(frame, cEnter, 12);
          const chipPop = springPop(frame, fps, cChip, 11, 240, 0.65);
          return (
            <div
              key={row.cmd}
              style={{
                position: 'absolute',
                left: 22,
                top: 22 + i * 176,
                width: 782,
                height: 164,
                boxSizing: 'border-box',
                borderRadius: 20,
                backgroundColor: '#FAF9F5',
                border: `2px solid ${COLORS.cardBorder}`,
                padding: '16px 22px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                opacity: enterP,
                transform: `translateY(${(1 - enterP) * 20}px)`,
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                <IconBadge icon={Terminal} tone="softAccent" size={42} radius={12} />
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 30,
                    fontWeight: 700,
                    lineHeight: 1,
                    color: COLORS.ink,
                  }}
                >
                  {row.cmd}
                </span>
                <span
                  style={{
                    marginLeft: 'auto',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    height: 46,
                    padding: '0 16px',
                    borderRadius: 999,
                    backgroundColor: '#FFF1EB',
                    border: '2px solid rgba(232,69,28,0.30)',
                    color: COLORS.rust,
                    fontFamily: monoFontFamily,
                    fontSize: 26,
                    fontWeight: 700,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                    opacity: frame >= cChip ? Math.min(1, chipPop * 2.4) : 0,
                    transform: `scale(${0.7 + 0.3 * chipPop})`,
                    transformOrigin: 'right center',
                  }}
                >
                  <Lightning size={22} weight="fill" color={COLORS.rust} />
                  {row.mult}
                </span>
              </div>
              <div style={{display: 'flex', alignItems: 'flex-end'}}>
                <div>
                  <div
                    style={{
                      fontFamily: monoFontFamily,
                      fontSize: 26,
                      fontWeight: 600,
                      lineHeight: 1.15,
                      color: COLORS.secondary,
                    }}
                  >
                    {row.scope}
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      fontFamily: monoFontFamily,
                      fontSize: 24,
                      fontWeight: 600,
                      lineHeight: 1.15,
                      color: COLORS.secondary,
                    }}
                  >
                    {row.baseline}
                  </div>
                </div>
                <span
                  style={{
                    marginLeft: 'auto',
                    fontFamily: headingFontFamily,
                    fontSize: 46,
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    lineHeight: 1,
                    color: COLORS.rust,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {row.heroDecimals > 0
                    ? `${countUp(frame, cEnter, 16, row.heroTarget).toFixed(
                        row.heroDecimals,
                      )}${row.heroUnit}`
                    : `${Math.round(
                        countUp(frame, cEnter, 16, row.heroTarget),
                      )}${row.heroUnit}`}
                </span>
              </div>
            </div>
          );
        })}

        {/* Vitest compatibility footer pill */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 552,
            width: 782,
            height: 62,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            ...riseStyle(footIn, 14),
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              height: 56,
              padding: '0 22px',
              borderRadius: 999,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.30)',
              color: COLORS.accent,
              fontFamily: headingFontFamily,
              fontSize: 26,
              fontWeight: 600,
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            <Flask size={26} weight="fill" color={COLORS.accent} />
            bun test runs Vitest files · 512/514 snapshot tests pass
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
