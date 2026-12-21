import type {FC} from 'react';
import {
  CheckCircle,
  Cpu,
  Prohibit,
  SealWarning,
} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  enterAt,
  hit,
  riseStyle,
  springPop,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {DoomBadge, LinuxBadge, MathChip} from '../illustrations';

/**
 * PAYOFF — "Linux and Doom ran on math. But it's a research preview, tested
 * on server chips, not for production."
 * Blue recap strip → repo README warning label (RESEARCH PREVIEW heading,
 * blue tested-on-server-chips tag) → red NOT FOR PRODUCTION banner slam.
 * Blue = neutral facts; red = the production warning only.
 */
export const PayoffScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cLinux = cue('payoff', 0); // "Linux"
  const cDoom = cue('payoff', 2); // "Doom"
  const cRan = cue('payoff', 3); // "ran"
  const cOn = cue('payoff', 4); // "on"
  const cMath = cue('payoff', 5); // "math"
  const cBut = cue('payoff', 6); // "But"
  const cResearch = cue('payoff', 9); // "research"
  const cPreview = cue('payoff', 10); // "preview"
  const cTested = cue('payoff', 11); // "tested"
  const cOn2 = cue('payoff', 12); // "on"
  const cChips = cue('payoff', 14); // "chips"
  const cProduction = cue('payoff', 17); // "production"

  const shellIn = enterAt(frame, cLinux, 14);
  const recapIn = enterAt(frame, cLinux, 12);
  const linuxPop = springPop(frame, fps, cLinux + 1, 11, 235, 0.65);
  const doomPop = springPop(frame, fps, cDoom + 1, 11, 235, 0.65);
  const ranIn = enterAt(frame, cRan, 10);
  const mathPop = springPop(frame, fps, cMath, 11, 235, 0.65);
  const mathHit = hit(frame, cMath + 1, 8, 0.55);
  const chipIn = enterAt(frame, cOn, 10);

  const labelIn = enterAt(frame, cBut, 12);
  const kickerIn = enterAt(frame, cBut + 2, 10);
  const researchIn = enterAt(frame, cResearch, 11);
  const researchPop = hit(frame, cResearch + 1, 8, 0.55);
  const previewPop = springPop(frame, fps, cPreview, 11, 235, 0.65);
  const testedIn = enterAt(frame, cTested, 11);
  const serverPop = springPop(frame, fps, cChips, 11, 235, 0.65);
  const chipsHit = hit(frame, cChips + 1, 8, 0.55);

  const bannerShown = frame >= cProduction;
  const bannerPop = springPop(frame, fps, cProduction, 10, 240, 0.7);
  const bannerScale = 1.15 - 0.15 * bannerPop;

  const buddyHop = -6 * hit(frame, cProduction + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cProduction, 5, 8, 0.85);

  return (
    <Layout beatIndex={5}>
      <SceneCard
        title="the fine print"
        reveal={[
          {at: cLinux, bottom: 130},
          {at: cBut, bottom: 402},
          {at: cProduction, bottom: 500},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — recap strip: ran on math */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 112,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.30)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 16px',
            gap: 14,
            ...riseStyle(recapIn, 16),
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              opacity: chipIn,
              transform: `scale(${0.8 + 0.2 * mathPop})`,
            }}
          >
            <MathChip size={70} mathProgress={1} glow={0.8} />
          </div>
          <div style={{minWidth: 0}}>
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 21,
                fontWeight: 700,
                letterSpacing: 1.4,
                lineHeight: 1,
                color: COLORS.accent,
                opacity: ranIn,
              }}
            >
              REAL LINUX + DOOM
            </div>
            <div
              style={{
                marginTop: 8,
                display: 'flex',
                alignItems: 'center',
                gap: 9,
                fontFamily: headingFontFamily,
                fontSize: 38,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
                opacity: ranIn,
                transform: `translateY(${(1 - ranIn) * 10}px)`,
              }}
            >
              <span>ran on</span>
              <span
                style={{
                  color: COLORS.accent,
                  display: 'inline-block',
                  transform: `scale(${1 + 0.07 * mathHit})`,
                  transformOrigin: 'left center',
                }}
              >
                math
              </span>
            </div>
          </div>
          {/* proof pills */}
          <div
            style={{
              marginLeft: 'auto',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                height: 58,
                padding: '0 12px 0 7px',
                borderRadius: 16,
                backgroundColor: '#FFFFFF',
                border: '2px solid rgba(47,91,255,0.28)',
                opacity: frame >= cLinux ? 1 : 0,
                transform: `scale(${0.78 + 0.22 * linuxPop})`,
              }}
            >
              <LinuxBadge size={44} />
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 27,
                  fontWeight: 700,
                  letterSpacing: '-0.015em',
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                Linux
              </span>
              <CheckCircle size={24} weight="fill" color={COLORS.accent} />
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                height: 58,
                padding: '0 12px 0 7px',
                borderRadius: 16,
                backgroundColor: '#FFFFFF',
                border: '2px solid rgba(232,69,28,0.30)',
                opacity: frame >= cDoom ? 1 : 0,
                transform: `scale(${0.78 + 0.22 * doomPop})`,
              }}
            >
              <DoomBadge size={44} />
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 27,
                  fontWeight: 700,
                  letterSpacing: '-0.015em',
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                Doom
              </span>
              <CheckCircle size={24} weight="fill" color={COLORS.accent} />
            </div>
          </div>
        </div>

        {/* 2 — README warning label */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 146,
            width: 782,
            height: 256,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            ...riseStyle(labelIn, 18),
          }}
        >
          {/* label top row */}
          <div
            style={{
              position: 'absolute',
              left: 22,
              right: 22,
              top: 18,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              opacity: kickerIn,
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontFamily: monoFontFamily,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: 1.2,
                lineHeight: 1,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              <SealWarning size={26} weight="fill" color={COLORS.secondary} />
              README.md · STATUS
            </span>
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 21,
                fontWeight: 600,
                lineHeight: 1,
                color: COLORS.secondary,
                whiteSpace: 'nowrap',
              }}
            >
              anthropics/rattle
            </span>
          </div>

          {/* Research preview heading */}
          <div
            style={{
              position: 'absolute',
              left: 22,
              top: 54,
              display: 'flex',
              alignItems: 'baseline',
              gap: 14,
              whiteSpace: 'nowrap',
            }}
          >
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 58,
                fontWeight: 700,
                letterSpacing: '-0.035em',
                lineHeight: 1,
                color: COLORS.ink,
                opacity: researchIn,
                display: 'inline-block',
                transform: `translateY(${(1 - researchIn) * 12}px) scale(${1 + 0.05 * researchPop})`,
                transformOrigin: 'left center',
              }}
            >
              Research
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 58,
                fontWeight: 700,
                letterSpacing: '-0.035em',
                lineHeight: 1,
                color: COLORS.ink,
                opacity: frame >= cPreview ? 1 : 0,
                display: 'inline-block',
                transform: `scale(${0.84 + 0.16 * previewPop})`,
                transformOrigin: 'left center',
              }}
            >
              preview.
            </span>
          </div>

          {/* tested on server chips only tag */}
          <div
            style={{
              position: 'absolute',
              left: 22,
              top: 140,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              ...riseStyle(testedIn, 12),
            }}
          >
            <div
              style={{
                height: 58,
                padding: '0 16px',
                borderRadius: 16,
                backgroundColor: '#FFFFFF',
                border: '2px solid rgba(47,91,255,0.32)',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                boxShadow: '0 6px 14px rgba(47,91,255,0.10)',
                transform: `scale(${0.94 + 0.06 * serverPop})`,
                transformOrigin: 'left center',
              }}
            >
              <Cpu size={28} weight="fill" color={COLORS.accent} />
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 29,
                  fontWeight: 700,
                  letterSpacing: '-0.015em',
                  lineHeight: 1,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                  transform: `scale(${1 + 0.04 * chipsHit})`,
                  transformOrigin: 'left center',
                }}
              >
                tested on <span style={{color: COLORS.accent}}>server chips</span> only
              </span>
            </div>
          </div>

          {/* source footline */}
          <div
            style={{
              position: 'absolute',
              left: 22,
              top: 212,
              fontFamily: monoFontFamily,
              fontSize: 21,
              fontWeight: 600,
              lineHeight: 1,
              color: COLORS.secondary,
              whiteSpace: 'nowrap',
              opacity: enterAt(frame, cOn2, 10),
            }}
          >
            README: “do not use either for production”
          </div>

        </div>

        {/* 3 — red NOT FOR PRODUCTION banner (own growing block on "production") */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 416,
            width: 782,
            height: 84,
            boxSizing: 'border-box',
            borderRadius: 20,
            backgroundColor: COLORS.error,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 14,
            boxShadow: '0 12px 26px rgba(239,68,68,0.28)',
            opacity: bannerShown ? 1 : 0,
            transform: `scale(${bannerScale})`,
            transformOrigin: 'center center',
          }}
        >
          <Prohibit size={40} weight="bold" color="#FFFFFF" />
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 43,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1,
              color: '#FFFFFF',
              whiteSpace: 'nowrap',
            }}
          >
            NOT FOR PRODUCTION
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
