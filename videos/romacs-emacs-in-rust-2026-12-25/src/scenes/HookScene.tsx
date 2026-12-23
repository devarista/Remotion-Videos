import type {FC, ReactNode} from 'react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {countUp, easeProgress, enterAt, hit} from '../../../../src/shared/motion';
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

const CodeRows: FC<{children?: ReactNode}> = () => {
  const frame = useCurrentFrame();
  const widths = [0.82, 0.64, 0.91, 0.47, 0.74, 0.58];
  const blink = frame % 60 < 34 ? 1 : 0.15;
  return (
    <div style={{marginTop: 8}}>
      {widths.map((w, i) => (
        <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24}}>
          <span style={{...monoLabel(DARK.faint), fontSize: 23, width: 44, textAlign: 'right'}}>
            {120 + i * 7}
          </span>
          <div
            style={{
              height: 17,
              borderRadius: 8,
              width: `${w * 560}px`,
              backgroundColor: i === 2 ? DARK.violet : '#2A3752',
              opacity: 0.85,
            }}
          />
        </div>
      ))}
      <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 4}}>
        <span style={{...monoLabel(DARK.faint), fontSize: 23, width: 44, textAlign: 'right'}}>126</span>
        <span style={{fontFamily: monoFontFamily, fontSize: 27, color: DARK.muted}}>typing</span>
        <span
          style={{
            width: 14,
            height: 30,
            backgroundColor: DARK.red,
            opacity: blink,
            borderRadius: 2,
          }}
        />
      </div>
    </div>
  );
};

/** HOOK — micro-hook: freeze bar races to 11.6 s, then the Rust answer (10.3 ms) mask-reveals in. */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();
  const cEmacs = cue('hook', 0);
  const cFroze = cue('hook', 1);
  const cRust = cue('hook', 5);
  const cAnswered = cue('hook', 8);
  const c10 = cue('hook', 10);

  const shellIn = enterAt(frame, cEmacs, 24);
  const freezeSecs = countUp(frame, cFroze, 44, 11.6);
  const barP = easeProgress(frame, cFroze, 50);
  const frozeHit = hit(frame, cFroze, 8, 0.6);
  const rustIn = enterAt(frame, cRust, 20);
  const answerP = easeProgress(frame, cAnswered, 36);
  const tenIn = enterAt(frame, c10, 18);

  return (
    <Layout beatIndex={0}>
      <StagePanel
        enter={shellIn}
        title={
          <>
            <DevIcon name="emacs" size={52} />
            <span style={{...monoLabel(DARK.paper), fontSize: 30}}>GNU EMACS</span>
          </>
        }
        right={<span style={monoLabel(DARK.muted)}>xdisp.c · 40K lines</span>}
      >
        <CodeRows />
        <div style={{marginTop: 56}}>
          <div style={monoLabel(DARK.red)}>UI FREEZE</div>
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 176,
              fontWeight: 700,
              letterSpacing: '-0.04em',
              lineHeight: 1,
              color: DARK.red,
              transform: `scale(${1 + 0.05 * frozeHit})`,
              transformOrigin: 'left center',
              marginTop: 6,
            }}
          >
            {freezeSecs.toFixed(1)}s
          </div>
          <div
            style={{
              marginTop: 18,
              width: 754,
              height: 26,
              borderRadius: 13,
              backgroundColor: '#1B2233',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${barP * 100}%`,
                height: '100%',
                borderRadius: 13,
                backgroundColor: DARK.red,
              }}
            />
          </div>
        </div>
        <div
          style={{
            marginTop: 64,
            display: 'flex',
            alignItems: 'center',
            gap: 22,
            opacity: tenIn,
            clipPath: `inset(0 ${(1 - answerP) * 100}% 0 0)`,
          }}
        >
          <span style={{opacity: rustIn}}>
            <DevIcon name="rust" size={84} />
          </span>
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 104,
              fontWeight: 700,
              letterSpacing: '-0.04em',
              lineHeight: 1,
              color: DARK.greenBright,
            }}
          >
            10.3&nbsp;ms
          </span>
          <span style={monoLabel(DARK.paper)}>ROMACS<br />ANSWERS</span>
        </div>
      </StagePanel>
    </Layout>
  );
};
