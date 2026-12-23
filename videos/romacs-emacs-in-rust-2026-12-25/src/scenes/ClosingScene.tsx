import type {FC} from 'react';
import {Keyboard} from '@phosphor-icons/react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {enterAt, hit, tween} from '../../../../src/shared/motion';
import {BEATS} from '../constants';
import {cue} from '../cues';
import {DARK, StagePanel} from '../StagePanel';

const monoLabel = (color: string): React.CSSProperties => ({
  fontFamily: monoFontFamily,
  fontSize: 27,
  fontWeight: 700,
  letterSpacing: 2.2,
  color,
  lineHeight: 1.15,
});

/** CLOSING — re-loop: the question lands, the share line names its person, and the panel resolves to frame 0. */
export const ClosingScene: FC = () => {
  const frame = useCurrentFrame();
  const beat = BEATS[6];
  const cWhat = cue('closing', 0);
  const cFaster = cue('closing', 4);
  const cFroze = cue('closing', 11);
  const cSend = cue('closing', 12);

  const shellIn = enterAt(frame, cWhat, 24);
  const fasterP = hit(frame, cFaster, 8, 0.6);
  const frozeHit = hit(frame, cFroze, 8, 0.6);
  const ghostP = tween(frame, cSend, 40, 0, 1);
  const shareIn = enterAt(frame, cSend, 20);
  // Final 0.5 s (30 f @ 60 fps) resolves the stage back into the frame-0 chrome for a tight loop.
  const loopOut = tween(frame, beat.durationInFrames - 30, 30, 0, 1);
  const panelEnter = shellIn * (1 - loopOut);

  return (
    <Layout beatIndex={6}>
      <StagePanel
        enter={panelEnter}
        title={
          <>
            <DevIcon name="emacs" size={52} />
            <span style={{...monoLabel(DARK.paper), fontSize: 30}}>GNU EMACS</span>
          </>
        }
        right={<span style={monoLabel(DARK.rust)}>ROMACS</span>}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 300,
              fontWeight: 700,
              letterSpacing: '-0.04em',
              color: DARK.rust,
              opacity: 0.13 * ghostP,
              transform: `scale(${0.92 + 0.08 * ghostP})`,
            }}
          >
            181×
          </span>
        </div>

        <div style={{position: 'relative', marginTop: 90}}>
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 84,
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
              color: DARK.paper,
            }}
          >
            <span
              style={{
                display: 'inline-block',
                transform: `scale(${1 + 0.045 * fasterP})`,
                transformOrigin: 'left center',
              }}
            >
              Faster editor —
            </span>
            <br />
            <span>
              or only where it{' '}
              <span
                style={{
                  color: DARK.red,
                  display: 'inline-block',
                  transform: `scale(${1 + 0.06 * frozeHit})`,
                }}
              >
                froze?
              </span>
            </span>
          </div>
        </div>

        <div
          style={{
            position: 'absolute',
            left: 32,
            right: 32,
            bottom: 44,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            opacity: shareIn,
            transform: `translateY(${(1 - shareIn) * 22}px)`,
          }}
        >
          <Keyboard size={44} weight="bold" color={DARK.greenBright} />
          <span style={{...monoLabel(DARK.paper), fontSize: 29}}>
            SEND IT TO SOMEONE HITTING C-g AT 3 A.M.
          </span>
        </div>
      </StagePanel>
    </Layout>
  );
};
