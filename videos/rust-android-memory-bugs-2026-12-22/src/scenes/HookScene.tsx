import type {FC} from 'react';
import {ArrowDown, Bug, X} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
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
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * HOOK — "Google didn't rewrite Android. Its memory-bug rate still fell
 * over 1,000-fold."
 * Window `android memory safety`: header enters on "Google"; the red myth
 * strip `rewrite Android` enters on "didn't", its red ✗ pops on "rewrite",
 * blue `didn't happen` chip on "Android"; after the pause the orange hero card
 * enters on "Its" and the 1,000-fold counter rolls on "1,000-fold" with a crab
 * wiggle + buddy hop. Stacked rows so the card grows on every cue with no
 * reserved empty space. No WrongStamp.
 */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cGoogle = cue('hook', 0);
  const cDidnt = cue('hook', 1);
  const cRewrite = cue('hook', 2);
  const cAndroid = cue('hook', 3);
  const cIts = cue('hook', 4);
  const cMem = cue('hook', 5);
  const cRate = cue('hook', 6);
  const cThousand = cue('hook', 10);

  const shellIn = enterAt(frame, cGoogle, 14);
  const headIn = enterAt(frame, cGoogle, 12);
  const mythIn = enterAt(frame, cDidnt, 12);
  const crossPop = springPop(frame, fps, cRewrite, 11, 235, 0.62);
  const crossPulse = hit(frame, cRewrite + 1, 8, 0.55);
  const noRewriteIn = enterAt(frame, cAndroid, 11);
  const heroIn = enterAt(frame, cIts, 12);
  const kickerIn = enterAt(frame, cMem, 10);
  const footIn = enterAt(frame, cRate, 10);
  const numberIn = enterAt(frame, cThousand, 8);
  const count = countUp(frame, cThousand, 20, 1000);
  const arrowPop = springPop(frame, fps, cThousand, 11, 235, 0.65);
  const crabWiggle = wiggle(frame, cMem, 7, 7, 0.85);

  const buddyHop = -7 * hit(frame, cRewrite + 1, 8, 0.55) - 6 * hit(frame, cThousand + 1, 8, 0.55);
  const buddyTilt = wiggle(frame, cRewrite, 6, 9, 0.85);

  return (
    <Layout beatIndex={0}>
      <SceneCard
        title="android memory safety"
        reveal={[
          {at: cGoogle, bottom: 92},
          {at: cDidnt, bottom: 234},
          {at: cIts, bottom: 486},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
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
            <Bug size={40} weight="fill" color="#FFFFFF" />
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
              Android · memory safety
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
              }}
            >
              Google Security Blog · Nov 13, 2025
            </div>
          </div>
          <div
            style={{
              ...riseStyle(noRewriteIn, 10),
              padding: '11px 18px',
              borderRadius: 999,
              backgroundColor: COLORS.accentSoft,
              border: '1.5px solid rgba(47,91,255,0.30)',
              fontFamily: headingFontFamily,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: '0.02em',
              color: COLORS.accent,
              whiteSpace: 'nowrap',
            }}
          >
            NO REWRITE
          </div>
        </div>

        {/* 2 — red myth strip */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 106,
            width: 782,
            height: 128,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: COLORS.errorSoft,
            border: '2px solid rgba(239,68,68,0.34)',
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            overflow: 'hidden',
            ...riseStyle(mythIn, 16),
          }}
        >
          <div
            style={{
              width: 62,
              height: 62,
              borderRadius: 31,
              backgroundColor: COLORS.error,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              transform: `scale(${0.7 + 0.3 * crossPop + 0.06 * crossPulse})`,
              transformOrigin: 'center center',
              boxShadow: '0 8px 18px rgba(239,68,68,0.28)',
            }}
          >
            <X size={36} weight="bold" color="#FFFFFF" />
          </div>
          <div style={{minWidth: 0, flex: 1}}>
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 700,
                letterSpacing: 1.4,
                color: COLORS.error,
                lineHeight: 1,
              }}
            >
              THE MYTH
            </div>
            <div
              style={{
                marginTop: 7,
                fontFamily: headingFontFamily,
                fontSize: 46,
                fontWeight: 700,
                letterSpacing: '-0.035em',
                lineHeight: 1,
                color: COLORS.error,
                whiteSpace: 'nowrap',
              }}
            >
              rewrite Android
            </div>
          </div>
          <div
            style={{
              ...riseStyle(noRewriteIn, 10),
              padding: '10px 17px',
              borderRadius: 999,
              backgroundColor: '#FFFFFF',
              border: '1.5px solid rgba(47,91,255,0.30)',
              fontFamily: headingFontFamily,
              fontSize: 26,
              fontWeight: 700,
              color: COLORS.accent,
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            didn't happen
          </div>
        </div>

        {/* 3 — orange hero card */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 250,
            width: 782,
            height: 236,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FFF1EB',
            border: '2px solid rgba(232,69,28,0.30)',
            padding: '18px 24px',
            overflow: 'hidden',
            ...riseStyle(heroIn, 16),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <div
              style={{
                ...riseStyle(kickerIn, 8),
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1.2,
                color: COLORS.rust,
                lineHeight: 1,
              }}
            >
              MEMORY-BUG RATE
            </div>
            <div
              style={{
                display: 'flex',
                transform: `rotate(${crabWiggle}deg)`,
                transformOrigin: 'center center',
              }}
            >
              <DevIcon name="rust" size={56} />
            </div>
          </div>
          <div
            style={{
              marginTop: 8,
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              opacity: numberIn,
              transform: `translateY(${(1 - numberIn) * 12}px)`,
            }}
          >
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 86,
                fontWeight: 700,
                letterSpacing: '-0.05em',
                lineHeight: 0.95,
                color: COLORS.rust,
                whiteSpace: 'nowrap',
              }}
            >
              {fmtInt(count)}-fold
            </span>
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 29,
                backgroundColor: COLORS.rust,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                transform: `scale(${0.72 + 0.28 * arrowPop})`,
                boxShadow: '0 6px 14px rgba(232,69,28,0.25)',
              }}
            >
              <ArrowDown size={34} weight="bold" color="#FFFFFF" />
            </div>
          </div>
          <div
            style={{
              marginTop: 10,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              ...riseStyle(footIn, 8),
            }}
          >
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 29,
                fontWeight: 600,
                lineHeight: 1,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              still fell
            </span>
            <span style={{width: 7, height: 7, borderRadius: 4, backgroundColor: COLORS.rust, opacity: 0.5}} />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 27,
                fontWeight: 600,
                lineHeight: 1,
                color: COLORS.rust,
                whiteSpace: 'nowrap',
              }}
            >
              lower density per million lines
            </span>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
