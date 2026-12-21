import type {FC} from 'react';
import {
  ArrowUpRight,
  ArrowsLeftRight,
  Check,
  Code,
  Cpu,
  Gavel,
  SealCheck,
  Warning,
} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {MeterBar, SceneCard} from '../../../../src/shared/components/SceneKit';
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

const TOKEN_STARTS = [54, 98, 142];
const TOKEN_ENDS = [636, 680, 724];
const TOKEN_Y = 162;

/**
 * DELAY 1 — archetype: wrong-fix-shift — The Wrong Fix (House Style v3.8,
 * roll 4/11). "Everyone wants proven code. Proof doesn't remove trust. It
 * moves it onto the chip."
 * Blue lever `the fix · prove it` pushes three blue proof tokens from
 * `your code` to `proved`; the stationary red `real chip` pile stays put and
 * its red meter climbs. Blue tag `moved, not gone` pops on "chip".
 * No green, no orange, no WrongStamp / expectation panel.
 */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cEveryone = cue('delay1', 0); // "Everyone"
  const cProven = cue('delay1', 2); // "proven"
  const cCode = cue('delay1', 3); // "code"
  const cProof = cue('delay1', 4); // "Proof"
  const cDoesnt = cue('delay1', 5); // "doesn't"
  const cRemove = cue('delay1', 6); // "remove"
  const cTrust = cue('delay1', 7); // "trust"
  const cMoves = cue('delay1', 9); // "moves"
  const cChip = cue('delay1', 13); // "chip"

  const shellIn = enterAt(frame, cEveryone, 14);
  const leverIn = enterAt(frame, cEveryone, 12);
  const pressDown = tween(frame, cProven, 4, 0, 1);
  const pressUp = tween(frame, cProven + 4, 6, 0, 1);
  const leverPress = 6 * pressDown * (1 - pressUp);
  const stemP = easeProgress(frame, cProven + 2, 12);
  const boxAIn = enterAt(frame, cProven, 12);
  const boxBIn = enterAt(frame, cCode, 12);
  const boxBPop = springPop(frame, fps, cCode, 11, 235, 0.65);

  const tokenIn = [0, 1, 2].map((i) => springPop(frame, fps, cProven + 2 + i * 2, 11, 235, 0.65));
  const tripStarts = [cProof, cDoesnt, cRemove];
  const tokenTravel = tripStarts.map((at) =>
    tween(frame, at, 16, 0, 1, EASE_IN_OUT),
  );

  const loadIn = enterAt(frame, cTrust, 12);
  const loadPop = springPop(frame, fps, cTrust + 1, 11, 235, 0.65);
  const meterP = easeProgress(frame, cMoves, 22);
  const meterValue = 0.18 + 0.78 * meterP;
  const tagIn = enterAt(frame, cChip, 10);
  const tagPop = springPop(frame, fps, cChip, 10, 225, 0.65);

  const buddyHop =
    -5 * hit(frame, cTrust + 2, 8, 0.55) - 6 * hit(frame, cChip + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cChip, 6, 8, 0.85);

  return (
    <Layout beatIndex={1}>
      <SceneCard
        title="the wrong fix"
        reveal={[
          {at: cEveryone, bottom: 240},
          {at: cTrust, bottom: 488},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — conveyor + lever */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 206,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            ...riseStyle(leverIn, 16),
          }}
        >
          {/* blue fix lever */}
          <div
            style={{
              position: 'absolute',
              left: 216,
              top: 8,
              width: 350,
              height: 50,
              borderRadius: 16,
              backgroundColor: COLORS.accent,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              color: '#FFFFFF',
              boxShadow: `0 ${10 - leverPress * 0.8}px ${20 - leverPress * 1.6}px rgba(47,91,255,0.24)`,
              transform: `translateY(${leverPress}px)`,
            }}
          >
            <Gavel size={27} weight="fill" color="#FFFFFF" />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: '-0.015em',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              the fix · prove it
            </span>
          </div>
          {/* lever stem down to conveyor */}
          <div
            style={{
              position: 'absolute',
              left: 383,
              top: 56,
              width: 16,
              height: 38,
              borderRadius: 8,
              backgroundColor: COLORS.accent,
              transformOrigin: 'top center',
              transform: `scaleY(${stemP})`,
              opacity: stemP > 0 ? 1 : 0,
            }}
          />

          {/* box A — your code */}
          <div
            style={{
              position: 'absolute',
              left: 16,
              top: 78,
              width: 150,
              height: 116,
              borderRadius: 18,
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(47,91,255,0.30)',
              ...riseStyle(boxAIn, 12),
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 12,
                top: 10,
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                fontFamily: headingFontFamily,
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: '-0.015em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              <Code size={24} weight="bold" color={COLORS.accent} />
              your code
            </div>
            <div
              style={{
                position: 'absolute',
                left: 12,
                bottom: 8,
                fontFamily: monoFontFamily,
                fontSize: 20,
                fontWeight: 600,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              source
            </div>
          </div>

          {/* box B — proved */}
          <div
            style={{
              position: 'absolute',
              left: 616,
              top: 78,
              width: 150,
              height: 116,
              borderRadius: 18,
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(47,91,255,0.30)',
              ...riseStyle(boxBIn, 12),
              transform: `translateY(${(1 - boxBIn) * 12}px) scale(${0.9 + 0.1 * boxBPop})`,
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 12,
                top: 10,
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                fontFamily: headingFontFamily,
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: '-0.015em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              <SealCheck size={24} weight="fill" color={COLORS.accent} />
              proved
            </div>
            <div
              style={{
                position: 'absolute',
                left: 12,
                bottom: 8,
                fontFamily: monoFontFamily,
                fontSize: 20,
                fontWeight: 600,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              checked
            </div>
          </div>

          {/* conveyor track */}
          <div
            style={{
              position: 'absolute',
              left: 172,
              top: 134,
              width: 438,
              height: 54,
              borderRadius: 16,
              backgroundColor: '#EEF2FF',
              border: '2px solid rgba(47,91,255,0.20)',
              overflow: 'hidden',
              opacity: boxAIn,
            }}
          >
            {Array.from({length: 9}, (_, i) => {
              const t = ((frame - cEveryone) * 2.4 + i * 52) % 468;
              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: t - 14,
                    top: 24,
                    width: 14,
                    height: 4,
                    borderRadius: 2,
                    backgroundColor: 'rgba(47,91,255,0.22)',
                    transform: 'rotate(45deg)',
                  }}
                />
              );
            })}
          </div>

          {/* proof tokens */}
          {[0, 1, 2].map((i) => {
            const travel = tokenTravel[i];
            const x =
              TOKEN_STARTS[i] +
              (TOKEN_ENDS[i] - TOKEN_STARTS[i]) * travel - 19;
            const lift = -Math.sin(Math.PI * travel) * 20;
            const pop = tokenIn[i];
            const visible = pop > 0.01;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: x,
                  top: TOKEN_Y - 19 + lift,
                  width: 38,
                  height: 38,
                  borderRadius: 19,
                  backgroundColor: COLORS.accent,
                  border: '2.5px solid #FFFFFF',
                  boxShadow: '0 5px 12px rgba(47,91,255,0.28)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: visible ? 1 : 0,
                  transform: `scale(${0.6 + 0.4 * pop})`,
                  zIndex: 4,
                }}
              >
                <Check size={21} weight="bold" color="#FFFFFF" />
              </div>
            );
          })}
        </div>

        {/* 2 — the real load (red, stationary, climbing meter) */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 244,
            width: 782,
            height: 244,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: COLORS.errorSoft,
            border: '2px solid rgba(239,68,68,0.36)',
            ...riseStyle(loadIn, 18),
          }}
        >
          {/* blue tag */}
          <div
            style={{
              position: 'absolute',
              right: 20,
              top: -22,
              height: 46,
              padding: '0 18px',
              borderRadius: 14,
              backgroundColor: COLORS.accent,
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              gap: 9,
              fontFamily: headingFontFamily,
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: '-0.01em',
              whiteSpace: 'nowrap',
              boxShadow: '0 10px 22px rgba(47,91,255,0.30)',
              opacity: tagIn > 0 ? 1 : 0,
              transform: `scale(${0.82 + 0.18 * tagPop})`,
              transformOrigin: 'right center',
              zIndex: 6,
            }}
          >
            <ArrowsLeftRight size={24} weight="bold" color="#FFFFFF" />
            moved, not gone
          </div>

          {/* red pile — real chip */}
          <div
            style={{
              position: 'absolute',
              left: 18,
              top: 16,
              width: 232,
              height: 208,
              borderRadius: 18,
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(239,68,68,0.34)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              boxSizing: 'border-box',
              transform: `scale(${0.9 + 0.1 * loadPop})`,
              transformOrigin: 'center center',
            }}
          >
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 18,
                backgroundColor: COLORS.error,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Cpu size={36} weight="fill" color="#FFFFFF" />
            </div>
            {/* stacked red load bars */}
            <div style={{display: 'flex', flexDirection: 'column', gap: 5, alignItems: 'center'}}>
              {[74, 56, 38].map((w) => (
                <div
                  key={w}
                  style={{
                    width: w,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: COLORS.error,
                    opacity: 0.95,
                  }}
                />
              ))}
            </div>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: '-0.015em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              real chip
            </div>
          </div>

          {/* middle copy */}
          <div style={{position: 'absolute', left: 264, top: 30, width: 246}}>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 36,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1.04,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              trust stays
            </div>
            <div
              style={{
                marginTop: 16,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 9,
                padding: '9px 12px',
                borderRadius: 14,
                backgroundColor: '#FFFFFF',
                border: '2px solid rgba(239,68,68,0.34)',
                fontFamily: monoFontFamily,
                fontSize: 22,
                fontWeight: 700,
                lineHeight: 1.2,
                color: COLORS.error,
                whiteSpace: 'nowrap',
              }}
            >
              <Warning size={26} weight="fill" color={COLORS.error} />
              <span>
                assumed,
                <br />
                not proved
              </span>
            </div>
          </div>

          {/* red meter card */}
          <div
            style={{
              position: 'absolute',
              left: 524,
              top: 16,
              width: 240,
              height: 208,
              borderRadius: 18,
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(239,68,68,0.34)',
              boxSizing: 'border-box',
              padding: '18px 16px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontFamily: monoFontFamily,
                fontSize: 21,
                fontWeight: 700,
                letterSpacing: 0.6,
                color: COLORS.error,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              TRUST METER
              <ArrowUpRight size={24} weight="bold" color={COLORS.error} />
            </div>
            <div style={{marginTop: 28}}>
              <MeterBar
                value={meterValue}
                color={COLORS.error}
                track="#FCE7E7"
                height={26}
                glow="0 0 14px rgba(239,68,68,0.35)"
              />
            </div>
            <div
              style={{
                marginTop: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontFamily: monoFontFamily,
                fontSize: 21,
                fontWeight: 600,
                color: COLORS.secondary,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              <span>assumed</span>
              <span style={{color: COLORS.error, fontWeight: 700}}>
                rising ↑
              </span>
            </div>
            <div
              style={{
                marginTop: 28,
                fontFamily: headingFontFamily,
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              proof ends here
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
