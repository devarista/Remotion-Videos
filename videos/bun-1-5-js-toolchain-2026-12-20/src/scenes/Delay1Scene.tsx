import type {FC} from 'react';
import {MagnifyingGlass, Terminal} from '@phosphor-icons/react';
import {
  interpolateColors,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  EASE_OUT,
  enterAt,
  hit,
  riseStyle,
  springPop,
  tween,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

interface Metric {
  label: string;
  value: string;
}

/** The three non-spotlit rows of the Claude Code cameo table. */
const TAIL_ROWS: Metric[] = [
  {label: 'cpu', value: '−40%'},
  {label: 'startup', value: '20% faster'},
  {label: 'binary', value: '22% smaller'},
];

/**
 * DELAY 1 — archetype: concrete-cameo (House Style v3.8, roll 9/11).
 * "One real app: Claude Code's compiled build uses 40% less memory and CPU."
 * Window `one real case` opens a 4-row mono metric table (Claude Code
 * v2.1.339). On "40%" a blue spotlight + magnifier lens locks onto the memory
 * row, its −40% value pops orange, and the other rows dim. No red/green.
 */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const c0 = cue('delay1', 0); // "One"
  const cClaude = cue('delay1', 3); // "Claude"
  const cCompiled = cue('delay1', 5); // "compiled"
  const c40 = cue('delay1', 8); // "40%"

  const shellIn = enterAt(frame, c0, 14);
  const headIn = enterAt(frame, c0, 12);
  const subIn = enterAt(frame, cCompiled, 10);
  const spotP = tween(frame, c40, 12, 0, 1, EASE_OUT);
  const lensPop = springPop(frame, fps, c40 + 2, 11, 240, 0.65);
  const valueScale = 1 + 0.12 * hit(frame, c40, 7, 0.6);

  const buddyHop = -5 * hit(frame, c40 + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, c40, 6, 8, 0.85);

  const rowIn = enterAt(frame, cClaude, 10);

  return (
    <Layout beatIndex={1}>
      <SceneCard
        title="one real case"
        reveal={[
          {at: c0, bottom: 136},
          {at: cClaude, bottom: 492},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Cameo header */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 22,
            width: 782,
            height: 104,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            ...riseStyle(headIn, 18),
          }}
        >
          <IconBadge icon={Terminal} tone="accent" size={60} />
          <div>
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 40,
                  fontWeight: 700,
                  letterSpacing: '-0.015em',
                  lineHeight: 1.05,
                  color: COLORS.ink,
                }}
              >
                Claude Code
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  height: 36,
                  padding: '0 12px',
                  borderRadius: 9,
                  backgroundColor: COLORS.accentSoft,
                  border: '2px solid rgba(47,91,255,0.26)',
                  color: COLORS.accent,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                v2.1.339
              </span>
            </div>
            <div
              style={{
                marginTop: 4,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                lineHeight: 1.1,
                color: COLORS.accent,
                ...riseStyle(subIn, 8),
              }}
            >
              compiled with bun compile
            </div>
          </div>
        </div>

        {/* Metric table */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 138,
            width: 782,
            height: 342,
          }}
        >
          {/* Hero row: memory −40% (spotlit + lens callout) */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 782,
              height: 78,
              boxSizing: 'border-box',
              borderRadius: 18,
              backgroundColor: interpolateColors(spotP, [0, 1], [
                '#FAF9F5',
                COLORS.accentSoft,
              ]),
              border: `2px solid ${interpolateColors(spotP, [0, 1], [
                COLORS.cardBorder,
                'rgba(47,91,255,0.42)',
              ])}`,
              overflow: 'visible',
              opacity: rowIn,
              transform: `translateY(${(1 - rowIn) * 14}px)`,
            }}
          >
            {/* soft blue spotlight wash on the right side */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: 16,
                background:
                  'radial-gradient(230px 120px at 82% 50%, rgba(47,91,255,0.18), rgba(47,91,255,0) 70%)',
                opacity: spotP,
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                padding: '0 22px 0 24px',
                boxSizing: 'border-box',
              }}
            >
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 28,
                  fontWeight: 700,
                  color: COLORS.ink,
                  lineHeight: 1,
                }}
              >
                memory
              </span>
              <span
                style={{
                  marginLeft: 'auto',
                  fontFamily: headingFontFamily,
                  fontSize: 46,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  color: interpolateColors(spotP, [0, 1], [
                    COLORS.ink,
                    COLORS.rust,
                  ]),
                  transform: `scale(${valueScale})`,
                  transformOrigin: 'right center',
                }}
              >
                −40%
              </span>
              <span
                style={{
                  marginLeft: 16,
                  width: 52,
                  height: 52,
                  flex: '0 0 auto',
                  borderRadius: 26,
                  backgroundColor: '#FFFFFF',
                  border: `2.5px solid ${COLORS.accent}`,
                  boxSizing: 'border-box',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 8px 18px rgba(47,91,255,0.16)',
                  opacity:
                    frame >= c40 + 2 ? Math.min(1, lensPop * 2.4) : 0,
                  transform: `scale(${0.6 + 0.4 * lensPop})`,
                }}
              >
                <MagnifyingGlass
                  size={28}
                  weight="bold"
                  color={COLORS.accent}
                />
              </span>
            </div>
          </div>

          {/* Remaining rows: dim once the spotlight lands */}
          {TAIL_ROWS.map((row, i) => {
            const p = enterAt(frame, cClaude + (i + 1) * 6, 10);
            return (
              <div
                key={row.label}
                style={{
                  position: 'absolute',
                  left: 0,
                  top: (i + 1) * 88,
                  width: 782,
                  height: 78,
                  boxSizing: 'border-box',
                  borderRadius: 18,
                  backgroundColor: '#FAF9F5',
                  border: `2px solid ${COLORS.cardBorder}`,
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 24px',
                  opacity: p * (1 - 0.62 * spotP),
                  transform: `translateY(${(1 - p) * 14}px)`,
                }}
              >
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 28,
                    fontWeight: 700,
                    color: COLORS.ink,
                    lineHeight: 1,
                  }}
                >
                  {row.label}
                </span>
                <span
                  style={{
                    marginLeft: 'auto',
                    fontFamily: headingFontFamily,
                    fontSize: 34,
                    fontWeight: 700,
                    letterSpacing: '-0.015em',
                    lineHeight: 1,
                    color: COLORS.ink,
                  }}
                >
                  {row.value}
                </span>
              </div>
            );
          })}
        </div>
      </SceneCard>
    </Layout>
  );
};
