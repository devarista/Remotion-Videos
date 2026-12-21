import type {FC} from 'react';
import {GameController, Terminal} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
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
import {LinuxBadge, MathChip, PixelDoomFrame} from '../illustrations';

/**
 * HOOK — "Anthropic built a CPU out of pure math. It boots Linux and runs Doom."
 * SceneCard "the math CPU": hero chip (die fills with a blue proof grid on
 * "pure math") → blue Linux boot strip with terminal prompt → orange Doom
 * strip with bespoke 320×200-style pixel FPS frame. One lead at a time.
 */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cAnthropic = cue('hook', 0); // "Anthropic"
  const cBuilt = cue('hook', 1); // "built"
  const cCPU = cue('hook', 3); // "CPU"
  const cOut = cue('hook', 4); // "out"
  const cPure = cue('hook', 6); // "pure"
  const cMath = cue('hook', 7); // "math"
  const cIt = cue('hook', 8); // "It"
  const cBoots = cue('hook', 9); // "boots"
  const cLinux = cue('hook', 10); // "Linux"
  const cRuns = cue('hook', 12); // "runs"
  const cDoom = cue('hook', 13); // "Doom"

  const shellIn = enterAt(frame, cAnthropic, 14);
  const chipPop = springPop(frame, fps, cCPU, 11, 220, 0.65);
  const chipIn = enterAt(frame, cBuilt, 12);
  const mathP = easeProgress(frame, cPure, 20);
  const mathGlow = 1 - 0.45 * (1 - easeProgress(frame, cMath, 14));
  const kickerIn = enterAt(frame, cAnthropic, 10);
  const line1In = enterAt(frame, cBuilt, 11);
  const line2In = enterAt(frame, cOut, 11);
  const line3In = enterAt(frame, cPure, 11);
  const line3Pop = hit(frame, cMath + 1, 8, 0.55);
  const noteIn = enterAt(frame, cMath, 10);
  const labelIn = enterAt(frame, cMath + 2, 10);
  const labelPop = springPop(frame, fps, cMath + 2, 11, 235, 0.65);

  const linuxIn = enterAt(frame, cIt, 12);
  const linuxBadgePop = springPop(frame, fps, cLinux, 11, 235, 0.65);
  const cursorOn = frame >= cBoots;
  const cursorBlink =
    cursorOn && Math.floor((frame - cBoots) / 7) % 2 === 0 ? 1 : 0.28;

  const doomIn = enterAt(frame, cRuns, 12);
  const doomPop = springPop(frame, fps, cDoom, 10, 220, 0.65);
  const doomTextIn = enterAt(frame, cDoom, 10);
  const doomIconPop = springPop(frame, fps, cDoom + 3, 11, 235, 0.65);

  const buddyHop =
    -5 * hit(frame, cMath + 2, 8, 0.55) - 6 * hit(frame, cDoom + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cDoom, 6, 8, 0.85);

  return (
    <Layout beatIndex={0}>
      <SceneCard
        title="the math CPU"
        reveal={[
          {at: cBuilt, bottom: 390},
          {at: cIt, bottom: 504},
          {at: cRuns, bottom: 638},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — hero: math CPU chip + headline */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 372,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            overflow: 'hidden',
          }}
        >
          {/* chip */}
          <div
            style={{
              position: 'absolute',
              left: 30,
              top: 38,
              width: 270,
              height: 270,
              opacity: chipIn,
              transform: `scale(${0.86 + 0.14 * chipPop})`,
              transformOrigin: 'center center',
            }}
          >
            <MathChip size={270} mathProgress={mathP} glow={mathGlow} />
          </div>
          {/* chip label */}
          <div
            style={{
              position: 'absolute',
              left: 44,
              top: 318,
              width: 242,
              height: 42,
              borderRadius: 14,
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(47,91,255,0.34)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              fontFamily: monoFontFamily,
              fontSize: 23,
              fontWeight: 700,
              letterSpacing: 0.4,
              color: COLORS.accent,
              whiteSpace: 'nowrap',
              opacity: labelIn,
              transform: `scale(${0.9 + 0.1 * labelPop})`,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: COLORS.accent,
                display: 'inline-block',
              }}
            />
            x86 = PURE MATH
          </div>

          {/* copy */}
          <div style={{position: 'absolute', left: 326, top: 32, width: 430}}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 700,
                letterSpacing: 2.2,
                color: COLORS.accent,
                opacity: kickerIn,
                transform: `translateY(${(1 - kickerIn) * 10}px)`,
              }}
            >
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 3,
                  backgroundColor: COLORS.accent,
                  display: 'inline-block',
                }}
              />
              ANTHROPIC
            </div>
            <div
              style={{
                marginTop: 16,
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 62,
                lineHeight: 0.95,
                letterSpacing: '-0.035em',
                color: COLORS.ink,
              }}
            >
              <div style={{...riseStyle(line1In, 14), whiteSpace: 'nowrap'}}>
                A CPU
              </div>
              <div style={{...riseStyle(line2In, 14), whiteSpace: 'nowrap'}}>
                made of
              </div>
              <div
                style={{
                  ...riseStyle(line3In, 14),
                  whiteSpace: 'nowrap',
                  color: COLORS.accent,
                  display: 'inline-block',
                  transform: `scale(${1 + 0.06 * line3Pop})`,
                  transformOrigin: 'left center',
                }}
              >
                pure math.
              </div>
            </div>
            <div
              style={{
                marginTop: 16,
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 600,
                lineHeight: 1.25,
                color: COLORS.secondary,
                opacity: noteIn,
                transform: `translateY(${(1 - noteIn) * 10}px)`,
              }}
            >
              every x86 rule,
              <br />
              written as math.
            </div>
          </div>
        </div>

        {/* 2 — Linux boot strip */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 408,
            width: 782,
            height: 96,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.30)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 16px',
            gap: 16,
            ...riseStyle(linuxIn, 18),
          }}
        >
          <div
            style={{
              transform: `scale(${0.8 + 0.2 * linuxBadgePop})`,
              transformOrigin: 'center center',
              flexShrink: 0,
            }}
          >
            <LinuxBadge size={64} />
          </div>
          <div style={{minWidth: 0}}>
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 10,
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 38,
                lineHeight: 1,
                letterSpacing: '-0.02em',
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              <span>boots</span>
              <span style={{color: COLORS.accent}}>Linux</span>
            </div>
            <div
              style={{
                marginTop: 7,
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 600,
                lineHeight: 1,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
              }}
            >
              reset → shell
            </div>
          </div>
          {/* mini terminal */}
          <div
            style={{
              marginLeft: 'auto',
              width: 214,
              height: 62,
              borderRadius: 14,
              backgroundColor: COLORS.ink,
              display: 'flex',
              alignItems: 'center',
              padding: '0 14px',
              gap: 10,
              flexShrink: 0,
            }}
          >
            <Terminal size={26} weight="fill" color={COLORS.accentBright} />
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: '#FFFFFF',
                whiteSpace: 'nowrap',
              }}
            >
              $ boot
            </span>
            <span
              style={{
                width: 11,
                height: 24,
                borderRadius: 2,
                backgroundColor: COLORS.accentBright,
                display: 'inline-block',
                opacity: cursorBlink,
              }}
            />
          </div>
        </div>

        {/* 3 — Doom strip */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 522,
            width: 782,
            height: 116,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: '#FFF1EB',
            border: '2px solid rgba(232,69,28,0.32)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 16px',
            gap: 18,
            ...riseStyle(doomIn, 18),
          }}
        >
          <div
            style={{
              width: 136,
              height: 86,
              borderRadius: 14,
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(232,69,28,0.34)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 6px 14px rgba(232,69,28,0.14)',
              opacity: doomPop > 0.01 ? 1 : 0,
              transform: `scale(${0.7 + 0.3 * doomPop})`,
              transformOrigin: 'center center',
            }}
          >
            <PixelDoomFrame width={116} height={72} frame={frame >= cDoom ? frame - cDoom : -1} />
          </div>
          <div style={{minWidth: 0}}>
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 10,
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 38,
                lineHeight: 1,
                letterSpacing: '-0.02em',
                color: COLORS.ink,
                whiteSpace: 'nowrap',
                opacity: doomTextIn,
                transform: `translateY(${(1 - doomTextIn) * 10}px)`,
              }}
            >
              <span>runs</span>
              <span style={{color: COLORS.rust}}>Doom</span>
            </div>
            <div
              style={{
                marginTop: 7,
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 600,
                lineHeight: 1,
                color: '#B33516',
                whiteSpace: 'nowrap',
                opacity: doomTextIn,
              }}
            >
              a real game, on the model
            </div>
          </div>
          <div
            style={{
              marginLeft: 'auto',
              width: 64,
              height: 64,
              borderRadius: 18,
              backgroundColor: COLORS.rust,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 8px 18px rgba(232,69,28,0.24)',
              opacity: doomPop > 0.01 ? 1 : 0,
              transform: `scale(${0.75 + 0.25 * doomIconPop})`,
            }}
          >
            <GameController size={36} weight="fill" color="#FFFFFF" />
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
