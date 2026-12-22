import type {FC} from 'react';
import {ArrowClockwise, ClockCountdown} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard, ToneBadge} from '../../../../src/shared/components/SceneKit';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  countUp,
  enterAt,
  fmtInt,
  hit,
  riseStyle,
  springPop,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * REHOOK — "Rust ships faster, with 20% fewer revisions and 25% less review
 * time than C++."
 * Window `rust change velocity`: header enters on "Rust"; revision row enters
 * on "faster" with its 20% counter on "20%"; review-time row enters on "and"
 * with its 25% counter settling just after "25%"; blue `vs C++` tag pops on
 * "C++". Green = improvement, blue = neutral UI. No red.
 */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cRust = cue('rehook', 0);
  const cFaster = cue('rehook', 2);
  const c20 = cue('rehook', 4);
  const cAnd = cue('rehook', 7);
  const c25 = cue('rehook', 8);
  const cCpp = cue('rehook', 13);

  const shellIn = enterAt(frame, cRust, 14);
  const headIn = enterAt(frame, cRust, 12);
  const row1In = enterAt(frame, cFaster, 12);
  const val1In = enterAt(frame, c20, 8);
  const count1 = countUp(frame, c20, 18, 20);
  const row2In = enterAt(frame, cAnd, 12);
  const count2Start = Math.max(c25, cAnd + 8);
  const val2In = enterAt(frame, count2Start, 8);
  const count2 = countUp(frame, count2Start, 18, 25);
  const tagPop = springPop(frame, fps, cCpp, 11, 235, 0.65);
  const tagPulse = hit(frame, cCpp + 1, 8, 0.55);

  const buddyHop =
    -6 * hit(frame, c20 + 2, 8, 0.55) -
    6 * hit(frame, count2Start + 2, 8, 0.55) -
    5 * hit(frame, cCpp + 1, 8, 0.55);

  return (
    <Layout beatIndex={3}>
      <SceneCard
        title="change velocity"
        reveal={[
          {at: cRust, bottom: 92},
          {at: cFaster, bottom: 258},
          {at: cAnd, bottom: 426},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
      >
        {/* 1 — header */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 74,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            ...riseStyle(headIn, 14),
          }}
        >
          <DevIcon name="rust" size={68} />
          <div style={{minWidth: 0, flex: 1}}>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 40,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              change velocity
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 500,
                lineHeight: 1,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              first-party Android platform changes
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 14px 8px 10px',
              borderRadius: 999,
              backgroundColor: COLORS.accentSoft,
              border: '1.5px solid rgba(47,91,255,0.30)',
              fontFamily: headingFontFamily,
              fontSize: 25,
              fontWeight: 700,
              lineHeight: 1,
              color: COLORS.accent,
              whiteSpace: 'nowrap',
              opacity: enterAt(frame, cCpp, 8),
              transform: `scale(${0.8 + 0.2 * tagPop + 0.04 * tagPulse})`,
              transformOrigin: 'right center',
            }}
          >
            <span>vs</span>
            <DevIcon name="c" size={30} />
          </div>
        </div>

        {/* 2 — revision metric */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 106,
            width: 782,
            height: 152,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            overflow: 'hidden',
            ...riseStyle(row1In, 16),
          }}
        >
          <ToneBadge icon={ArrowClockwise} tone="green" size={68} />
          <div style={{minWidth: 0, flex: 1}}>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 36,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              fewer revisions
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 600,
                lineHeight: 1,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              same-size, comparable changes
            </div>
          </div>
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 82,
              fontWeight: 700,
              letterSpacing: '-0.05em',
              lineHeight: 1,
              color: '#0E8A54',
              whiteSpace: 'nowrap',
              opacity: val1In,
              transform: `translateY(${(1 - val1In) * 12}px)`,
            }}
          >
            {fmtInt(count1)}%
          </div>
        </div>

        {/* 3 — review-time metric */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 274,
            width: 782,
            height: 152,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            overflow: 'hidden',
            ...riseStyle(row2In, 16),
          }}
        >
          <ToneBadge icon={ClockCountdown} tone="green" size={68} />
          <div style={{minWidth: 0, flex: 1}}>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 36,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              less review time
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 600,
                lineHeight: 1,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              time spent in code review
            </div>
          </div>
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 82,
              fontWeight: 700,
              letterSpacing: '-0.05em',
              lineHeight: 1,
              color: '#0E8A54',
              whiteSpace: 'nowrap',
              opacity: val2In,
              transform: `translateY(${(1 - val2In) * 12}px)`,
            }}
          >
            {fmtInt(count2)}%
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
