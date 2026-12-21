import type {FC} from 'react';
import {ArrowsClockwise, Check, Cpu} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {DoodleCircle} from '../../../../src/shared/components/Doodle';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  easeProgress,
  enterAt,
  hit,
  riseStyle,
  springPop,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {DoomBadge, LinuxBadge, MathChip} from '../illustrations';

/**
 * CLOSING — "What do you think? Real breakthrough, or trust moved around?"
 * Two debate option cards flank a blue ? medallion (no verdict pill):
 * left blue REAL BREAKTHROUGH (math chip + Linux/Doom), right red TRUST
 * MOVED AROUND (proof token sliding onto the chip). On "around" the ? pulses
 * and a blue doodle circle draws around it.
 */
export const ClosingScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cWhat = cue('closing', 0); // "What"
  const cThink = cue('closing', 3); // "think"
  const cReal = cue('closing', 4); // "Real"
  const cBreak = cue('closing', 5); // "breakthrough"
  const cOr = cue('closing', 6); // "or"
  const cTrust = cue('closing', 7); // "trust"
  const cMoved = cue('closing', 8); // "moved"
  const cAround = cue('closing', 9); // "around"

  const shellIn = enterAt(frame, cWhat, 14);
  const panelIn = enterAt(frame, cThink, 12);
  // Stagger: window/panel on "What" (2) → ? medallion on "think" (10) →
  // left card at 16 → REAL at 30 → BREAKTHROUGH at 37 → right card at 44 →
  // TRUST on "trust" (61) → "moved" (69) → doodle on "around"+1 (75).
  const leftIn = enterAt(frame, cWhat + 14, 12);
  const rightIn = enterAt(frame, cBreak + 7, 12);
  const qPop = springPop(frame, fps, cThink, 10, 225, 0.65);
  const qHit = hit(frame, cAround + 2, 9, 0.55);
  const leftPop = hit(frame, cBreak + 1, 8, 0.55);
  const leftBadgePop = springPop(frame, fps, cReal + 1, 11, 235, 0.65);
  const rightPulse = hit(frame, cMoved + 1, 8, 0.55);
  const trustSlide = easeProgress(frame, cMoved, 14);
  const tokenPop = springPop(frame, fps, cTrust + 1, 11, 235, 0.65);
  const arrowsRotate = frame >= cMoved ? (frame - cMoved) * 2.2 : 0;
  const doodleP = easeProgress(frame, cAround + 1, 22);

  const buddyHop = -5 * hit(frame, cBreak + 2, 8, 0.55) - 5 * hit(frame, cAround + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cAround, 6, 8, 0.85);

  return (
    <Layout beatIndex={6}>
      <SceneCard
        title="what do you think?"
        reveal={[{at: cThink, bottom: 462}]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 444,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            ...riseStyle(panelIn, 16),
          }}
        >
          {/* LEFT — option A: real breakthrough (blue) */}
          <div
            style={{
              position: 'absolute',
              left: 22,
              top: 22,
              width: 330,
              height: 400,
              boxSizing: 'border-box',
              borderRadius: 22,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.38)',
              padding: '18px 18px',
              ...riseStyle(leftIn, 16),
              transform: `translateY(${(1 - leftIn) * 16}px) scale(${1 + 0.035 * leftPop})`,
              transformOrigin: 'center center',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontFamily: monoFontFamily,
                fontSize: 21,
                fontWeight: 700,
                letterSpacing: 1.2,
                lineHeight: 1,
                color: COLORS.accent,
              }}
            >
              OPTION A
              <span
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 17,
                  backgroundColor: COLORS.accent,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: frame >= cReal ? 1 : 0,
                  transform: `scale(${0.6 + 0.4 * leftBadgePop})`,
                }}
              >
                <Check size={20} weight="bold" color="#FFFFFF" />
              </span>
            </div>
            {/* visual cluster */}
            <div
              style={{
                marginTop: 20,
                height: 118,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <MathChip size={106} mathProgress={1} glow={0.75} />
              <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
                <LinuxBadge size={50} />
                <DoomBadge size={50} />
              </div>
            </div>
            {/* heading */}
            <div
              style={{
                marginTop: 16,
                textAlign: 'center',
                fontFamily: headingFontFamily,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 0.98,
                color: COLORS.ink,
              }}
            >
              <div
                style={{
                  fontSize: 54,
                  opacity: enterAt(frame, cReal, 10),
                  transform: `translateY(${(1 - enterAt(frame, cReal, 10)) * 10}px)`,
                }}
              >
                REAL
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontSize: 34,
                  color: COLORS.accent,
                  opacity: frame >= cBreak ? 1 : 0,
                  transform: `scale(${0.86 + 0.14 * springPop(frame, fps, cBreak, 11, 235, 0.65)})`,
                }}
              >
                BREAKTHROUGH
              </div>
            </div>
            <div
              style={{
                position: 'absolute',
                left: 18,
                right: 18,
                bottom: 20,
                height: 44,
                borderRadius: 12,
                backgroundColor: '#FFFFFF',
                border: '2px solid rgba(47,91,255,0.26)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: monoFontFamily,
                fontSize: 21,
                fontWeight: 700,
                lineHeight: 1,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
                opacity: enterAt(frame, cBreak, 10),
              }}
            >
              ran Linux + Doom
            </div>
          </div>

          {/* RIGHT — option B: trust moved around (red) */}
          <div
            style={{
              position: 'absolute',
              left: 430,
              top: 22,
              width: 330,
              height: 400,
              boxSizing: 'border-box',
              borderRadius: 22,
              backgroundColor: COLORS.errorSoft,
              border: '2px solid rgba(239,68,68,0.38)',
              padding: '18px 18px',
              ...riseStyle(rightIn, 16),
              transform: `translateY(${(1 - rightIn) * 16}px) scale(${1 + 0.035 * rightPulse})`,
              transformOrigin: 'center center',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontFamily: monoFontFamily,
                fontSize: 21,
                fontWeight: 700,
                letterSpacing: 1.2,
                lineHeight: 1,
                color: COLORS.error,
              }}
            >
              OPTION B
              <ArrowsClockwise
                size={30}
                weight="bold"
                color={COLORS.error}
                style={{
                  transform: `rotate(${arrowsRotate}deg)`,
                  opacity: frame >= cOr ? 1 : 0.25,
                }}
              />
            </div>
            {/* visual: chip + orbiting proof token */}
            <div
              style={{
                position: 'relative',
                marginTop: 20,
                height: 118,
                borderRadius: 16,
                backgroundColor: '#FFFFFF',
                border: '2px solid rgba(239,68,68,0.24)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  width: 74,
                  height: 74,
                  borderRadius: 20,
                  backgroundColor: COLORS.error,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 8px 16px rgba(239,68,68,0.22)',
                }}
              >
                <Cpu size={42} weight="fill" color="#FFFFFF" />
              </div>
              {/* proof token sliding onto the chip */}
              <div
                style={{
                  position: 'absolute',
                  left: 124,
                  top: 37,
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  backgroundColor: COLORS.accent,
                  border: '2.5px solid #FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 6px 12px rgba(47,91,255,0.24)',
                  opacity: frame >= cTrust ? 1 : 0,
                  transform: `translateX(${(1 - trustSlide) * 118}px) scale(${0.7 + 0.3 * tokenPop})`,
                  zIndex: 2,
                }}
              >
                <Check size={24} weight="bold" color="#FFFFFF" />
              </div>
              <span
                style={{
                  position: 'absolute',
                  right: 14,
                  bottom: 10,
                  fontFamily: monoFontFamily,
                  fontSize: 19,
                  fontWeight: 700,
                  lineHeight: 1,
                  color: COLORS.error,
                  whiteSpace: 'nowrap',
                  opacity: enterAt(frame, cMoved, 10),
                }}
              >
                onto the chip
              </span>
            </div>
            {/* heading */}
            <div
              style={{
                marginTop: 16,
                textAlign: 'center',
                fontFamily: headingFontFamily,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 0.98,
                color: COLORS.error,
              }}
            >
              <div
                style={{
                  fontSize: 54,
                  opacity: enterAt(frame, cTrust, 10),
                  transform: `translateY(${(1 - enterAt(frame, cTrust, 10)) * 10}px)`,
                }}
              >
                TRUST
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontSize: 34,
                  opacity: frame >= cMoved ? 1 : 0,
                  transform: `scale(${0.86 + 0.14 * springPop(frame, fps, cMoved, 11, 235, 0.65)})`,
                }}
              >
                MOVED AROUND
              </div>
            </div>
            <div
              style={{
                position: 'absolute',
                left: 18,
                right: 18,
                bottom: 20,
                height: 44,
                borderRadius: 12,
                backgroundColor: '#FFFFFF',
                border: '2px solid rgba(239,68,68,0.28)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: monoFontFamily,
                fontSize: 21,
                fontWeight: 700,
                lineHeight: 1,
                color: COLORS.error,
                whiteSpace: 'nowrap',
                opacity: enterAt(frame, cMoved, 10),
              }}
            >
              ends at the chip
            </div>
          </div>

          {/* CENTER ? medallion + doodle circle */}
          <div
            style={{
              position: 'absolute',
              left: 339,
              top: 152,
              width: 104,
              height: 104,
              borderRadius: 52,
              backgroundColor: '#FFFFFF',
              border: `3px solid ${COLORS.accent}`,
              boxShadow: '0 12px 26px rgba(47,91,255,0.22)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 5,
              opacity: frame >= cThink ? 1 : 0,
              transform: `scale(${0.6 + 0.4 * qPop + 0.07 * qHit})`,
              transformOrigin: 'center center',
            }}
          >
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 66,
                fontWeight: 700,
                lineHeight: 1,
                color: COLORS.accent,
              }}
            >
              ?
            </span>
          </div>
          <DoodleCircle
            progress={doodleP}
            width={176}
            height={156}
            strokeWidth={4.5}
            color={COLORS.accent}
            rotate={-4}
            style={{left: 303, top: 126, zIndex: 6}}
          />
        </div>
      </SceneCard>
    </Layout>
  );
};
