import type {FC} from 'react';
import type {Icon} from '@phosphor-icons/react';
import {FileTs, Flask, ListChecks, PaintBrush} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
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
import {BunBadge} from '../illustrations';

interface Tool {
  word: number;
  name: string;
  mapped: string;
  Icon: Icon;
}

/** Four tools the Hook says Bun 1.5 replaced, each pointing at its built-in. */
const TOOLS: Tool[] = [
  {word: 4, name: 'tsc', mapped: 'bun check', Icon: FileTs},
  {word: 5, name: 'ESLint', mapped: 'bun lint', Icon: ListChecks},
  {word: 6, name: 'Prettier', mapped: 'bun fmt', Icon: PaintBrush},
  {word: 8, name: 'Vitest', mapped: 'bun test', Icon: Flask},
];

/**
 * HOOK — "Bun 1.5 just replaced tsc, ESLint, Prettier, and Vitest with one
 * binary." (Hook verbatim.) Four blue tool tiles pop in on their spoken names,
 * converge on "with one", and an orange bun hero card lands on "binary".
 */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const c0 = cue('hook', 0); // "Bun"
  const cFirstTile = cue('hook', 4); // "tsc,"
  const cConverge = cue('hook', 9); // "with"
  const cBinary = cue('hook', 11); // "binary"

  const shellIn = enterAt(frame, c0, 14);
  const headerIn = enterAt(frame, c0, 12);
  const converge = easeProgress(frame, cConverge, 8);
  const heroPop = springPop(frame, fps, cBinary, 11, 240, 0.65);

  const buddyHop = -6 * hit(frame, cBinary + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cBinary, 6, 8, 0.85);

  return (
    <Layout beatIndex={0}>
      <SceneCard
        title="one binary"
        reveal={[
          {at: c0, bottom: 150},
          {at: cFirstTile, bottom: 362},
          {at: cBinary, bottom: 560},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Header: bun 1.5 */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 24,
            width: 782,
            height: 116,
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            ...riseStyle(headerIn, 16),
          }}
        >
          <BunBadge size={88} />
          <div>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 46,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1.02,
                color: COLORS.ink,
              }}
            >
              Bun 1.5
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                letterSpacing: 1.2,
                lineHeight: 1.1,
                color: COLORS.secondary,
              }}
            >
              THE NEW JS TOOLCHAIN
            </div>
          </div>
          <span
            style={{
              marginLeft: 'auto',
              display: 'inline-flex',
              alignItems: 'center',
              height: 46,
              padding: '0 18px',
              borderRadius: 999,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.28)',
              color: COLORS.accent,
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 0.6,
              whiteSpace: 'nowrap',
            }}
          >
            Dec 18, 2026
          </span>
        </div>

        {/* Four replaced tools */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 162,
            width: 782,
            height: 190,
            display: 'flex',
            justifyContent: 'space-between',
            transform: `scale(${1 - 0.03 * converge})`,
            transformOrigin: 'center center',
          }}
        >
          {TOOLS.map((tool, idx) => {
            const c = cue('hook', tool.word);
            const dx = (idx < 2 ? 1 : -1) * 10 * converge;
            const pop = springPop(frame, fps, c, 12, 230, 0.6);
            const visible = frame >= c;
            return (
              <div
                key={tool.name}
                style={{
                  width: 186,
                  height: 190,
                  boxSizing: 'border-box',
                  borderRadius: 22,
                  backgroundColor: COLORS.accentSoft,
                  border: '2px solid rgba(47,91,255,0.24)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  paddingTop: 20,
                  opacity: visible ? Math.min(1, pop * 2.4) : 0,
                  transform: `translate(${dx}px, ${(1 - pop) * 18}px) scale(${
                    0.86 + 0.14 * pop
                  })`,
                }}
              >
                <IconBadge icon={tool.Icon} tone="accent" size={62} />
                <div
                  style={{
                    marginTop: 12,
                    fontFamily: monoFontFamily,
                    fontSize: 30,
                    fontWeight: 700,
                    lineHeight: 1,
                    color: COLORS.ink,
                  }}
                >
                  {tool.name}
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: monoFontFamily,
                    fontSize: 24,
                    fontWeight: 700,
                    lineHeight: 1,
                    color: COLORS.accent,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {tool.mapped}
                </div>
              </div>
            );
          })}
        </div>

        {/* Hero: one binary */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 366,
            width: 782,
            height: 184,
            boxSizing: 'border-box',
            borderRadius: 26,
            backgroundColor: COLORS.rust,
            boxShadow: '0 14px 32px rgba(232,69,28,0.24)',
            display: 'flex',
            alignItems: 'center',
            gap: 22,
            padding: '0 28px',
            opacity: frame >= cBinary ? Math.min(1, heroPop * 2.4) : 0,
            transform: `translateY(${(1 - heroPop) * 16}px) scale(${
              0.88 + 0.12 * heroPop
            })`,
          }}
        >
          <BunBadge size={104} variant="light" />
          <div>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 54,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1.02,
                color: '#FFFFFF',
              }}
            >
              bun 1.5
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: monoFontFamily,
                fontSize: 25,
                fontWeight: 700,
                letterSpacing: 1,
                lineHeight: 1.1,
                color: 'rgba(255,255,255,0.92)',
                whiteSpace: 'nowrap',
              }}
            >
              ONE BINARY · FOUR TOOLS
            </div>
          </div>
          <div
            style={{
              marginLeft: 'auto',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              lineHeight: 1,
            }}
          >
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 58,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: '#FFFFFF',
              }}
            >
              4 → 1
            </span>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
