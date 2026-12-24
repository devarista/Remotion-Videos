import type {FC} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {WrongStamp} from '../../../../src/shared/components/WrongStamp';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  enterAt,
  hit,
  riseStyle,
  springPop,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {HeroPrCard} from './HeroPrCard';

/**
 * DELAY 1 — archetype: myth-bust-wrong-stamp (roll 11/11). The hero card from
 * the Hook travels down into a glass-gated queue lane; the expectation panel
 * above carries the wrong belief and the round WRONG stamp slams on "queue"
 * as VISUAL ARTWORK ONLY (no spoken/captioned "Wrong" — user revision). The
 * LinearB chip lands on its cue; the card's empty owner slot pulses on
 * "Nobody". Glass gate = mechanism drawn, not labelled.
 */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cYou = cue('delay1', 0);
  const cSlowly = cue('delay1', 6);
  const cLinearB = cue('delay1', 7);
  const cQueue = cue('delay1', 16);
  const cNobody = cue('delay1', 17);

  const panelIn = enterAt(frame, cYou, 12);
  const beliefIn = enterAt(frame, cSlowly, 12);
  const laneIn = enterAt(frame, cLinearB, 14);
  const pop = springPop(frame, fps, cQueue, 10, 240, 0.6);
  const dim = frame >= cQueue ? 0.5 : 1;
  const ownerPulse = 1 + 0.1 * hit(frame, cNobody, 8, 0.5);
  const stampTransform = `rotate(${-8 - 10 * (1 - Math.min(1, pop))}deg) scale(${1.34 - 0.34 * Math.min(1, pop)})`;

  return (
    <Layout beatIndex={1}>
      <SceneCard
        title="WHY DOES IT WAIT?"
        reveal={[
          {at: cYou, bottom: 270},
          {at: cLinearB, bottom: 590},
        ]}
      >
        {/* expectation panel — the wrong belief */}
        <div
          style={{
            ...riseStyle(panelIn, 20),
            position: 'relative',
            height: 232,
            backgroundColor: COLORS.errorSoft,
            border: '2px solid rgba(239,68,68,0.35)',
            borderRadius: 20,
            overflow: 'hidden',
            boxSizing: 'border-box',
          }}
        >
          <div style={{opacity: dim, padding: '26px 32px'}}>
            <div
              style={{
                ...riseStyle(beliefIn, 16),
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 22,
                letterSpacing: 2,
                color: COLORS.error,
              }}
            >
              THE USUAL STORY
            </div>
            <div
              style={{
                ...riseStyle(beliefIn, 16),
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 42,
                lineHeight: '50px',
                color: COLORS.ink,
                marginTop: 12,
                maxWidth: 450,
              }}
            >
              Reviewers read AI code slowly
            </div>
          </div>
          <div
            style={{
              position: 'absolute',
              right: 14,
              top: 22,
              width: 190,
              height: 190,
              opacity: Math.min(1, pop * 2.2),
              transform: stampTransform,
              transformOrigin: 'center center',
              display: pop <= 0.001 ? 'none' : 'block',
            }}
          >
            <WrongStamp size={190} />
          </div>
        </div>

        {/* queue lane: hero card behind the glass gate */}
        <div
          style={{
            ...riseStyle(laneIn, 22),
            marginTop: 24,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14}}>
            <span
              style={{
                fontFamily: monoFontFamily,
                fontWeight: 700,
                fontSize: 23,
                letterSpacing: 2,
                color: COLORS.accent,
                backgroundColor: COLORS.accentSoft,
                borderRadius: 999,
                padding: '6px 18px',
                whiteSpace: 'nowrap',
              }}
            >
              LINEARB TRACED IT
            </span>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 30,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              The wait = the queue
            </span>
          </div>

          <div
            style={{
              position: 'relative',
              width: 596,
              height: 270,
              borderRadius: 18,
            }}
          >
            <div style={{transform: `scale(${ownerPulse})`, transformOrigin: 'top left'}}>
              <HeroPrCard diffProgress={1} owner="none" state="open" width={596} />
            </div>
            {/* glass gate: translucent panel + vertical bars over the card's right third */}
            <div
              style={{
                position: 'absolute',
                right: 0,
                top: 0,
                width: 150,
                height: 270,
                borderRadius: '0 18px 18px 0',
                background:
                  'repeating-linear-gradient(90deg, rgba(47,91,255,0.16) 0 14px, rgba(47,91,255,0.05) 14px 30px)',
                borderLeft: '3px solid rgba(47,91,255,0.5)',
                boxSizing: 'border-box',
              }}
            />
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
