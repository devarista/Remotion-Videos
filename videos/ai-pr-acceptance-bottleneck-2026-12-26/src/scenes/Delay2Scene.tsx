import type {FC} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  countUp,
  easeProgress,
  enterAt,
  fmtNum,
  riseStyle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {GlassPrCard} from './GlassPrCard';

const INK = '#EAF0FF';
const MUTED = '#8FA3C8';
const GREEN = '#2BD47E';
const RED = '#FF5A5A';

/**
 * DELAY 2 — new dark cinematic format. Bar race
 * on the dark canvas: manual green 84.4% first, AI red 32.7% second, then
 * the mini glass card visibly grows wider on "larger" beside the 2.6x chip.
 */
export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cAcross = cue('delay2', 0);
  const c844 = cue('delay2', 5);
  const cManual = cue('delay2', 7);
  const cAi = cue('delay2', 12);
  const c327 = cue('delay2', 15);
  const c26 = cue('delay2', 20);
  const cLarger = cue('delay2', 22);

  const titleIn = enterAt(frame, cAcross, 12);
  const manualHeadIn = enterAt(frame, c844, 12);
  const aiHeadIn = enterAt(frame, cAi, 12);
  const chipIn = enterAt(frame, c26, 12);
  const cardIn = enterAt(frame, c26, 14);

  const manualVal = countUp(frame, c844, Math.round(0.7 * fps), 84.4);
  const manualBar = easeProgress(frame, cManual, 27);
  const aiVal = countUp(frame, c327, Math.round(0.7 * fps), 32.7);
  const aiBar = easeProgress(frame, cAi, Math.round(0.9 * fps));

  const growP = easeProgress(frame, cLarger, Math.round(0.6 * fps));
  const cardW = Math.round(340 + (480 - 340) * growP);

  return (
    <AbsoluteFill style={{backgroundColor: 'transparent'}}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 1450,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{width: 640}}>
          <div
            style={{
              ...riseStyle(titleIn, 14),
              fontFamily: monoFontFamily,
              fontWeight: 700,
              fontSize: 24,
              letterSpacing: 3,
              color: MUTED,
              whiteSpace: 'nowrap',
            }}
          >
            MERGED WITHIN 30 DAYS
          </div>

          {/* manual bar */}
          <div style={{marginTop: 30}}>
            <div
              style={{
                ...riseStyle(manualHeadIn, 16),
                display: 'flex',
                alignItems: 'baseline',
              }}
            >
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontWeight: 700,
                  fontSize: 34,
                  color: INK,
                  whiteSpace: 'nowrap',
                }}
              >
                Manual PRs
              </span>
              <span
                style={{
                  marginLeft: 'auto',
                  fontFamily: headingFontFamily,
                  fontWeight: 700,
                  fontSize: 54,
                  lineHeight: '54px',
                  color: GREEN,
                  fontVariantNumeric: 'tabular-nums',
                  whiteSpace: 'nowrap',
                }}
              >
                {`${fmtNum(manualVal, 1)}%`}
              </span>
            </div>
            <div
              style={{
                marginTop: 12,
                width: 640,
                height: 44,
                borderRadius: 12,
                backgroundColor: 'rgba(255,255,255,0.08)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 12,
                  backgroundColor: GREEN,
                  transform: `scaleX(${manualBar * 0.844})`,
                  transformOrigin: 'left center',
                }}
              />
            </div>
          </div>

          {/* AI bar */}
          <div style={{marginTop: 34}}>
            <div
              style={{
                ...riseStyle(aiHeadIn, 16),
                display: 'flex',
                alignItems: 'baseline',
              }}
            >
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontWeight: 700,
                  fontSize: 34,
                  color: INK,
                  whiteSpace: 'nowrap',
                }}
              >
                AI PRs
              </span>
              <span
                style={{
                  marginLeft: 'auto',
                  fontFamily: headingFontFamily,
                  fontWeight: 700,
                  fontSize: 54,
                  lineHeight: '54px',
                  color: RED,
                  fontVariantNumeric: 'tabular-nums',
                  whiteSpace: 'nowrap',
                }}
              >
                {`${fmtNum(aiVal, 1)}%`}
              </span>
            </div>
            <div
              style={{
                marginTop: 12,
                width: 640,
                height: 44,
                borderRadius: 12,
                backgroundColor: 'rgba(255,255,255,0.08)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 12,
                  backgroundColor: RED,
                  transform: `scaleX(${aiBar * 0.327})`,
                  transformOrigin: 'left center',
                }}
              />
            </div>
          </div>
        </div>

        {/* bottom row: growing mini card + 2.6x chip */}
        <div
          style={{
            marginTop: 52,
            display: 'flex',
            alignItems: 'center',
            gap: 28,
            height: 216,
          }}
        >
          <div
            style={{
              ...riseStyle(cardIn, 18),
              width: cardW,
              height: Math.round((252 * cardW) / 560),
            }}
          >
            <GlassPrCard diffProgress={1} owner="none" state="open" width={cardW} />
          </div>
          <span
            style={{
              ...riseStyle(chipIn, 16),
              display: 'flex',
              fontFamily: monoFontFamily,
              fontWeight: 700,
              fontSize: 28,
              letterSpacing: 1,
              color: RED,
              backgroundColor: 'rgba(255,90,90,0.16)',
              border: '1.5px solid rgba(255,90,90,0.5)',
              borderRadius: 999,
              padding: '10px 22px',
              whiteSpace: 'nowrap',
            }}
          >
            ~2.6× LARGER
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
