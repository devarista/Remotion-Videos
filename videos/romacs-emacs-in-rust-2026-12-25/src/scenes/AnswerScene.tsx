import type {FC} from 'react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {enterAt, tween} from '../../../../src/shared/motion';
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

const Box: FC<{
  border: string;
  title: string;
  sub: string;
  enter: number;
  children?: React.ReactNode;
}> = ({border, title, sub, enter, children}) => (
  <div
    style={{
      border: `2px solid ${border}`,
      borderRadius: 24,
      padding: '34px 32px',
      backgroundColor: '#101625',
      opacity: enter,
      transform: `translateY(${(1 - enter) * 26}px)`,
      clipPath: `inset(0 ${(1 - enter) * 24}% 0 0)`,
    }}
  >
    <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
      {children}
      <span
        style={{
          fontFamily: headingFontFamily,
          fontSize: 52,
          fontWeight: 700,
          letterSpacing: '-0.02em',
          color: DARK.paper,
          lineHeight: 1,
        }}
      >
        {title}
      </span>
    </div>
    <div style={{...monoLabel(DARK.muted), marginTop: 12}}>{sub}</div>
  </div>
);

const Connector: FC<{p: number; color: string}> = ({p, color}) => (
  <svg width="48" height="64" viewBox="0 0 48 64" style={{display: 'block', margin: '2px 0 2px 54px'}}>
    <path
      d="M24 4 V52 M12 40 L24 54 L36 40"
      fill="none"
      stroke={color}
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      pathLength={100}
      strokeDasharray={100}
      strokeDashoffset={100 * (1 - p)}
    />
  </svg>
);

/** ANSWER — mechanism: three tiers stroke-draw into place (main VM → worker VMs → GPU thread). */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();
  const cEmacs = cue('answer', 0);
  const cSearch = cue('answer', 8);
  const cWorker = cue('answer', 13);
  const cFrames = cue('answer', 16);
  const cGPU = cue('answer', 21);

  const shellIn = enterAt(frame, cEmacs, 24);
  const mainIn = enterAt(frame, cEmacs, 22);
  const conn1 = tween(frame, cSearch, 26, 0, 1);
  const workerIn = enterAt(frame, cWorker, 22);
  const conn2 = tween(frame, cFrames, 26, 0, 1);
  const gpuIn = enterAt(frame, cGPU, 22);

  return (
    <Layout beatIndex={4}>
      <StagePanel
        enter={shellIn}
        title={
          <>
            <DevIcon name="rust" size={52} />
            <span style={{...monoLabel(DARK.paper), fontSize: 30}}>ROMACS ARCHITECTURE</span>
          </>
        }
        right={<span style={monoLabel(DARK.muted)}>3 TIERS</span>}
      >
        <Box border={DARK.violet} title="Main VM" sub="EMACS LISP · SEQUENTIAL · YOUR KEYS" enter={mainIn}>
          <DevIcon name="emacs" size={64} />
        </Box>
        <Connector p={conn1} color={DARK.blue} />
        <Box border={DARK.blue} title="Worker VMs" sub="SEARCH · PARSING · SYNCS · OFF THE MAIN THREAD" enter={workerIn} />
        <Connector p={conn2} color={DARK.paper} />
        <Box border={DARK.paper} title="GPU Thread" sub="WGPU · IMMUTABLE FRAME SNAPSHOTS" enter={gpuIn} />
        <div style={{...monoLabel(DARK.faint), marginTop: 26, opacity: gpuIn}}>
          MULTITHREADED SYSTEM · SEQUENTIAL LISP
        </div>
      </StagePanel>
    </Layout>
  );
};
