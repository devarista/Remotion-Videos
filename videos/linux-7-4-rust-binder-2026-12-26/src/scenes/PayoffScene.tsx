import type {FC, ReactNode} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {enterAt} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
import {cue} from '../cues';
import {CAMERA_WRAP, COPPER, CORAL, EMBER, MUTED, PAPER, STAGE_LEFT, STAGE_W, lin} from './anim';

interface SocketProps {
  frame: number;
  at: number;
  idx: number;
  icon: ReactNode;
  label: string;
  tag: string;
  tagColor: string;
}

/**
 * One 7.4 kernel module socket. Visible-but-dim + dashed + grey OFF tag from
 * the band's entrance (never invisible); lights solid + coloured tag ON at
 * its exact spoken cue (`frame >= at`), with an 8f linear glow ramp + breathe.
 */
const Socket: FC<SocketProps> = ({frame, at, idx, icon, label, tag, tagColor}) => {
  const on = frame >= at;
  const glow = on ? lin(frame, at, 8) : 0;
  const breathe = 1 + 0.045 * Math.sin(frame / 7 + idx * 1.3) * (on ? 1 : 0);
  const iconOp = on ? 0.72 + 0.28 * glow : 0.30;
  return (
    <div
      style={{
        flex: 1,
        height: 144,
        borderRadius: 14,
        border: `2px ${on ? 'solid' : 'dashed'} ${on ? tagColor : '#44444B'}`,
        backgroundColor: on ? '#221D18' : '#19191C',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 5,
        padding: '8px 6px',
        transform: `scale(${breathe})`,
        boxShadow: on ? `0 0 ${8 + 12 * glow}px ${tagColor}44` : 'none',
      }}
    >
      <div style={{height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: iconOp}}>
        {icon}
      </div>
      <div
        style={{
          fontFamily: monoFontFamily,
          fontWeight: 700,
          fontSize: 17,
          letterSpacing: 0.5,
          color: on ? PAPER : MUTED,
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: monoFontFamily,
          fontWeight: 700,
          fontSize: 13,
          letterSpacing: 1.5,
          lineHeight: '22px',
          padding: '0 9px',
          borderRadius: 6,
          border: `1.5px ${on ? 'solid' : 'dashed'} ${on ? tagColor : '#44444B'}`,
          color: on ? tagColor : '#6F6F77',
          backgroundColor: on ? 'rgba(255,138,61,0.10)' : 'transparent',
        }}
      >
        {on ? tag : 'OFF'}
      </div>
    </div>
  );
};

/**
 * PAYOFF — stat race then the 7.4 kernel module band, full-frame, no card,
 * fills pre-zoom y420..~1270: header 72 · stat rows/arrow/spread (504..764) ·
 * kernel module band 196 (782..978) · narrow summary + 4-dot module strip
 * (below y1000, <=570 wide).
 * TTS cues (words_raw, beat-local): And 2 · Android's 49 · fell 87 ·
 * 76% 100-129 · under 132 · 20% 138-157 · spread 177 · Linux 202 · AMD 258 ·
 * Apple 330 · ext4 404.
 * - 2019 row: 76% bar + counter share ONE linear fraction lin(100, 29).
 * - 2025 row: counts DOWN synced with its bar: frac = lin(cUnder, 149-cUnder),
 *   displayVal = round(76 - 56*frac), bar width = displayVal%, "<20%" only at
 *   frac >= 1 (f149).
 * - Down-arrow is gated WITH the 2025 row (both enter on cUnder, f132).
 * - Kernel band enters just before "Linux" (f192 -> 204); binder.rs lights on
 *   "Linux" (f202), amd on "AMD" (f258), apple on "Apple" (f330), ext4 on
 *   "ext4" (f404). OFF sockets are visible-but-dim dashed. Marks 64px.
 */
