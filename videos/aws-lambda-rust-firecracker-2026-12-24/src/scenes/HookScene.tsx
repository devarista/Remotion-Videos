import type {FC} from 'react';
import {Devices, Gauge} from '@phosphor-icons/react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {RustCrab} from '../../../../src/shared/components/RustCrab';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {countUp, enterAt, fmtNum, hit, riseStyle, wiggle} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * HOOK — "Lambda boots an isolated computer in 125 milliseconds, under
 * 5 MiB overhead."
 * Window `lambda boot`: header on "Lambda"; orange hero tile `125 ms`
 * counts up on "125"; memory tile `under 5 MiB` lands on "5" with a thin
 * bar. RustCrab (never the word "Rust") ties the Rust VMM. No frame-0
 * elements — everything waits for its word cue.
 */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();

  const cLambda = cue('hook', 0);
  const cIso = cue('hook', 3);
  const c125 = cue('hook', 6);
  const cUnder = cue('hook', 8);
  const cFive = cue('hook', 9);

  const shellIn = enterAt(frame, cLambda, 14);
  const headIn = enterAt(frame, cLambda, 12);
  const subIn = enterAt(frame, cIso, 11);
  const tileAIn = enterAt(frame, c125, 12);
  const count125 = countUp(frame, c125, 20, 125);
  const tileBIn = enterAt(frame, cUnder, 12);
  const fiveIn = enterAt(frame, cFive, 8);
  const crabWiggle = wiggle(frame, cIso, 7, 7, 0.85);

  const buddyHop = -6 * hit(frame, cFive + 1, 8, 0.55);

  return (
    <Layout beatIndex={0}>
      <SceneCard
        title="lambda boot"
        reveal={[
          {at: cLambda, bottom: 92},
          {at: c125, bottom: 300},
          {at: cUnder, bottom: 496},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
      >
        {/* 1 — header row */}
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
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              backgroundColor: COLORS.accent,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 8px 18px rgba(47,91,255,0.22)',
            }}
          >
            <Devices size={40} weight="fill" color="#FFFFFF" />
          </div>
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
              Lambda · isolated VM
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: headingFontFamily,
                fontSize: 25,
                fontWeight: 600,
                lineHeight: 1,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
                ...riseStyle(subIn, 8),
              }}
            >
              one private computer per function
            </div>
          </div>
          <div style={{display: 'flex', transform: `rotate(${crabWiggle}deg)`, transformOrigin: 'center center', flexShrink: 0}}>
            <RustCrab size={64} />
          </div>
        </div>

        {/* 2 — orange hero tile: 125 ms */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 106,
            width: 782,
            height: 194,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FFF1EB',
            border: '2px solid rgba(232,69,28,0.30)',
            padding: '18px 24px',
            overflow: 'hidden',
            ...riseStyle(tileAIn, 16),
          }}
        >
          <div
            style={{
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 1.2,
              lineHeight: 1,
              color: COLORS.rust,
            }}
          >
            BOOT TIME
          </div>
          <div
            style={{
              marginTop: 10,
              fontFamily: headingFontFamily,
              fontSize: 96,
              fontWeight: 700,
              letterSpacing: '-0.05em',
              lineHeight: 0.95,
              color: COLORS.rust,
              whiteSpace: 'nowrap',
            }}
          >
            {fmtNum(count125, 0)} ms
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: headingFontFamily,
              fontSize: 27,
              fontWeight: 600,
              lineHeight: 1.05,
              color: COLORS.secondary,
              whiteSpace: 'nowrap',
            }}
          >
            to your code, isolated
          </div>
        </div>

        {/* 3 — memory tile: under 5 MiB */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 314,
            width: 782,
            height: 182,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '18px 24px',
            overflow: 'hidden',
            ...riseStyle(tileBIn, 16),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <Gauge size={34} weight="fill" color={COLORS.accent} />
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1.2,
                lineHeight: 1,
                color: COLORS.secondary,
              }}
            >
              MEMORY OVERHEAD
            </div>
          </div>
          <div
            style={{
              marginTop: 12,
              display: 'flex',
              alignItems: 'baseline',
              gap: 12,
              opacity: fiveIn,
              transform: `translateY(${(1 - fiveIn) * 10}px)`,
            }}
          >
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 72,
                fontWeight: 700,
                letterSpacing: '-0.04em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              under 5 MiB
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 27,
                fontWeight: 600,
                lineHeight: 1.05,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              per microVM
            </span>
          </div>
          {/* thin memory bar (visual weight only, no fake scale) */}
          <div
            style={{
              marginTop: 14,
              height: 14,
              borderRadius: 7,
              backgroundColor: '#ECE9E1',
              overflow: 'hidden',
              width: 520,
            }}
          >
            <div style={{height: '100%', width: '6%', backgroundColor: COLORS.rust, borderRadius: 7}} />
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
