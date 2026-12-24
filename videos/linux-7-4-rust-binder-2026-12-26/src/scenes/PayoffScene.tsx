import type {FC, ReactNode} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {countUp, easeProgress, enterAt, fmtInt, riseStyle} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
import {cue} from '../cues';

const EMBER = '#FF8A3D';
const CORAL = '#EA868E';
const COPPER = '#C9855B';
const MUTED = '#A3A3A3';

const Socket: FC<{
  at: number;
  frame: number;
  icon: ReactNode;
  label: string;
  tag: string;
  tagColor: string;
}> = ({at, frame, icon, label, tag, tagColor}) => {
  const inn = enterAt(frame, at, 14);
  const on = inn > 0.5;
  return (
    <div
      style={{
        ...riseStyle(inn, 20),
        width: 196,
        height: 150,
        borderRadius: 14,
        border: `2.5px ${on ? 'solid' : 'dashed'} ${on ? tagColor : '#3A3A40'}`,
        backgroundColor: on ? 'rgba(255,255,255,0.04)' : 'transparent',
        boxSizing: 'border-box',
        padding: '14px 10px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        textAlign: 'center',
      }}
    >
      <span style={{opacity: on ? 1 : 0.35, display: 'flex'}}>{icon}</span>
      <span style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 21, color: on ? '#EDEDED' : MUTED}}>{label}</span>
      <span style={{fontFamily: monoFontFamily, fontSize: 15, letterSpacing: 2, color: tagColor, border: `1.5px solid ${tagColor}`, borderRadius: 999, padding: '3px 12px'}}>
        {on ? tag : 'OFF'}
      </span>
    </div>
  );
};

/**
 * PAYOFF — stat race on top (76% coral -> <20% ember), then the 7.4
 * KERNEL band itself: four module sockets (big brand icons) fill and
 * light up as each upgrade is spoken. No slab card. 30 fps.
 */
export const PayoffScene: FC = () => {
  const frame = useCurrentFrame();
  const beatDuration = BEATS[5].durationInFrames;
  const cStart = cue('payoff', 0);
  const cAndroid = cue('payoff', 6);
  const cFell = cue('payoff', 9);
  const c76 = cue('payoff', 11);
  const cUnder = cue('payoff', 13);
  const c20 = cue('payoff', 14);
  const cSpread = cue('payoff', 18);
  const cAmd = cue('payoff', 23);
  const cApple = cue('payoff', 27);
  const cExt4 = cue('payoff', 34);

  const cameraScale = 1.02 + 0.05 * easeProgress(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const titleIn = enterAt(frame, cAndroid, 12);
  const p76 = countUp(frame, c76, 26, 76);
  const bar76 = 0.76 * enterAt(frame, c76, 26);
  const p20 = countUp(frame, c20, 26, 20);
  const bar20 = 0.2 * enterAt(frame, cUnder, 30);
  const arrowIn = enterAt(frame, cFell, 12);
  const secondIn = enterAt(frame, cUnder, 8);
  const bandIn = enterAt(frame, cStart, 14);

  return (
    <AbsoluteFill style={{backgroundColor: 'transparent'}}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 1450,
          transform: `scale(${cameraScale})`,
          transformOrigin: 'center 40%',
          filter: `blur(${cameraBlur}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: 595,
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              ...riseStyle(titleIn, 20),
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <DevIcon name="android" size={48} />
            <span
              style={{
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 26,
                letterSpacing: 4,
                color: '#EDEDED',
                whiteSpace: 'nowrap',
              }}
            >
              ANDROID MEMORY BUGS
            </span>
          </div>

          <div style={{width: 700, marginTop: 34}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
              <span style={{fontFamily: monoFontFamily, fontSize: 21, letterSpacing: 2, color: MUTED, width: 74, flexShrink: 0}}>
                2019
              </span>
              <div style={{flex: 1, height: 22, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.10)', overflow: 'hidden'}}>
                <div style={{height: '100%', width: '100%', borderRadius: 99, backgroundColor: CORAL, transform: `scaleX(${bar76})`, transformOrigin: 'left center'}} />
              </div>
              <span style={{fontFamily: headingFontFamily, fontWeight: 700, fontSize: 52, lineHeight: '52px', color: CORAL, fontVariantNumeric: 'tabular-nums', width: 150, flexShrink: 0}}>
                {fmtInt(p76)}%
              </span>
            </div>

            <div style={{textAlign: 'center', marginTop: 10, opacity: arrowIn}}>
              <span style={{fontFamily: headingFontFamily, fontWeight: 700, fontSize: 34, color: MUTED, display: 'inline-block', transform: 'rotate(90deg)'}}>
                →
              </span>
            </div>

            <div style={{display: 'flex', alignItems: 'center', gap: 22, opacity: secondIn}}>
              <span style={{fontFamily: monoFontFamily, fontSize: 21, letterSpacing: 2, color: MUTED, width: 74, flexShrink: 0}}>
                2025
              </span>
              <div style={{flex: 1, height: 22, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.10)', overflow: 'hidden'}}>
                <div style={{height: '100%', width: '100%', borderRadius: 99, backgroundColor: EMBER, transform: `scaleX(${bar20})`, transformOrigin: 'left center'}} />
              </div>
              <span style={{fontFamily: headingFontFamily, fontWeight: 700, fontSize: 52, lineHeight: '52px', color: EMBER, fontVariantNumeric: 'tabular-nums', width: 150, flexShrink: 0}}>
                &lt;{fmtInt(p20)}%
              </span>
            </div>

            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 21,
                letterSpacing: 3,
                color: MUTED,
                textAlign: 'center',
                marginTop: 24,
                opacity: enterAt(frame, cSpread, 12),
                whiteSpace: 'nowrap',
              }}
            >
              AS MEMORY-SAFE CODE SPREAD
            </div>
          </div>

          {/* 7.4 kernel band with module sockets */}
          <div
            style={{
              width: 876,
              marginTop: 46,
              border: `2.5px solid ${EMBER}`,
              borderRadius: 16,
              backgroundColor: '#211A13',
              padding: '18px 24px 22px',
              boxSizing: 'border-box',
              opacity: bandIn,
            }}
          >
            <div style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 18, letterSpacing: 3, color: EMBER}}>
              LINUX 7.4 · KERNEL MODULES
            </div>
            <div style={{display: 'flex', gap: 16, justifyContent: 'space-between', marginTop: 16}}>
              <Socket at={cStart} frame={frame} icon={<DevIcon name="rust" size={64} />} label="binder.rs" tag="ON" tagColor={EMBER} />
              <Socket at={cAmd} frame={frame} icon={<DevIcon name="amd" size={64} />} label="amd hdmi 2.1" tag="ON" tagColor={EMBER} />
              <Socket at={cApple} frame={frame} icon={<DevIcon name="apple" size={64} />} label="apple m4" tag="EARLY" tagColor={COPPER} />
              <Socket
                at={cExt4}
                frame={frame}
                icon={
                  <span style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 34, color: '#EDEDED', border: '2.5px solid rgba(255,255,255,0.45)', borderRadius: 10, padding: '4px 14px'}}>
                    ext4
                  </span>
                }
                label="iomap path"
                tag="OPTIONAL"
                tagColor={MUTED}
              />
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
