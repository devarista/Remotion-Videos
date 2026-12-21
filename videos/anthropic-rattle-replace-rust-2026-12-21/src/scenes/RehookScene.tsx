import type {FC} from 'react';
import {CheckCircle, XCircle} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {
  MeterBar,
  SceneCard,
} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  countUp,
  easeProgress,
  enterAt,
  hit,
  riseStyle,
  springPop,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {FerrisTile, RattleBadge} from '../illustrations';

/**
 * REHOOK — "Anthropic's production Messages API runs on Rust, not Rattle.
 * That rewrite cut CPU per request by about 70%."
 * Dark service card: Messages API locks to Ferris on "runs on Rust" while
 * Rattle dims behind a red not-in-production tag on "not Rattle". The CPU
 * bar then shrinks 100% → 30% on "cut", and a giant orange ~70% pops on "70%".
 * Orange = Rust/Ferris + hero stat; red = not-Rattle tag; blue = neutral API.
 */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cAnthropic = cue('rehook', 0); // "Anthropic's"
  const cProduction = cue('rehook', 1); // "production"
  const cMessages = cue('rehook', 2); // "Messages"
  const cApi = cue('rehook', 3); // "API"
  const cRuns = cue('rehook', 4); // "runs"
  const cOn = cue('rehook', 5); // "on"
  const cRust = cue('rehook', 6); // "Rust,"
  const cNot = cue('rehook', 7); // "not"
  const cRattle = cue('rehook', 8); // "Rattle."
  const cThat = cue('rehook', 9); // "That"
  const cRewrite = cue('rehook', 10); // "rewrite"
  const cCut = cue('rehook', 11); // "cut"
  const cCpu = cue('rehook', 12); // "CPU"
  const cPer = cue('rehook', 13); // "per"
  const cRequest = cue('rehook', 14); // "request"
  const cBy = cue('rehook', 15); // "by"
  const cAbout = cue('rehook', 16); // "about"
  const c70 = cue('rehook', 17); // "70%."

  const shellIn = enterAt(frame, cAnthropic, 14);
  const serviceIn = enterAt(frame, cAnthropic, 12);
  const prodIn = enterAt(frame, cProduction, 10);
  const ferrisIn = enterAt(frame, cRuns, 11);
  const ferrisPop = springPop(frame, fps, cRust, 11, 235, 0.65);
  const rattleIn = enterAt(frame, cRattle, 10);
  const rattlePop = springPop(frame, fps, cRattle, 11, 235, 0.65);
  const barIn = enterAt(frame, cThat, 12);
  const cutP = easeProgress(frame, cCut, 22);
  const cpuLeft = 100 - 70 * cutP;
  const heroIn = enterAt(frame, c70, 10);
  const heroPop = springPop(frame, fps, c70, 11, 235, 0.65);
  const heroCount = countUp(frame, c70, 18, 70);
  const heroPulse = hit(frame, c70 + 1, 7, 0.55);

  const buddyHop =
    -6 * hit(frame, cRattle + 1, 8, 0.55) - 6 * hit(frame, c70 + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cRattle, 6, 8, 0.85);

  return (
    <Layout beatIndex={3}>
      <SceneCard
        title="production · messages api"
        reveal={[
          {at: cAnthropic, bottom: 232},
          {at: cThat, bottom: 354},
          {at: c70, bottom: 510},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — dark production service card */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 214,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#0D0F14',
            padding: '16px 18px',
            overflow: 'hidden',
            ...riseStyle(serviceIn, 16),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 46,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1,
                color: '#FFFFFF',
                whiteSpace: 'nowrap',
              }}
            >
              Messages API
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                height: 38,
                padding: '0 12px',
                borderRadius: 11,
                backgroundColor: 'rgba(47,91,255,0.24)',
                border: '1.5px solid rgba(124,151,255,0.55)',
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 0.6,
                color: COLORS.accentBright,
                lineHeight: 1,
                whiteSpace: 'nowrap',
                opacity: prodIn,
                transform: `translateX(${(1 - prodIn) * -8}px)`,
              }}
            >
              PRODUCTION
            </span>
            <span
              style={{
                marginLeft: 'auto',
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 600,
                color: '#8B93A3',
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              api.anthropic.com
            </span>
          </div>

          {/* runs on Ferris */}
          <div
            style={{
              marginTop: 26,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              opacity: ferrisIn,
              transform: `translateY(${(1 - ferrisIn) * 12}px)`,
            }}
          >
            <span
              style={{
                width: 46,
                height: 46,
                borderRadius: 23,
                backgroundColor: COLORS.pass,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                transform: `scale(${0.8 + 0.2 * ferrisPop})`,
              }}
            >
              <CheckCircle size={29} weight="fill" color="#FFFFFF" />
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 38,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                color: '#FFFFFF',
                whiteSpace: 'nowrap',
              }}
            >
              runs on
            </span>
            <FerrisTile
              size={62}
              style={{
                border: '2px solid rgba(255,106,61,0.55)',
                transform: `scale(${0.9 + 0.1 * ferrisPop})`,
              }}
            />
          </div>

          {/* Rattle dims behind a red not-in-production tag */}
          <div
            style={{
              position: 'absolute',
              right: 18,
              top: 82,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <RattleBadge size={58} dim={frame >= cNot} />
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                height: 50,
                padding: '0 13px',
                borderRadius: 14,
                backgroundColor: COLORS.errorSoft,
                border: '2px solid rgba(239,68,68,0.48)',
                opacity: rattleIn,
                transform: `translateX(${(1 - rattleIn) * 10}px) scale(${
                  0.9 + 0.1 * rattlePop
                })`,
              }}
            >
              <XCircle size={23} weight="fill" color={COLORS.error} />
              <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>
                <span
                  style={{
                    fontFamily: headingFontFamily,
                    fontSize: 27,
                    fontWeight: 700,
                    letterSpacing: '-0.015em',
                    lineHeight: 1,
                    color: '#D92D2D',
                    whiteSpace: 'nowrap',
                  }}
                >
                  not in production
                </span>
                <span
                  style={{
                    fontFamily: monoFontFamily,
                    fontSize: 24,
                    fontWeight: 700,
                    lineHeight: 1,
                    color: '#B91C1C',
                    whiteSpace: 'nowrap',
                  }}
                >
                  PREVIEW ONLY
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 2 — CPU-per-request bar shrinks 100% -> 30% */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 248,
            width: 782,
            height: 106,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${COLORS.cardBorder}`,
            padding: '14px 18px',
            ...riseStyle(barIn, 16),
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              height: 34,
            }}
          >
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: COLORS.ink,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              CPU per request
            </span>
            <span
              style={{
                marginLeft: 'auto',
                fontFamily: monoFontFamily,
                fontSize: 28,
                fontWeight: 700,
                color: COLORS.rust,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              {Math.round(cpuLeft)}%
            </span>
          </div>
          <MeterBar
            value={cpuLeft / 100}
            color={COLORS.rust}
            track="#F4E7E1"
            height={24}
            style={{marginTop: 14}}
          />
        </div>

        {/* 3 — giant orange ~70% hero stat */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 370,
            width: 782,
            height: 140,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#FFF1EB',
            border: '2px solid rgba(232,69,28,0.34)',
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            padding: '0 22px',
            opacity: heroIn,
            transform: `translateY(${(1 - heroIn) * 14}px) scale(${
              0.96 + 0.04 * heroIn
            })`,
          }}
        >
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 112,
              fontWeight: 700,
              letterSpacing: '-0.055em',
              lineHeight: 1,
              color: COLORS.rust,
              whiteSpace: 'nowrap',
              display: 'inline-block',
              transform: `scale(${0.76 + 0.24 * heroPop + 0.025 * heroPulse})`,
              transformOrigin: 'left center',
            }}
          >
            ~{frame >= c70 + 18 ? 70 : Math.round(heroCount)}%
          </span>
          <div>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 40,
                fontWeight: 700,
                letterSpacing: '-0.025em',
                lineHeight: 1.05,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              less CPU
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: monoFontFamily,
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: 0.4,
                lineHeight: 1,
                color: '#B43812',
                whiteSpace: 'nowrap',
              }}
            >
              PER REQUEST
            </div>
          </div>
          <span
            style={{
              marginLeft: 'auto',
              display: 'inline-flex',
              alignItems: 'center',
              height: 42,
              padding: '0 13px',
              borderRadius: 12,
              backgroundColor: '#FFFFFF',
              border: '1.5px solid rgba(232,69,28,0.30)',
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 700,
              color: COLORS.rust,
              whiteSpace: 'nowrap',
            }}
          >
            LIVE API
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
