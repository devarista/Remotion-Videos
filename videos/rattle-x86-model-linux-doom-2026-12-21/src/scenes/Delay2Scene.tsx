import type {FC} from 'react';
import {Cpu, Timer} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  countUp,
  enterAt,
  fmtInt,
  hit,
  riseStyle,
  springPop,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {LinuxBadge, MathChip, PixelDoomFrame} from '../illustrations';

/**
 * DELAY 2 — "Anthropic built that x86 model in Lean and AnTT. It boots Linux
 * 7.0 in 9 minutes. Doom draws 70 frames in 15 minutes."
 * Three evidence rows grow in order: model + Lean / AnTT badges → Linux 7.0
 * boot row with orange 9 min counter → Doom row with bespoke pixel frame,
 * orange 70-frame counter and 15 min stat. Blue = facts/UI, orange = hero stats.
 */
export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cAnthropic = cue('delay2', 0); // "Anthropic"
  const cX86 = cue('delay2', 3); // "x86"
  const cModel = cue('delay2', 4); // "model"
  const cLean = cue('delay2', 6); // "Lean"
  const cAntt = cue('delay2', 8); // "AnTT"
  const cIt = cue('delay2', 9); // "It"
  const cBoots = cue('delay2', 10); // "boots"
  const cLinux = cue('delay2', 11); // "Linux"
  const cSeven = cue('delay2', 12); // "7.0"
  const cNine = cue('delay2', 14); // "9"
  const cDoom = cue('delay2', 16); // "Doom"
  const cDraws = cue('delay2', 17); // "draws"
  const cSeventy = cue('delay2', 18); // "70"
  const cFrames = cue('delay2', 19); // "frames"
  const cFifteen = cue('delay2', 21); // "15"
  const cMinutes = cue('delay2', 22); // "minutes"

  const shellIn = enterAt(frame, cAnthropic, 14);
  const row1In = enterAt(frame, cAnthropic, 12);
  const chipPop = springPop(frame, fps, cX86, 11, 235, 0.65);
  const title1In = enterAt(frame, cAnthropic, 11);
  const leanPop = springPop(frame, fps, cLean, 10, 225, 0.65);
  const anttPop = springPop(frame, fps, cAntt, 10, 225, 0.65);

  const row2In = enterAt(frame, cIt, 12);
  const linuxPop = springPop(frame, fps, cLinux, 11, 235, 0.65);
  const sevenPop = hit(frame, cSeven + 1, 8, 0.55);
  const nineValue = Math.round(countUp(frame, cNine, 20, 9));
  const nineIn = enterAt(frame, cNine, 10);
  const ninePop = springPop(frame, fps, cNine + 14, 11, 235, 0.65);

  const row3In = enterAt(frame, cDoom, 12);
  const framePop = springPop(frame, fps, cDoom, 10, 225, 0.65);
  const framesValue = Math.round(countUp(frame, cSeventy, 22, 70));
  const framesIn = enterAt(frame, cSeventy, 10);
  const framesPop = springPop(frame, fps, cFrames + 2, 11, 235, 0.65);
  const fifteenIn = enterAt(frame, cFifteen, 10);
  const fifteenPop = springPop(frame, fps, cFifteen, 11, 235, 0.65);
  const detailIn = enterAt(frame, cMinutes, 10);

  const buddyHop =
    -5 * hit(frame, cNine + 2, 8, 0.55) - 6 * hit(frame, cSeventy + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cSeventy, 6, 8, 0.85);

  return (
    <Layout beatIndex={2}>
      <SceneCard
        title="the x86 model"
        reveal={[
          {at: cAnthropic, bottom: 122},
          {at: cIt, bottom: 286},
          {at: cDoom, bottom: 454},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — model identity + Lean / AnTT badges */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 104,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            display: 'flex',
            alignItems: 'center',
            padding: '0 16px',
            gap: 14,
            ...riseStyle(row1In, 16),
          }}
        >
          <div
            style={{
              width: 76,
              height: 76,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              transform: `scale(${0.82 + 0.18 * chipPop})`,
              transformOrigin: 'center center',
            }}
          >
            <MathChip size={72} mathProgress={1} glow={0.7} />
          </div>
          <div style={{minWidth: 0, opacity: title1In}}>
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 21,
                fontWeight: 700,
                letterSpacing: 1.4,
                lineHeight: 1,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
              }}
            >
              ANTHROPIC · X86
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: headingFontFamily,
                fontSize: 36,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              that x86 model
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: monoFontFamily,
                fontSize: 20,
                fontWeight: 600,
                lineHeight: 1,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
                opacity: enterAt(frame, cModel, 10),
              }}
            >
              written twice, checked twice
            </div>
          </div>
          {/* Lean + AnTT badges */}
          <div
            style={{
              marginLeft: 'auto',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              flexShrink: 0,
            }}
          >
            {[
              {label: 'Lean', pop: leanPop, cueFrame: cLean},
              {label: 'AnTT', pop: anttPop, cueFrame: cAntt},
            ].map((b) => {
              const visible = frame >= b.cueFrame;
              return (
                <div
                  key={b.label}
                  style={{
                    width: 104,
                    height: 64,
                    borderRadius: 16,
                    backgroundColor: '#FFFFFF',
                    border: '2px solid rgba(47,91,255,0.34)',
                    boxShadow: '0 6px 14px rgba(47,91,255,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                    fontFamily: monoFontFamily,
                    fontSize: 27,
                    fontWeight: 700,
                    color: COLORS.ink,
                    whiteSpace: 'nowrap',
                    opacity: visible ? 1 : 0,
                    transform: `scale(${0.7 + 0.3 * b.pop})`,
                  }}
                >
                  <span
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: 5,
                      backgroundColor: COLORS.accent,
                      display: 'inline-block',
                    }}
                  />
                  {b.label}
                </div>
              );
            })}
          </div>
        </div>

        {/* 2 — Linux 7.0 boot row */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 136,
            width: 782,
            height: 150,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.30)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 18px',
            gap: 16,
            ...riseStyle(row2In, 18),
          }}
        >
          <div
            style={{
              transform: `scale(${0.8 + 0.2 * linuxPop})`,
              transformOrigin: 'center center',
              flexShrink: 0,
            }}
          >
            <LinuxBadge size={80} />
          </div>
          <div style={{minWidth: 0}}>
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 9,
                fontFamily: headingFontFamily,
                fontSize: 38,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{opacity: enterAt(frame, cBoots, 9)}}>boots</span>
              <span style={{color: COLORS.accent, opacity: enterAt(frame, cLinux, 9)}}>
                Linux
              </span>
              <span
                style={{
                  color: COLORS.accent,
                  display: 'inline-block',
                  opacity: enterAt(frame, cSeven, 9),
                  transform: `scale(${1 + 0.08 * sevenPop})`,
                  transformOrigin: 'left center',
                }}
              >
                7.0
              </span>
            </div>
            <div
              style={{
                marginTop: 12,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 600,
                lineHeight: 1,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
                opacity: enterAt(frame, cSeven + 3, 10),
              }}
            >
              <Cpu size={24} weight="fill" color={COLORS.accent} />
              reset → shell · 4 CPUs
            </div>
          </div>
          {/* orange 9 min hero stat */}
          <div
            style={{
              marginLeft: 'auto',
              minWidth: 196,
              padding: '14px 16px',
              borderRadius: 18,
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(232,58,28,0.28)',
              boxSizing: 'border-box',
              textAlign: 'right',
              opacity: nineIn,
              transform: `scale(${0.94 + 0.06 * ninePop})`,
              transformOrigin: 'right center',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'flex-end',
                gap: 7,
                color: COLORS.rust,
                lineHeight: 1,
              }}
            >
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 70,
                  fontWeight: 700,
                  letterSpacing: '-0.045em',
                }}
              >
                {nineValue}
              </span>
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 31,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                }}
              >
                min
              </span>
            </div>
            <div
              style={{
                marginTop: 2,
                fontFamily: monoFontFamily,
                fontSize: 21,
                fontWeight: 600,
                lineHeight: 1,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              52M steps
            </div>
          </div>
        </div>

        {/* 3 — Doom 70 frames row */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 300,
            width: 782,
            height: 154,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FFF1EB',
            border: '2px solid rgba(232,69,28,0.32)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 18px',
            gap: 16,
            ...riseStyle(row3In, 18),
          }}
        >
          <div
            style={{
              width: 140,
              height: 92,
              borderRadius: 16,
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(232,69,28,0.32)',
              boxShadow: '0 6px 14px rgba(232,69,28,0.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              opacity: framePop > 0.01 ? 1 : 0,
              transform: `scale(${0.7 + 0.3 * framePop})`,
              transformOrigin: 'center center',
            }}
          >
            <PixelDoomFrame width={120} height={74} frame={frame >= cDoom ? frame - cDoom : -1} />
          </div>
          <div style={{minWidth: 0}}>
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 9,
                fontFamily: headingFontFamily,
                fontSize: 38,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              <span style={{opacity: enterAt(frame, cDoom, 9)}}>Doom</span>
              <span style={{opacity: enterAt(frame, cDraws, 9), color: COLORS.secondary, fontSize: 31}}>
                draws
              </span>
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 600,
                lineHeight: 1,
                color: '#B33516',
                whiteSpace: 'nowrap',
                opacity: enterAt(frame, cDraws + 3, 10),
              }}
            >
              Chocolate Doom · 320×200
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: monoFontFamily,
                fontSize: 20,
                fontWeight: 600,
                lineHeight: 1,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
                opacity: detailIn,
              }}
            >
              250M steps · ~11 s / frame
            </div>
          </div>
          {/* orange stat stack */}
          <div
            style={{
              marginLeft: 'auto',
              width: 204,
              padding: '12px 14px',
              borderRadius: 18,
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(232,69,28,0.28)',
              boxSizing: 'border-box',
              textAlign: 'right',
              flexShrink: 0,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'flex-end',
                gap: 6,
                color: COLORS.rust,
                lineHeight: 1,
                opacity: framesIn,
              }}
            >
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 54,
                  fontWeight: 700,
                  letterSpacing: '-0.045em',
                  display: 'inline-block',
                  transform: `scale(${0.94 + 0.06 * framesPop})`,
                  transformOrigin: 'right center',
                }}
              >
                {fmtInt(framesValue)}
              </span>
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: '-0.015em',
                }}
              >
                frames
              </span>
            </div>
            <div
              style={{
                marginTop: 4,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: 6,
                opacity: fifteenIn,
                transform: `scale(${0.9 + 0.1 * fifteenPop})`,
                transformOrigin: 'right center',
              }}
            >
              <Timer size={25} weight="fill" color={COLORS.rust} />
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 33,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  color: COLORS.rust,
                  whiteSpace: 'nowrap',
                }}
              >
                15 min
              </span>
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
