import type {FC} from 'react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {countUp, enterAt, fmtInt, hit, riseStyle} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * REHOOK — "Over 15 trillion Lambda invocations a month run this way."
 * Window `15 trillion+ / every month`: macro numeral rolls on "15" with a
 * dot stream. Ink card, rust macro number. No inner progress bar.
 */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();

  const cOver = cue('rehook', 0);
  const c15 = cue('rehook', 1);
  const cMonth = cue('rehook', 6);

  const shellIn = enterAt(frame, cOver, 14);
  const kickIn = enterAt(frame, cOver, 11);
  const count15 = countUp(frame, c15, 20, 15);
  const subIn = enterAt(frame, cMonth, 11);

  const buddyHop = -6 * hit(frame, c15 + 1, 8, 0.55);

  // deterministic invocation dots (no random)
  const dots = Array.from({length: 36}, (_, i) => ({
    x: 30 + ((i * 97) % 720),
    y: 300 + ((i * 53) % 130),
    d: (i * 7) % 18,
    s: 6 + (i % 3) * 2,
  }));

  return (
    <Layout beatIndex={3}>
      <SceneCard
        title="15 trillion+ / every month"
        reveal={[
          {at: cOver, bottom: 200},
          {at: c15, bottom: 470},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
      >
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 452,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: COLORS.ink,
            border: '2px solid #232733',
            overflow: 'hidden',
          }}
        >
          {/* invocation dots */}
          {dots.map((d, i) => {
            const on = enterAt(frame, c15 + d.d, 8);
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: d.x,
                  top: d.y,
                  width: d.s,
                  height: d.s,
                  borderRadius: d.s / 2,
                  backgroundColor: COLORS.rustBright,
                  opacity: on * 0.85,
                  transform: `translateX(${on * 14 - 7}px)`,
                }}
              />
            );
          })}
          <div style={{position: 'absolute', left: 28, top: 26}}>
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1.2,
                lineHeight: 1,
                color: COLORS.rustBright,
                ...riseStyle(kickIn, 10),
              }}
            >
              EVERY MONTH ON LAMBDA
            </div>
            <div
              style={{
                marginTop: 14,
                fontFamily: headingFontFamily,
                fontSize: 150,
                fontWeight: 700,
                letterSpacing: '-0.05em',
                lineHeight: 0.92,
                color: '#FFFFFF',
                whiteSpace: 'nowrap',
              }}
            >
              {fmtInt(count15)}T+
            </div>
            <div
              style={{
                marginTop: 14,
                fontFamily: headingFontFamily,
                fontSize: 34,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
                color: '#FFFFFF',
                whiteSpace: 'nowrap',
                ...riseStyle(subIn, 10),
              }}
            >
              invocations run this way
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: headingFontFamily,
                fontSize: 26,
                fontWeight: 600,
                lineHeight: 1.1,
                color: '#9AA3B2',
                whiteSpace: 'nowrap',
                ...riseStyle(subIn, 10),
              }}
            >
              in Firecracker microVMs
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
