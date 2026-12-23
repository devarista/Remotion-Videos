import type {FC} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  countUp,
  enterAt,
  hit,
  ping,
  riseStyle,
  springPop,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * REHOOK — "And at low effort, Opus scores 59 — identical to Sonnet at max."
 * Two score cards with effort chips; the big red "=" pops on "identical".
 */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cAnd = cue('rehook', 0);
  const cLow = cue('rehook', 2);
  const cScore59 = cue('rehook', 6);
  const cIdentical = cue('rehook', 8);
  const cSonnet = cue('rehook', 10);
  const cMax = cue('rehook', 12);

  const shellIn = enterAt(frame, cAnd, 14);
  const opusIn = enterAt(frame, cAnd, 12);
  const lowPop = springPop(frame, fps, cLow, 12, 230, 0.6);
  const opus59 = countUp(frame, cScore59, 18, 59);
  const opusPing = Math.max(0, ping(frame, cScore59, 5, 0.8));
  const eqPop = springPop(frame, fps, cIdentical, 11, 240, 0.6);
  const eqPing = Math.max(0, ping(frame, cIdentical, 5, 0.8));
  const sonnetIn = enterAt(frame, cSonnet, 12);
  const sonnetPop = springPop(frame, fps, cSonnet, 12, 220, 0.6);
  const maxPop = springPop(frame, fps, cMax, 12, 230, 0.6);
  const sonnet59 = countUp(frame, cMax, 18, 59);

  const buddyHop =
    -5 * hit(frame, cIdentical + 2, 8, 0.55) - 5 * hit(frame, cMax + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cIdentical, 7, 8, 0.85);

  const effortChip = (label: string, pop: number, at: number, red: boolean) =>
    frame >= at ? (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          height: 46,
          padding: '0 18px',
          borderRadius: 999,
          backgroundColor: red ? COLORS.error : COLORS.accent,
          color: '#FFFFFF',
          fontFamily: monoFontFamily,
          fontSize: 25,
          fontWeight: 700,
          letterSpacing: 1,
          lineHeight: 1,
          opacity: Math.min(1, pop * 2.4),
          transform: `scale(${0.75 + 0.25 * pop})`,
        }}
      >
        {label}
      </span>
    ) : null;

  return (
    <Layout beatIndex={3}>
      <SceneCard
        title="same score"
        reveal={[
          {at: cAnd, bottom: 330},
          {at: cIdentical, bottom: 420},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        <div style={{position: 'absolute', left: 20, top: 20, width: 786, height: 300}}>
          {/* OPUS (low) = 59 */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 384,
              height: 300,
              borderRadius: 26,
              backgroundColor: '#FFF1EB',
              border: '2px solid rgba(232,69,28,0.32)',
              boxSizing: 'border-box',
              padding: '22px 24px',
              ...riseStyle(opusIn, 22),
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <div>
                <div
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 28,
                    fontWeight: 700,
                    letterSpacing: 1.6,
                    color: COLORS.ink,
                  }}
                >
                  OPUS
                </div>
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: monoFontFamily,
                    fontSize: 23,
                    fontWeight: 600,
                    color: COLORS.secondary,
                  }}
                >
                  effort
                </div>
              </div>
              <span style={{marginLeft: 'auto'}}>
                {effortChip('LOW', lowPop, cLow, true)}
              </span>
            </div>
            <div
              style={{
                marginTop: 34,
                fontFamily: headingFontFamily,
                fontSize: 150,
                fontWeight: 700,
                letterSpacing: '-0.04em',
                lineHeight: 0.95,
                color: COLORS.rust,
                opacity: frame >= cScore59 ? 1 : 0,
                transform: `scale(${1 + 0.035 * opusPing})`,
                transformOrigin: 'left bottom',
                whiteSpace: 'nowrap',
              }}
            >
              {Math.round(opus59)}
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: headingFontFamily,
                fontSize: 27,
                fontWeight: 600,
                color: COLORS.ink,
                opacity: frame >= cScore59 ? 1 : 0,
              }}
            >
              Intelligence Index
            </div>
          </div>

          {/* SONNET (max) = 59 */}
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              width: 384,
              height: 300,
              borderRadius: 26,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.28)',
              boxSizing: 'border-box',
              padding: '22px 24px',
              opacity: sonnetIn,
              transform: `translateY(${(1 - sonnetIn) * 22}px) scale(${0.94 + 0.06 * sonnetPop})`,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <div>
                <div
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 28,
                    fontWeight: 700,
                    letterSpacing: 1.6,
                    color: COLORS.ink,
                  }}
                >
                  SONNET
                </div>
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: monoFontFamily,
                    fontSize: 23,
                    fontWeight: 600,
                    color: COLORS.secondary,
                  }}
                >
                  effort
                </div>
              </div>
              <span style={{marginLeft: 'auto'}}>
                {effortChip('MAX', maxPop, cMax, false)}
              </span>
            </div>
            <div
              style={{
                marginTop: 34,
                fontFamily: headingFontFamily,
                fontSize: 150,
                fontWeight: 700,
                letterSpacing: '-0.04em',
                lineHeight: 0.95,
                color: COLORS.accent,
                opacity: frame >= cMax ? 1 : 0,
                whiteSpace: 'nowrap',
              }}
            >
              {Math.round(Math.max(0, sonnet59))}
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: headingFontFamily,
                fontSize: 27,
                fontWeight: 600,
                color: COLORS.ink,
                opacity: frame >= cMax ? 1 : 0,
              }}
            >
              Intelligence Index
            </div>
          </div>

          {/* Red "=" on "identical" */}
          {frame >= cIdentical ? (
            <div
              style={{
                position: 'absolute',
                left: 393 - 44,
                top: 116,
                width: 88,
                height: 88,
                borderRadius: 44,
                backgroundColor: COLORS.error,
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: headingFontFamily,
                fontSize: 54,
                fontWeight: 700,
                lineHeight: 1,
                opacity: Math.min(1, eqPop * 2.4),
                transform: `scale(${0.7 + 0.3 * eqPop + 0.05 * eqPing})`,
                boxShadow: '0 10px 24px rgba(239,68,68,0.35)',
                zIndex: 4,
              }}
            >
              =
            </div>
          ) : null}
        </div>

        {/* Bottom strip — identical verdict on "max" */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 340,
            width: 786,
            height: 60,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: frame >= cMax ? Math.min(1, maxPop * 2.4) : 0,
            transform: `scale(${0.85 + 0.15 * maxPop})`,
          }}
        >
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 36,
              fontWeight: 700,
              color: '#D92D2D',
              whiteSpace: 'nowrap',
            }}
          >
            Identical score. Half the price.
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