export const PayoffScene: FC = () => {
  const frame = useCurrentFrame();
  const beatDuration = BEATS[5].durationInFrames; // 450
  const cStart = cue('payoff', 0); // 2
  const cAndroid = cue('payoff', 5); // 49
  const cFell = cue('payoff', 8); // 87
  const c76 = cue('payoff', 10); // 100 (token ends 129)
  const c76End = 129;
  const cUnder = cue('payoff', 12); // 132
  const c20End = 149; // down-count end (76 -> 20), "<20%" lands here
  const cSpread = cue('payoff', 17); // 177
  const cLinux = cue('payoff', 18); // 202
  const cAmd = cue('payoff', 22); // 258
  const cApple = cue('payoff', 26); // 330
  const cExt4 = cue('payoff', 33); // 404
  const cBandIn = cLinux - 10; // 192 — band enters just before "Linux"

  const cameraScale = 1.02 + 0.05 * lin(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const headIn = enterAt(frame, cStart + 2, 12);
  const androidLit = enterAt(frame, cAndroid, 10);
  const androidPulse = 1 + 0.06 * Math.sin((frame - cAndroid) / 6) * androidLit;
  const row1In = enterAt(frame, cFell, 8);
  // 2019: ONE linear fraction for bar + counter (76% across f100-129).
  const frac76 = lin(frame, c76, c76End - c76);
  const v76 = Math.round(76 * frac76);
  // 2025: counts DOWN 76 -> 20 synced with the bar; frac = lin(132, 17).
  const frac20 = lin(frame, cUnder, c20End - cUnder);
  const downVal = Math.round(76 - 56 * frac20);
  const downDone = frac20 >= 1;
  const secondIn = enterAt(frame, cUnder, 8); // 2025 row + down arrow gate together
  const spreadIn = enterAt(frame, cSpread, 10);
  const bandIn = enterAt(frame, cBandIn, 12); // 192 -> 204
  const bandPulse = 0.5 + 0.5 * Math.sin(frame / 9);
  const arrowBob = Math.sin(frame / 6) * 2.5 * secondIn;
  const endShimmer = 0.5 + 0.5 * Math.sin(frame / 8);
  const summaryIn = enterAt(frame, cSpread, 12);
  const stripIn = enterAt(frame, cBandIn, 12);
  const stripPulse = 0.6 + 0.4 * Math.sin(frame / 7);

  const stripDots = [
    {at: cLinux, color: EMBER},
    {at: cAmd, color: EMBER},
    {at: cApple, color: COPPER},
    {at: cExt4, color: EMBER},
  ];

  return (
    <AbsoluteFill style={{backgroundColor: 'transparent'}}>
      <div
        style={{
          ...CAMERA_WRAP,
          transform: `scale(${cameraScale})`,
          filter: `blur(${cameraBlur}px)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: STAGE_LEFT,
            top: 420,
            width: STAGE_W,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* header — android mark 72px lights on "Android's" (f49) */}
          <div
            style={{
              height: 72,
              width: STAGE_W,
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              opacity: headIn,
              transform: `translateY(${(1 - headIn) * 8}px)`,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                opacity: 0.45 + 0.55 * androidLit,
                transform: `scale(${androidPulse})`,
                transformOrigin: 'center',
                display: 'flex',
                flexShrink: 0,
              }}
            >
              <DevIcon name="android" size={72} />
            </div>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 44,
                letterSpacing: 0.5,
                color: PAPER,
                whiteSpace: 'nowrap',
              }}
            >
              ANDROID MEMORY-BUG SHARE
            </span>
          </div>

          {/* stat race */}
          <div style={{marginTop: 12, width: STAGE_W, display: 'flex', flexDirection: 'column', flexShrink: 0}}>
            {/* 2019 row — 76% bar + counter share frac76 (100 -> 129) */}
            <div
              style={{
                height: 86,
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                opacity: row1In,
                transform: `translateY(${(1 - row1In) * 10}px)`,
              }}
            >
              <span
                style={{
                  width: 96,
                  fontFamily: monoFontFamily,
                  fontWeight: 700,
                  fontSize: 30,
                  letterSpacing: 1,
                  color: MUTED,
                }}
              >
                2019
              </span>
              <div style={{flex: 1, height: 32, borderRadius: 16, backgroundColor: '#242428', overflow: 'hidden'}}>
                <div
                  style={{
                    width: `${76 * frac76}%`,
                    height: '100%',
                    borderRadius: 16,
                    backgroundColor: CORAL,
                    boxShadow: frac76 >= 1 && frac76 > 0 ? `0 0 ${10 + 8 * endShimmer}px rgba(234,134,142,0.35)` : 'none',
                  }}
                />
              </div>
              <span
                style={{
                  width: 190,
                  textAlign: 'right',
                  fontFamily: headingFontFamily,
                  fontWeight: 800,
                  fontSize: 60,
                  lineHeight: '68px',
                  color: CORAL,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {v76}%
              </span>
            </div>

            {/* down arrow — gated WITH the 2025 row (secondIn) */}
            <div style={{height: 48, display: 'flex', alignItems: 'center', gap: 18, opacity: secondIn}}>
              <span style={{width: 96, display: 'flex', justifyContent: 'center'}}>
                <svg width={38} height={36} viewBox="0 0 28 26" style={{transform: `translateY(${arrowBob}px)`}}>
                  <line x1={14} y1={3} x2={14} y2={19} stroke={EMBER} strokeWidth={4} strokeLinecap="round" />
                  <polyline
                    points="6,13 14,22 22,13"
                    fill="none"
                    stroke={EMBER}
                    strokeWidth={4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span style={{fontFamily: monoFontFamily, fontWeight: 600, fontSize: 19, letterSpacing: 2.5, color: MUTED}}>
                FROM 76% TO UNDER 20%
              </span>
            </div>

            {/* 2025 row — counts DOWN 76 -> 20 synced with its bar; "<20%" only at frac>=1 */}
            <div
              style={{
                height: 86,
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                opacity: secondIn,
                transform: `translateY(${(1 - secondIn) * 10}px)`,
              }}
            >
              <span
                style={{
                  width: 96,
                  fontFamily: monoFontFamily,
                  fontWeight: 700,
                  fontSize: 30,
                  letterSpacing: 1,
                  color: PAPER,
                }}
              >
                2025
              </span>
              <div style={{flex: 1, height: 32, borderRadius: 16, backgroundColor: '#242428', overflow: 'hidden'}}>
                <div
                  style={{
                    width: `${downVal}%`,
                    height: '100%',
                    borderRadius: 16,
                    backgroundColor: EMBER,
                    boxShadow: downDone ? `0 0 ${10 + 8 * endShimmer}px rgba(255,138,61,0.45)` : 'none',
                  }}
                />
              </div>
              <span
                style={{
                  width: 190,
                  textAlign: 'right',
                  fontFamily: headingFontFamily,
                  fontWeight: 800,
                  fontSize: 60,
                  lineHeight: '68px',
                  color: EMBER,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {downDone ? '<20%' : `${downVal}%`}
              </span>
            </div>
            <div
              style={{
                height: 34,
                marginTop: 6,
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 20,
                letterSpacing: 3,
                color: EMBER,
                opacity: spreadIn,
                transform: `translateY(${(1 - spreadIn) * 6}px)`,
              }}
            >
              AS SAFE CODE SPREAD →
            </div>
          </div>

          {/* 7.4 kernel module band — enters f192 (just before "Linux" f202); ends y978 */}
          <div
            style={{
              marginTop: 18,
              height: 196,
              width: STAGE_W,
              borderRadius: 18,
              border: `2.5px solid ${EMBER}`,
              backgroundColor: 'rgba(24,24,27,0.94)',
              boxSizing: 'border-box',
              padding: '9px 15px',
              opacity: bandIn,
              transform: `translateY(${(1 - bandIn) * 14}px)`,
              boxShadow: `0 0 ${16 + 14 * bandPulse}px rgba(255,138,61,${0.10 + 0.10 * bandPulse})`,
              flexShrink: 0,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 20}}>
              <span style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 16, letterSpacing: 3, color: EMBER}}>
                LINUX 7.4 · KERNEL MODULES
              </span>
              <span style={{fontFamily: monoFontFamily, fontWeight: 600, fontSize: 13, letterSpacing: 2, color: MUTED}}>
                NEW IN 7.4
              </span>
            </div>
            <div style={{display: 'flex', gap: 10, marginTop: 9, height: 144}}>
              <Socket
                frame={frame}
                at={cLinux}
                idx={0}
                icon={<DevIcon name="rust" size={64} />}
                label="binder.rs"
                tag="ON"
                tagColor={EMBER}
              />
              <Socket
                frame={frame}
                at={cAmd}
                idx={1}
                icon={<DevIcon name="amd" size={64} />}
                label="amd hdmi 2.1"
                tag="ON"
                tagColor={EMBER}
              />
              <Socket
                frame={frame}
                at={cApple}
                idx={2}
                icon={<DevIcon name="apple" size={64} />}
                label="apple m4"
                tag="EARLY"
                tagColor={COPPER}
              />
              <Socket
                frame={frame}
                at={cExt4}
                idx={3}
                icon={
                  <span
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 13,
                      backgroundColor: '#26262A',
                      border: '2px solid #3A3A40',
                      boxSizing: 'border-box',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: monoFontFamily,
                      fontWeight: 700,
                      fontSize: 22,
                      letterSpacing: -0.5,
                      color: EMBER,
                    }}
                  >
                    ext4
                  </span>
                }
                label="ext4 iomap"
                tag="OPTIONAL"
                tagColor={EMBER}
              />
            </div>
          </div>

          {/* narrow zone below y1000 (<=570 wide, centred in stage) */}
          {/* summary row — lands on "spread" (f177 -> 189) */}
          <div
            style={{
              marginTop: 48,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              opacity: summaryIn,
              transform: `translateY(${(1 - summaryIn) * 8}px)`,
            }}
          >
            <div style={{display: 'flex', alignItems: 'baseline', gap: 18, height: 98}}>
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontWeight: 800,
                  fontSize: 82,
                  lineHeight: '98px',
                  color: CORAL,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                76%
              </span>
              <span style={{fontFamily: headingFontFamily, fontWeight: 700, fontSize: 68, lineHeight: '98px', color: EMBER}}>
                →
              </span>
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontWeight: 800,
                  fontSize: 82,
                  lineHeight: '98px',
                  color: EMBER,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                &lt;20%
              </span>
            </div>
            <div
              style={{
                marginTop: 8,
                height: 28,
                fontFamily: monoFontFamily,
                fontWeight: 600,
                fontSize: 20,
                letterSpacing: 2.5,
                color: MUTED,
                whiteSpace: 'nowrap',
              }}
            >
              ANDROID-WIDE · 2019 → 2025
            </div>
          </div>

          {/* 4-dot module strip — keyed with band entrance, dots light on each cue */}
          <div
            style={{
              marginTop: 46,
              height: 64,
              padding: '0 26px',
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              borderRadius: 16,
              border: '2px solid rgba(255,138,61,0.45)',
              backgroundColor: 'rgba(24,24,27,0.9)',
              boxSizing: 'border-box',
              opacity: stripIn,
              transform: `translateY(${(1 - stripIn) * 8}px)`,
              boxShadow: `0 0 ${10 + 8 * stripPulse}px rgba(255,138,61,0.10)`,
              whiteSpace: 'nowrap',
            }}
          >
            <div style={{display: 'flex', gap: 10, alignItems: 'center'}}>
              {stripDots.map((d, i) => {
                const on = frame >= d.at;
                return (
                  <span
                    key={i}
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      backgroundColor: on ? d.color : '#3F3F46',
                      opacity: on ? 1 : 0.7,
                      transform: `scale(${on ? 1 + 0.1 * Math.sin(frame / 6 + i) : 1})`,
                      boxShadow: on ? `0 0 ${8 + 6 * stripPulse}px ${d.color}` : 'none',
                    }}
                  />
                );
              })}
            </div>
            <span style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 19, letterSpacing: 2, color: PAPER}}>
              LINUX 7.4 KERNEL UPDATES
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
