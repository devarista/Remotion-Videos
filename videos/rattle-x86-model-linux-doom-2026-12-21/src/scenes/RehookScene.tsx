import type {FC} from 'react';
import {
  ArrowsLeftRight,
  CheckCircle,
  Cpu,
  XCircle,
} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  easeProgress,
  enterAt,
  hit,
  riseStyle,
  springPop,
  tween,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {DoomBadge, LinuxBadge, MathChip} from '../illustrations';

/**
 * REHOOK — "It runs real Linux and Doom. But the match to real chips is
 * tested, not proved."
 * Blue model tile (Linux + Doom badges pop on their words) → two facing
 * tiles (`model` ↔ `real chip`) with a blue TESTED probe line that draws on
 * "tested"; on "not" a red X breaks the bridge and on "proved" a red
 * NOT PROVED banner slams in, citing x86-model README. No green/orange.
 */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cIt = cue('rehook', 0); // "It"
  const cLinux = cue('rehook', 3); // "Linux"
  const cDoom = cue('rehook', 5); // "Doom"
  const cBut = cue('rehook', 6); // "But"
  const cTested = cue('rehook', 13); // "tested"
  const cNot = cue('rehook', 14); // "not"
  const cProved = cue('rehook', 15); // "proved"

  const shellIn = enterAt(frame, cIt, 14);
  const rowIn = enterAt(frame, cIt, 12);
  const titleIn = enterAt(frame, cIt, 11);
  const linuxPop = springPop(frame, fps, cLinux, 11, 235, 0.65);
  const doomPop = springPop(frame, fps, cDoom, 11, 235, 0.65);

  const bridgeIn = enterAt(frame, cBut, 12);
  const topChipIn = enterAt(frame, cIt + 6, 11);
  const leftTileIn = enterAt(frame, cBut, 11);
  const rightTileIn = enterAt(frame, cBut + 8, 11);
  const probeP = easeProgress(frame, cTested, 18);
  const testedIn = enterAt(frame, cTested, 9);
  const testedPop = springPop(frame, fps, cTested + 1, 11, 235, 0.65);

  const breakIn = tween(frame, cNot, 8, 0, 1);
  const breakPop = springPop(frame, fps, cNot, 10, 230, 0.65);
  const cBanner = cProved + 2; // 7f after the red X lands on "not"
  const bannerShown = frame >= cBanner;
  const bannerPop = springPop(frame, fps, cBanner, 10, 240, 0.7);
  const bannerScale = 1.16 - 0.16 * bannerPop;

  const buddyHop = -6 * hit(frame, cProved + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cProved, 5, 8, 0.85);

  return (
    <Layout beatIndex={3}>
      <SceneCard
        title="tested, not proved"
        reveal={[
          {at: cIt, bottom: 276},
          {at: cBut, bottom: 604},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — the model runs real Linux and Doom */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 258,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.30)',
            ...riseStyle(rowIn, 16),
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 22,
              top: 18,
              display: 'flex',
              alignItems: 'center',
              gap: 9,
              fontFamily: monoFontFamily,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 1.6,
              lineHeight: 1,
              color: COLORS.accent,
              opacity: titleIn,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 3,
                backgroundColor: COLORS.accent,
                display: 'inline-block',
              }}
            />
            THE MODEL
          </div>

          {/* model chip */}
          <div
            style={{
              position: 'absolute',
              left: 22,
              top: 66,
              width: 158,
              height: 164,
              borderRadius: 20,
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(47,91,255,0.26)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
              boxSizing: 'border-box',
              ...riseStyle(topChipIn, 12),
            }}
          >
            <MathChip size={94} mathProgress={1} glow={0.65} />
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 23,
                fontWeight: 700,
                lineHeight: 1,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
              }}
            >
              x86 model
            </div>
          </div>

          {/* copy + program badges */}
          <div
            style={{
              position: 'absolute',
              left: 204,
              top: 52,
              width: 554,
              display: 'flex',
              alignItems: 'center',
              gap: 18,
            }}
          >
            <div style={{minWidth: 0, opacity: titleIn}}>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 36,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.02,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                runs real
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: headingFontFamily,
                  fontSize: 40,
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                  lineHeight: 1,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                <span
                  style={{
                    color: COLORS.accent,
                    display: 'inline-block',
                    opacity: enterAt(frame, cLinux, 9),
                    transform: `scale(${0.94 + 0.06 * linuxPop})`,
                    transformOrigin: 'left center',
                  }}
                >
                  Linux
                </span>{' '}
                <span
                  style={{
                    display: 'inline-block',
                    opacity: enterAt(frame, cDoom, 9),
                    transform: `scale(${0.94 + 0.06 * doomPop})`,
                    transformOrigin: 'left center',
                  }}
                >
                  and Doom
                </span>
              </div>
              <div
                style={{
                  marginTop: 14,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 12px',
                  borderRadius: 12,
                  backgroundColor: '#FFFFFF',
                  border: '2px solid rgba(47,91,255,0.30)',
                  fontFamily: monoFontFamily,
                  fontSize: 21,
                  fontWeight: 700,
                  lineHeight: 1,
                  color: COLORS.accent,
                  whiteSpace: 'nowrap',
                  opacity: enterAt(frame, cDoom + 3, 10),
                }}
              >
                <CheckCircle size={23} weight="fill" color={COLORS.accent} />
                real kernel + real game
              </div>
            </div>
            <div
              style={{
                marginLeft: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  opacity: frame >= cLinux ? 1 : 0,
                  transform: `scale(${0.75 + 0.25 * linuxPop})`,
                  transformOrigin: 'left center',
                }}
              >
                <LinuxBadge size={64} />
                <span
                  style={{
                    fontFamily: headingFontFamily,
                    fontSize: 30,
                    fontWeight: 700,
                    letterSpacing: '-0.015em',
                    color: COLORS.ink,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Linux
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  opacity: frame >= cDoom ? 1 : 0,
                  transform: `scale(${0.75 + 0.25 * doomPop})`,
                  transformOrigin: 'left center',
                }}
              >
                <DoomBadge size={64} />
                <span
                  style={{
                    fontFamily: headingFontFamily,
                    fontSize: 30,
                    fontWeight: 700,
                    letterSpacing: '-0.015em',
                    color: COLORS.ink,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Doom
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 2 — model ↔ real chip bridge */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 294,
            width: 782,
            height: 310,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FAF9F5',
            border: `2px solid ${COLORS.cardBorder}`,
            ...riseStyle(bridgeIn, 18),
          }}
        >
          {/* left tile — model */}
          <div
            style={{
              position: 'absolute',
              left: 24,
              top: 28,
              width: 268,
              height: 148,
              borderRadius: 20,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.32)',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '0 16px',
              boxSizing: 'border-box',
              ...riseStyle(leftTileIn, 12),
            }}
          >
            <MathChip size={76} mathProgress={1} glow={0.65} />
            <div>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 38,
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                  lineHeight: 1,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                model
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: monoFontFamily,
                  fontSize: 22,
                  fontWeight: 600,
                  lineHeight: 1,
                  color: COLORS.accent,
                  whiteSpace: 'nowrap',
                }}
              >
                Lean + AnTT
              </div>
            </div>
          </div>

          {/* right tile — real chip */}
          <div
            style={{
              position: 'absolute',
              left: 490,
              top: 28,
              width: 268,
              height: 148,
              borderRadius: 20,
              backgroundColor: '#FFFFFF',
              border: '2px solid rgba(13,15,20,0.18)',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '0 16px',
              boxSizing: 'border-box',
              ...riseStyle(rightTileIn, 12),
            }}
          >
            <div
              style={{
                width: 76,
                height: 76,
                borderRadius: 18,
                backgroundColor: COLORS.ink,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Cpu size={42} weight="fill" color="#FFFFFF" />
            </div>
            <div>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 38,
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                  lineHeight: 1,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                real chip
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: monoFontFamily,
                  fontSize: 22,
                  fontWeight: 600,
                  lineHeight: 1,
                  color: COLORS.secondary,
                  whiteSpace: 'nowrap',
                }}
              >
                the silicon
              </div>
            </div>
          </div>

          {/* bridge gap between tiles: x 292..490, 198 wide */}
          <div
            style={{
              position: 'absolute',
              left: 292,
              top: 42,
              width: 198,
              height: 120,
              opacity: bridgeIn,
            }}
          >
            {/* TESTED pill */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 0,
                display: 'flex',
                justifyContent: 'center',
                opacity: testedIn,
                transform: `scale(${0.8 + 0.2 * testedPop})`,
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '7px 13px',
                  borderRadius: 11,
                  backgroundColor: COLORS.accent,
                  color: '#FFFFFF',
                  fontFamily: monoFontFamily,
                  fontSize: 23,
                  fontWeight: 700,
                  letterSpacing: 0.6,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  boxShadow: '0 6px 14px rgba(47,91,255,0.26)',
                }}
              >
                <ArrowsLeftRight size={22} weight="bold" color="#FFFFFF" />
                TESTED
              </span>
            </div>
            {/* track */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 79,
                height: 6,
                borderRadius: 3,
                backgroundColor: 'rgba(47,91,255,0.16)',
              }}
            />
            {/* blue probe line drawing on "tested" (visible until "not") */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                width: 198,
                top: 79,
                height: 6,
                borderRadius: 3,
                backgroundColor: COLORS.accent,
                transformOrigin: 'left center',
                transform: `scaleX(${probeP * (1 - breakIn)})`,
                opacity: breakIn >= 1 ? 0 : 1,
                boxShadow: '0 0 10px rgba(47,91,255,0.35)',
              }}
            />
            {/* red break X on "not" */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 52,
                display: 'flex',
                justifyContent: 'center',
                opacity: breakIn > 0 ? 1 : 0,
                transform: `scale(${0.6 + 0.4 * breakPop})`,
              }}
            >
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 30,
                  backgroundColor: '#FFFFFF',
                  border: `3px solid ${COLORS.error}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 8px 18px rgba(239,68,68,0.24)',
                }}
              >
                <XCircle size={40} weight="fill" color={COLORS.error} />
              </div>
            </div>
            {/* red dashed break lines on "not" */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 79,
                width: 62,
                height: 6,
                borderRadius: 3,
                backgroundImage: `repeating-linear-gradient(90deg, ${COLORS.error} 0 11px, transparent 11px 18px)`,
                opacity: breakIn,
              }}
            />
            <div
              style={{
                position: 'absolute',
                right: 0,
                top: 79,
                width: 62,
                height: 6,
                borderRadius: 3,
                backgroundImage: `repeating-linear-gradient(90deg, ${COLORS.error} 0 11px, transparent 11px 18px)`,
                opacity: breakIn,
              }}
            />
          </div>

          {/* red NOT PROVED banner */}
          <div
            style={{
              position: 'absolute',
              left: 24,
              top: 204,
              width: 734,
              height: 84,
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
            <XCircle size={42} weight="fill" color="#FFFFFF" />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 44,
                fontWeight: 700,
                letterSpacing: '-0.025em',
                lineHeight: 1,
                color: '#FFFFFF',
                whiteSpace: 'nowrap',
              }}
            >
              NOT PROVED
            </span>
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 21,
                fontWeight: 600,
                lineHeight: 1,
                color: 'rgba(255,255,255,0.86)',
                whiteSpace: 'nowrap',
                marginLeft: 6,
              }}
            >
              x86-model README
            </span>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
