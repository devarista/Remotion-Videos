import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {countUp, easeProgress, enterAt, riseStyle} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
import {cue} from '../cues';

const EMBER = '#FF8A3D';
const CORAL = '#EA868E';
const COPPER = '#C9855B';
const MUTED = '#A3A3A3';

/**
 * REHOOK — statement beat over the aged binder.c chip itself (full-frame,
 * no card): pinned chip with corner cracks and a 2009 date plate, giant
 * kinetic "17 YEARS?" above, 18-tick rail filling on "now". 30 fps.
 */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();
  const beatDuration = BEATS[3].durationInFrames;
  const c17 = cue('rehook', 2);
  const cWhy = cue('rehook', 4);
  const cNow = cue('rehook', 7);

  const cameraScale = 1.02 + 0.05 * easeProgress(frame, 0, beatDuration);
  const cameraBlur = 10 * (1 - enterAt(frame, 0, 10));

  const years = countUp(frame, c17, 20, 17);
  const in17 = enterAt(frame, c17, 12);
  const whyIn = enterAt(frame, cWhy, 12);
  const pulse = 1 + 0.1 * Math.sin(Math.max(0, frame - cWhy) / 7) * enterAt(frame, cWhy, 10);
  const chipIn = enterAt(frame, c17 + 8, 14);
  const bobY = Math.sin(frame / 16) * 5;

  const pinsTop = [24, 84, 144, 204, 264, 324, 384, 444];
  const pinsSide = [24, 66, 108];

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
            paddingTop: 600,
            boxSizing: 'border-box',
          }}
        >
          <div style={{display: 'flex', alignItems: 'baseline', gap: 28, opacity: in17}}>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 190,
                lineHeight: '190px',
                color: EMBER,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {years}
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 76,
                lineHeight: '76px',
                color: '#EDEDED',
                letterSpacing: 2,
              }}
            >
              YEARS
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 130,
                lineHeight: '130px',
                color: EMBER,
                opacity: whyIn,
                transform: `scale(${pulse})`,
                display: 'inline-block',
              }}
            >
              ?
            </span>
          </div>

          <div
            style={{
              fontFamily: monoFontFamily,
              fontWeight: 700,
              fontSize: 26,
              letterSpacing: 5,
              color: MUTED,
              marginTop: 14,
              opacity: enterAt(frame, cWhy, 12),
              whiteSpace: 'nowrap',
            }}
          >
            WHY REPLACE IT NOW?
          </div>

          {/* aged binder.c chip */}
          <div
            style={{
              ...riseStyle(chipIn, 26),
              position: 'relative',
              width: 500,
              height: 176,
              marginTop: 52,
              transform: `${riseStyle(chipIn, 26).transform} translateY(${bobY}px)`,
            }}
          >
            {pinsTop.map((x) => (
              <span key={`t${x}`} style={{position: 'absolute', left: x, top: -14, width: 18, height: 16, backgroundColor: '#3A3A40', borderRadius: 3}} />
            ))}
            {pinsTop.map((x) => (
              <span key={`b${x}`} style={{position: 'absolute', left: x, bottom: -14, width: 18, height: 16, backgroundColor: '#3A3A40', borderRadius: 3}} />
            ))}
            {pinsSide.map((y) => (
              <span key={`l${y}`} style={{position: 'absolute', left: -14, top: y, width: 16, height: 18, backgroundColor: '#3A3A40', borderRadius: 3}} />
            ))}
            {pinsSide.map((y) => (
              <span key={`r${y}`} style={{position: 'absolute', right: -14, top: y, width: 16, height: 18, backgroundColor: '#3A3A40', borderRadius: 3}} />
            ))}
            <div
              style={{
                width: 500,
                height: 176,
                borderRadius: 18,
                backgroundColor: '#1E1E1E',
                border: `3px solid ${COPPER}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 16,
                boxSizing: 'border-box',
              }}
            >
              <DevIcon name="c" size={72} />
              <span style={{fontFamily: monoFontFamily, fontWeight: 700, fontSize: 34, color: COPPER}}>binder.c</span>
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontWeight: 700,
                  fontSize: 20,
                  letterSpacing: 2,
                  color: '#121212',
                  backgroundColor: COPPER,
                  borderRadius: 8,
                  padding: '5px 12px',
                }}
              >
                2009
              </span>
            </div>
            <svg viewBox="0 0 500 176" width={500} height={176} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
              <polyline points="16,18 52,38 76,30" fill="none" stroke={COPPER} strokeWidth={3} opacity={0.8} />
              <polyline points="440,140 466,158 488,150" fill="none" stroke={COPPER} strokeWidth={3} opacity={0.8} />
              <polyline points="240,168 262,146 284,154" fill="none" stroke={COPPER} strokeWidth={3} opacity={0.8} />
              <polyline points="484,24 462,44" fill="none" stroke={COPPER} strokeWidth={3} opacity={0.8} />
            </svg>
          </div>

          <div style={{display: 'flex', gap: 8, width: 700, marginTop: 56}}>
            {Array.from({length: 18}, (_, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: 12,
                  borderRadius: 99,
                  backgroundColor: i === 17 ? EMBER : CORAL,
                  opacity: enterAt(frame, cNow + i * 3, 8),
                }}
              />
            ))}
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              width: 700,
              marginTop: 14,
              opacity: enterAt(frame, cNow + 56, 12),
            }}
          >
            <span style={{fontFamily: monoFontFamily, fontSize: 20, letterSpacing: 2, color: MUTED}}>2009</span>
            <span style={{fontFamily: monoFontFamily, fontSize: 20, letterSpacing: 2, color: EMBER}}>2026</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
