import type {FC} from 'react';
import type {Icon} from '@phosphor-icons/react';
import {FileTs, Flask, ListChecks, PaintBrush} from '@phosphor-icons/react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  enterAt,
  hit,
  riseStyle,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {BunBadge} from '../illustrations';

const COMMANDS = [
  'bun check',
  'bun lint',
  'bun fmt',
  'bun test',
  'bun compile',
];

interface KeptTool {
  name: string;
  Icon: Icon;
}

const KEPT_TOOLS: KeptTool[] = [
  {name: 'tsc', Icon: FileTs},
  {name: 'ESLint', Icon: ListChecks},
  {name: 'Prettier', Icon: PaintBrush},
  {name: 'Vitest', Icon: Flask},
];

/**
 * CLOSING — "What do you think? One binary, or keep your toolchain?"
 * Headline lands on the question, then two balanced tiles: ONE BINARY (orange
 * bun badge + five built-in commands) on "One", KEEP THE TOOLCHAIN (blue tool
 * grid) on "keep". No verdict pill; colours neutral blue/orange only.
 */
export const ClosingScene: FC = () => {
  const frame = useCurrentFrame();

  const c0 = cue('closing', 0); // "What"
  const cOne = cue('closing', 4); // "One"
  const cBinary = cue('closing', 5); // "binary"
  const cKeep = cue('closing', 7); // "keep"
  const cTool = cue('closing', 9); // "toolchain"

  const shellIn = enterAt(frame, c0, 14);
  const headIn = enterAt(frame, c0, 12);
  const oneIn = enterAt(frame, cOne, 12);
  const keepIn = enterAt(frame, cKeep, 12);

  const badgePulse = 1 + 0.1 * hit(frame, cBinary, 6, 0.6);
  const gridPulse = 1 + 0.04 * hit(frame, cTool, 6, 0.6);

  const buddyHop =
    -5 * hit(frame, cBinary + 2, 8, 0.55) -
    5 * hit(frame, cTool + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cTool, 5, 8, 0.85);

  return (
    <Layout beatIndex={6}>
      <SceneCard
        title="your call"
        reveal={[
          {at: c0, bottom: 138},
          {at: cOne, bottom: 526},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Question headline */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 28,
            width: 782,
            height: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            ...riseStyle(headIn, 16),
          }}
        >
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 68,
              fontWeight: 700,
              letterSpacing: '-0.025em',
              lineHeight: 1.05,
              color: COLORS.ink,
              whiteSpace: 'nowrap',
            }}
          >
            What do you think?
          </span>
        </div>

        {/* Left tile — ONE BINARY */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 160,
            width: 382,
            height: 356,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FFF1EB',
            border: '2px solid rgba(232,69,28,0.30)',
            padding: '20px 18px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            ...riseStyle(oneIn, 20),
          }}
        >
          <div style={{transform: `scale(${badgePulse})`}}>
            <BunBadge size={84} />
          </div>
          <span
            style={{
              marginTop: 12,
              fontFamily: monoFontFamily,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 0.6,
              lineHeight: 1,
              color: COLORS.rust,
              whiteSpace: 'nowrap',
            }}
          >
            ONE BINARY
          </span>
          <div
            style={{
              marginTop: 16,
              display: 'flex',
              flexWrap: 'wrap',
              gap: 8,
              justifyContent: 'center',
              width: '100%',
            }}
          >
            {COMMANDS.map((cmd, i) => {
              const p = enterAt(frame, cOne + 6 + i * 6, 8);
              return (
                <span
                  key={cmd}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    height: 42,
                    padding: '0 14px',
                    borderRadius: 999,
                    backgroundColor: '#FFFFFF',
                    border: '2px solid rgba(232,69,28,0.24)',
                    color: COLORS.ink,
                    fontFamily: monoFontFamily,
                    fontSize: 24,
                    fontWeight: 700,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                    opacity: p,
                    transform: `translateY(${(1 - p) * 8}px)`,
                  }}
                >
                  {cmd}
                </span>
              );
            })}
          </div>
        </div>

        {/* Right tile — KEEP THE TOOLCHAIN */}
        <div
          style={{
            position: 'absolute',
            left: 422,
            top: 160,
            width: 382,
            height: 356,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.26)',
            padding: '20px 18px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            ...riseStyle(keepIn, 20),
          }}
        >
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 0.4,
              lineHeight: 1,
              color: COLORS.accent,
              whiteSpace: 'nowrap',
            }}
          >
            KEEP THE TOOLCHAIN
          </span>
          <div
            style={{
              marginTop: 18,
              width: '100%',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 10,
              transform: `scale(${gridPulse})`,
            }}
          >
            {KEPT_TOOLS.map(({name, Icon}) => (
              <div
                key={name}
                style={{
                  height: 106,
                  borderRadius: 16,
                  backgroundColor: '#FFFFFF',
                  border: '2px solid rgba(47,91,255,0.22)',
                  boxSizing: 'border-box',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                }}
              >
                <Icon size={34} weight="fill" color={COLORS.accent} />
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 24,
                    fontWeight: 700,
                    lineHeight: 1,
                    color: COLORS.ink,
                  }}
                >
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
