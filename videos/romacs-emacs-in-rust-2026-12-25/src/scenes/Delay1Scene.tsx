import type {FC} from 'react';
import {ArrowRight, Moon} from '@phosphor-icons/react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {ManimClip} from '../../../../src/shared/components/ManimClip';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {enterAt, riseStyle, tween} from '../../../../src/shared/motion';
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

/** DELAY 1 — mini-payoff: 3 A.M. one-thread stall, then fuzzy search answers in 2.5 ms (Manim counter). */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();
  const cPicture = cue('delay1', 0);
  const cSync = cue('delay1', 4);
  const cStops = cue('delay1', 8);
  const cKeyboard = cue('delay1', 12);
  const cFuzzy = cue('delay1', 15);

  const shellIn = enterAt(frame, cPicture, 24);
  const clockIn = enterAt(frame, cPicture, 20);
  const syncIn = enterAt(frame, cSync, 18);
  const threadP = tween(frame, cStops, 44, 0, 1);
  const stallIn = enterAt(frame, cStops, 18);
  const chipDims = [cStops, cKeyboard, cKeyboard + 10].map((at) => enterAt(frame, at, 16));
  const chartIn = enterAt(frame, cFuzzy, 20);

  const chips = ['REDISPLAY', 'SYNTAX', 'LISP EVAL'];

  return (
    <Layout beatIndex={1}>
      <StagePanel
        enter={shellIn}
        title={
          <>
            <DevIcon name="emacs" size={52} />
            <span style={{...monoLabel(DARK.paper), fontSize: 30}}>GNU EMACS</span>
          </>
        }
        right={<span style={monoLabel(DARK.red)}>ONE THREAD</span>}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 22, ...riseStyle(clockIn, 22)}}>
          <Moon size={84} weight="fill" color={DARK.violet} />
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 92,
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1,
              color: DARK.paper,
            }}
          >
            3:00&nbsp;A.M.
          </span>
        </div>

        <div style={{marginTop: 34, display: 'flex', alignItems: 'center', gap: 16, opacity: syncIn}}>
          <span style={monoLabel(DARK.muted)}>SYNC STARTS</span>
          <ArrowRight size={34} weight="bold" color={DARK.red} />
          <span style={{...monoLabel(DARK.red), opacity: stallIn}}>KEYBOARD DEAD</span>
        </div>

        <div style={{marginTop: 30}}>
          <div
            style={{
              height: 6,
              borderRadius: 3,
              backgroundColor: DARK.violet,
              transform: `scaleX(${threadP})`,
              transformOrigin: 'left center',
              marginBottom: 18,
            }}
          />
          <div style={{display: 'flex', gap: 16}}>
            {chips.map((chip, i) => (
              <span
                key={chip}
                style={{
                  ...monoLabel(DARK.paper),
                  fontSize: 25,
                  padding: '12px 20px',
                  borderRadius: 999,
                  border: `2px solid ${DARK.violet}`,
                  opacity: chipDims[i],
                  transform: `translateY(${(1 - chipDims[i]) * 16}px)`,
                }}
              >
                {chip}
              </span>
            ))}
          </div>
          <div style={{...monoLabel(DARK.faint), marginTop: 14, opacity: stallIn}}>
            ALL ON ONE THREAD · EVERYTHING WAITS
          </div>
        </div>

        <div
          style={{
            marginTop: 52,
            backgroundColor: '#FFFFFF',
            borderRadius: 20,
            padding: 18,
            opacity: chartIn,
            transform: `translateY(${(1 - chartIn) * 24}px)`,
          }}
        >
          <div style={{width: '100%', height: 300, overflow: 'hidden'}}>
            <div style={{width: '100%', height: '100%', transform: 'scale(2.4)', transformOrigin: '50% 52%'}}>
              <ManimClip clipId="search-counter" beat="delay1" startFrame={cFuzzy} height={300} frameless />
            </div>
          </div>
        </div>
      </StagePanel>
    </Layout>
  );
};
