import type {FC} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {ManimClip} from '../../../../src/shared/components/ManimClip';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {easeProgress, enterAt, springPop} from '../../../../src/shared/motion';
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

/** DELAY 2 — bigger question + reveal: 40K-line C file wall dims as the parse skips it; Manim bars land 181×. */
export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const cSo = cue('delay2', 0);
  const cParsing = cue('delay2', 6);
  const cC = cue('delay2', 10);
  const c108 = cue('delay2', 13);
  const c181 = cue('delay2', 21);

  const shellIn = enterAt(frame, cSo, 24);
  const questionP = easeProgress(frame, cSo, 30);
  const wallP = easeProgress(frame, cParsing, 150);
  const cIn = enterAt(frame, cC, 16);
  const chartIn = enterAt(frame, c108, 20);
  const stamp = springPop(frame, fps, c181, 14, 230, 0.6);

  const rows = [0.9, 0.62, 0.78, 0.5, 0.85, 0.66, 0.94, 0.55, 0.72, 0.6, 0.88, 0.52];

  return (
    <Layout beatIndex={2}>
      <StagePanel
        enter={shellIn}
        title={
          <>
            <DevIcon name="emacs" size={52} />
            <span style={{...monoLabel(DARK.paper), fontSize: 30}}>SAME FILE</span>
          </>
        }
        right={<span style={monoLabel(DARK.muted)}>NEW ENGINE</span>}
      >
        <div
          style={{
            ...monoLabel(DARK.muted),
            fontSize: 34,
            opacity: questionP,
            clipPath: `inset(0 ${(1 - questionP) * 100}% 0 0)`,
          }}
        >
          THE WHOLE TRICK?
        </div>

        <div style={{marginTop: 20, display: 'flex', alignItems: 'center', gap: 16, opacity: cIn}}>
          <DevIcon name="c" size={56} />
          <span style={monoLabel(DARK.paper)}>40,000 LINES OF C</span>
        </div>

        <div style={{marginTop: 18}}>
          {rows.map((w, i) => {
            const skipped = i / rows.length < wallP;
            return (
              <div
                key={i}
                style={{
                  height: 12,
                  borderRadius: 6,
                  width: `${w * 700}px`,
                  marginBottom: 9,
                  backgroundColor: skipped ? '#22304D' : '#3D547F',
                  opacity: skipped ? 0.45 : 0.95,
                }}
              />
            );
          })}
          <div style={{...monoLabel(DARK.faint), marginTop: 8}}>UNTOUCHED CHUNKS SKIPPED — NO FULL RESCAN</div>
        </div>

        <div
          style={{
            marginTop: 40,
            backgroundColor: '#FFFFFF',
            borderRadius: 20,
            padding: 18,
            opacity: chartIn,
            transform: `translateY(${(1 - chartIn) * 24}px)`,
          }}
        >
          <div style={{width: '100%', height: 340, overflow: 'hidden'}}>
            <div style={{width: '100%', height: '100%', transform: 'scale(2.6)', transformOrigin: '50% 47%'}}>
              <ManimClip clipId="parse-bars" beat="delay2" startFrame={c108} height={340} frameless />
            </div>
          </div>
        </div>

        {frame >= c181 ? (
          <div
            style={{
              position: 'absolute',
              right: 36,
              bottom: 470,
              transform: `rotate(-6deg) scale(${0.6 + 0.4 * Math.min(1, stamp)})`,
              opacity: Math.min(1, stamp * 2.2),
              backgroundColor: DARK.rust,
              color: '#FFFFFF',
              fontFamily: headingFontFamily,
              fontSize: 44,
              fontWeight: 700,
              padding: '14px 26px',
              borderRadius: 16,
              boxShadow: '0 10px 24px rgba(240,81,42,0.35)',
            }}
          >
            181× faster
          </div>
        ) : null}
      </StagePanel>
    </Layout>
  );
};
