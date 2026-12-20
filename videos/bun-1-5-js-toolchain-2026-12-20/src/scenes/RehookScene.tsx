import type {FC} from 'react';
import {
  ArrowDown,
  ArrowRight,
  BracketsCurly,
  Eraser,
  SealCheck,
} from '@phosphor-icons/react';
import {interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  EASE_IN_OUT,
  easeProgress,
  enterAt,
  hit,
  riseStyle,
  springPop,
  tween,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

interface CodeLine {
  text: string;
  color: string;
}

/** Real output shape from the Bun 1.5 post: `s.kind === "circle"` → one cmp. */
const CODE_LINES: CodeLine[] = [
  {text: 'area:', color: '#9AA3B2'},
  {text: 'cmp dword [rdi+0xc], -2', color: COLORS.rustBright},
  {text: 'jne .square', color: '#F6F3EC'},
  {text: 'movsd xmm0, [rdi+0x18]', color: '#F6F3EC'},
  {text: 'movaps xmm1, xmm0', color: '#F6F3EC'},
  {text: 'mulsd xmm1, [Math.PI]', color: '#F6F3EC'},
  {text: 'ret', color: '#F6F3EC'},
];

/**
 * REHOOK — "Your types do real work now. bun run erases them; bun compile
 * reads them first." Two lanes: `bun run` strips the type strip through a grey
 * eraser; `bun compile` sends it through a blue `bun check` gate and into an
 * orange-on-ink machine-code block. Blue = types/gate, orange = compiled
 * hero, grey = stripped; no red (erasure is a neutral fact).
 */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const c0 = cue('rehook', 0); // "Your"
  const cRun = cue('rehook', 6); // "bun" (run)
  const cErase = cue('rehook', 8); // "erases"
  const cCompile = cue('rehook', 10); // "bun" (compile)
  const cReads = cue('rehook', 12); // "reads"
  const cFirst = cue('rehook', 14); // "first"

  const shellIn = enterAt(frame, c0, 14);
  const stripIn = enterAt(frame, c0, 12);
  const laneAIn = enterAt(frame, cRun, 12);
  const laneBIn = enterAt(frame, cCompile, 12);
  const eraseP = easeProgress(frame, cErase, 14);
  const gatePop = springPop(frame, fps, cReads, 11, 240, 0.65);
  const flowP = tween(frame, cReads, 18, 0, 1, EASE_IN_OUT);
  const flowOpacity =
    frame >= cReads && flowP < 1
      ? Math.min(1, flowP * 6) * (1 - Math.max(0, (flowP - 0.85) / 0.15))
      : 0;

  const buddyHop =
    -6 * hit(frame, cCompile + 2, 8, 0.55) -
    5 * hit(frame, cReads + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cErase, 6, 8, 0.85);

  return (
    <Layout beatIndex={3}>
      <SceneCard
        title="what happens to types"
        reveal={[
          {at: c0, bottom: 120},
          {at: cRun, bottom: 250},
          {at: cCompile, bottom: 560},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Types strip */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 22,
            width: 782,
            height: 88,
            boxSizing: 'border-box',
            borderRadius: 20,
            backgroundColor: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.26)',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '0 22px',
            ...riseStyle(stripIn, 16),
          }}
        >
          <IconBadge icon={BracketsCurly} tone="accent" size={48} />
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 27,
              fontWeight: 700,
              lineHeight: 1,
              color: COLORS.ink,
              whiteSpace: 'nowrap',
            }}
          >
            type Shape = "circle" | "square"
          </span>
        </div>

        {/* Lane A — bun run strips types */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 128,
            width: 782,
            height: 112,
            boxSizing: 'border-box',
            borderRadius: 20,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '0 18px',
            ...riseStyle(laneAIn, 18),
          }}
        >
          <div style={{width: 150, flex: '0 0 auto'}}>
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 27,
                fontWeight: 700,
                lineHeight: 1.05,
                color: COLORS.ink,
              }}
            >
              bun run
            </div>
            <div
              style={{
                marginTop: 4,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                lineHeight: 1.05,
                color: COLORS.secondary,
              }}
            >
              strips
            </div>
          </div>
          <ArrowRight size={24} color={COLORS.secondary} />
          <div
            style={{
              position: 'relative',
              width: 190,
              height: 54,
              flex: '0 0 auto',
              boxSizing: 'border-box',
              borderRadius: 12,
              backgroundColor: interpolateColors(eraseP, [0, 1], [
                COLORS.accentSoft,
                '#EFECE6',
              ]),
              border: `2px solid ${interpolateColors(eraseP, [0, 1], [
                'rgba(47,91,255,0.26)',
                'rgba(13,15,20,0.10)',
              ])}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 25,
                fontWeight: 700,
                lineHeight: 1,
                color: interpolateColors(eraseP, [0, 1], [
                  COLORS.accent,
                  'rgba(13,15,20,0.28)',
                ]),
              }}
            >
              : number
            </span>
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: `${eraseP * 100}%`,
                backgroundColor: '#E7E3DB',
                opacity: 0.55,
              }}
            />
          </div>
          <ArrowRight size={24} color={COLORS.secondary} />
          <div
            style={{
              transform: `rotate(${wiggle(frame, cErase, 10, 6, 0.9)}deg)`,
              flex: '0 0 auto',
            }}
          >
            <IconBadge icon={Eraser} tone="muted" size={52} radius={14} />
          </div>
          <ArrowRight size={24} color={COLORS.secondary} />
          <div
            style={{
              width: 180,
              height: 54,
              flex: '0 0 auto',
              boxSizing: 'border-box',
              borderRadius: 12,
              border: '2px dashed rgba(13,15,20,0.28)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 600,
              color: COLORS.secondary,
              opacity: frame >= cErase ? Math.min(1, eraseP * 1.8) : 0,
              transform: `scale(${0.92 + 0.08 * eraseP})`,
            }}
          >
            erased
          </div>
        </div>

        {/* Lane B — bun compile reads types → machine code */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 256,
            width: 782,
            height: 294,
            boxSizing: 'border-box',
            borderRadius: 20,
            backgroundColor: '#FFF6F1',
            border: '2px solid rgba(232,69,28,0.22)',
            padding: '16px 18px',
            ...riseStyle(laneBIn, 18),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center'}}>
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 27,
                fontWeight: 700,
                lineHeight: 1,
                color: COLORS.ink,
              }}
            >
              bun compile
            </span>
            <span
              style={{
                marginLeft: 'auto',
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                lineHeight: 1,
                color: COLORS.rust,
                whiteSpace: 'nowrap',
              }}
            >
              types → machine code
            </span>
          </div>

          <div
            style={{
              position: 'relative',
              marginTop: 10,
              height: 212,
              display: 'flex',
              alignItems: 'stretch',
              gap: 10,
            }}
          >
            {/* type token crossing the gate into the machine-code block */}
            {flowOpacity > 0 ? (
              <div
                style={{
                  position: 'absolute',
                  left: 150 + 224 * flowP,
                  top: '50%',
                  width: 12,
                  height: 12,
                  marginTop: -6,
                  borderRadius: 6,
                  backgroundColor: COLORS.rust,
                  boxShadow: '0 0 0 3px rgba(232,69,28,0.18)',
                  opacity: flowOpacity,
                  pointerEvents: 'none',
                  zIndex: 5,
                }}
              />
            ) : null}
            {/* Type chips */}
            <div
              style={{
                width: 150,
                flex: '0 0 auto',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 150,
                  height: 48,
                  borderRadius: 12,
                  backgroundColor: '#FFFFFF',
                  border: '2px solid rgba(47,91,255,0.26)',
                  color: COLORS.accent,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                type Shape
              </span>
              <ArrowDown size={22} weight="bold" color={COLORS.accent} />
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 150,
                  height: 48,
                  borderRadius: 12,
                  backgroundColor: '#FFFFFF',
                  border: '2px solid rgba(47,91,255,0.26)',
                  color: COLORS.accent,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                }}
              >
                : number
              </span>
            </div>

            <div style={{display: 'flex', alignItems: 'center'}}>
              <ArrowRight size={24} color={COLORS.secondary} />
            </div>

            {/* bun check gate */}
            <div
              style={{
                width: 136,
                flex: '0 0 auto',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                transform: `scale(${0.94 + 0.06 * gatePop})`,
              }}
            >
              <IconBadge icon={SealCheck} tone="accent" size={56} radius={16} />
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  lineHeight: 1,
                  color: COLORS.accent,
                  whiteSpace: 'nowrap',
                }}
              >
                bun check
              </span>
            </div>

            <div style={{display: 'flex', alignItems: 'center'}}>
              <ArrowRight size={24} color={COLORS.secondary} />
            </div>

            {/* Machine code block */}
            <div
              style={{
                flex: 1,
                minWidth: 0,
                height: 212,
                boxSizing: 'border-box',
                borderRadius: 18,
                backgroundColor: '#151821',
                padding: '10px 10px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 2,
                overflow: 'hidden',
              }}
            >
              {CODE_LINES.map((line, i) => {
                const at = i < 3 ? cReads + i * 3 : cFirst + (i - 3) * 3;
                const p = enterAt(frame, at, 8);
                return (
                  <div
                    key={line.text}
                    style={{
                      fontFamily: monoFontFamily,
                      fontSize: 23,
                      fontWeight: i === 1 ? 700 : 500,
                      lineHeight: 1.18,
                      color: line.color,
                      whiteSpace: 'nowrap',
                      opacity: p,
                      transform: `translateX(${(1 - p) * 10}px)`,
                    }}
                  >
                    {line.text}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
