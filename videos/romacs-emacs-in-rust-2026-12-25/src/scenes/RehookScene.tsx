import type {FC} from 'react';
import {Keyboard} from '@phosphor-icons/react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {ManimClip} from '../../../../src/shared/components/ManimClip';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {countUp, enterAt} from '../../../../src/shared/motion';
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

/** REHOOK — escalating reveal: 15 MB header freeze bars (Manim); keyboard stays alive on the Romacs side. */
export const RehookScene: FC = () => {
  const frame = useCurrentFrame();
  const cNow = cue('rehook', 0);
  const cHeader = cue('rehook', 5);
  const c184 = cue('rehook', 6);
  const c128 = cue('rehook', 12);

  const shellIn = enterAt(frame, cNow, 24);
  const titleIn = enterAt(frame, cNow, 20);
  const chartIn = enterAt(frame, cHeader, 20);
  const gnuSecs = countUp(frame, c184, 40, 1.84);
  const romacsMs = countUp(frame, c128, 36, 12.8);
  const aliveIn = enterAt(frame, c128, 18);

  return (
    <Layout beatIndex={3}>
      <StagePanel
        enter={shellIn}
        title={
          <>
            <DevIcon name="emacs" size={52} />
            <span style={{...monoLabel(DARK.paper), fontSize: 30}}>15 MB HEADER</span>
          </>
        }
        right={<span style={monoLabel(DARK.muted)}>OPEN IT</span>}
      >
        <div style={{...monoLabel(DARK.red), fontSize: 34, opacity: titleIn}}>NOW THE FREEZE</div>

        <div
          style={{
            marginTop: 26,
            backgroundColor: '#FFFFFF',
            borderRadius: 20,
            padding: 18,
            opacity: chartIn,
            transform: `translateY(${(1 - chartIn) * 24}px)`,
          }}
        >
          <div style={{width: '100%', height: 440, overflow: 'hidden'}}>
            <div style={{width: '100%', height: '100%', transform: 'scale(2.8)', transformOrigin: '50% 52%'}}>
              <ManimClip clipId="freeze-bars" beat="rehook" startFrame={cHeader} height={440} frameless />
            </div>
          </div>
        </div>

        <div style={{marginTop: 34, display: 'flex', gap: 48, alignItems: 'flex-end'}}>
          <div>
            <div style={monoLabel(DARK.red)}>GNU FREEZE</div>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 76,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: DARK.red,
              }}
            >
              {gnuSecs.toFixed(2)}s
            </div>
          </div>
          <div>
            <div style={monoLabel(DARK.greenBright)}>ROMACS</div>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 76,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: DARK.greenBright,
              }}
            >
              {romacsMs.toFixed(1)}&nbsp;ms
            </div>
          </div>
        </div>

        <div style={{marginTop: 30, display: 'flex', alignItems: 'center', gap: 14, opacity: aliveIn}}>
          <Keyboard size={40} weight="bold" color={DARK.greenBright} />
          <span style={monoLabel(DARK.paper)}>KEYBOARD KEEPS ANSWERING</span>
        </div>
      </StagePanel>
    </Layout>
  );
};
