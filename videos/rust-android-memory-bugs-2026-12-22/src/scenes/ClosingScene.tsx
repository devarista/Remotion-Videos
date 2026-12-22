import type {FC} from 'react';
import {ClockCountdown} from '@phosphor-icons/react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard, ToneBadge} from '../../../../src/shared/components/SceneKit';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {easeProgress, enterAt, hit, riseStyle} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * CLOSING — "What do you think? Rust's future, or too early to call?"
 * Window `your call`: big question heading enters on "What" with a blue
 * underline drawing on "think"; orange `Rust's future` option (crab mark)
 * enters on "Rust's"; blue `too early to call?` option enters on "or". No
 * verdict pill, no red, no end-card CTA.
 */
export const ClosingScene: FC = () => {
  const frame = useCurrentFrame();

  const cWhat = cue('closing', 0);
  const cThink = cue('closing', 3);
  const cRusts = cue('closing', 4);
  const cOr = cue('closing', 6);

  const shellIn = enterAt(frame, cWhat, 14);
  const headIn = enterAt(frame, cWhat, 12);
  const underline = easeProgress(frame, cThink, 16);
  const opt1In = enterAt(frame, cRusts, 12);
  const opt2In = enterAt(frame, cOr, 12);

  const buddyHop = -6 * hit(frame, cRusts + 1, 8, 0.55) - 5 * hit(frame, cOr + 1, 8, 0.55);

  return (
    <Layout beatIndex={6}>
      <SceneCard
        title="your call"
        reveal={[
          {at: cWhat, bottom: 98},
          {at: cRusts, bottom: 270},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
      >
        {/* 1 — question heading */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 24,
            width: 782,
            height: 74,
            display: 'flex',
            alignItems: 'center',
            ...riseStyle(headIn, 14),
          }}
        >
          <div style={{position: 'relative', display: 'inline-block'}}>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 60,
                fontWeight: 700,
                letterSpacing: '-0.04em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              What do you think?
            </span>
            <div
              style={{
                position: 'absolute',
                left: 2,
                right: 8,
                bottom: -12,
                height: 6,
                borderRadius: 3,
                backgroundColor: COLORS.accent,
                transformOrigin: 'left center',
                transform: `scaleX(${underline})`,
              }}
            />
          </div>
        </div>

        {/* 2 — two neutral options */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 120,
            width: 782,
            height: 150,
          }}
        >
          {/* orange Rust option */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 383,
              height: 150,
              boxSizing: 'border-box',
              borderRadius: 24,
              backgroundColor: '#FFF7F3',
              border: '2px solid rgba(232,69,28,0.30)',
              padding: '0 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              overflow: 'hidden',
              ...riseStyle(opt1In, 16),
            }}
          >
            <DevIcon name="rust" size={58} />
            <div style={{minWidth: 0}}>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 34,
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.05,
                  color: COLORS.rust,
                  whiteSpace: 'nowrap',
                }}
              >
                Rust's future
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
                new systems code
              </div>
            </div>
          </div>

          {/* blue wait-and-see option */}
          <div
            style={{
              position: 'absolute',
              left: 399,
              top: 0,
              width: 383,
              height: 150,
              boxSizing: 'border-box',
              borderRadius: 24,
              backgroundColor: COLORS.accentSoft,
              border: '2px solid rgba(47,91,255,0.30)',
              padding: '0 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              overflow: 'hidden',
              ...riseStyle(opt2In, 16),
            }}
          >
            <ToneBadge icon={ClockCountdown} tone="blue" size={58} />
            <div style={{minWidth: 0}}>
              <div
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 32,
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.02,
                  color: COLORS.accent,
                  whiteSpace: 'nowrap',
                }}
              >
                too early
                <br />
                to call?
              </div>
              <div
                style={{
                  marginTop: 7,
                  fontFamily: monoFontFamily,
                  fontSize: 22,
                  fontWeight: 600,
                  lineHeight: 1,
                  color: COLORS.secondary,
                  whiteSpace: 'nowrap',
                }}
              >
                one near-miss so far
              </div>
            </div>
          </div>
        </div>
      </SceneCard>
    </Layout>
  );
};
