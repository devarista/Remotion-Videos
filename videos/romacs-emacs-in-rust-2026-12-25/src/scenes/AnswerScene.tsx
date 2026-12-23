import type {FC} from 'react';
import {Cpu, Gear, GraphicsCard} from '@phosphor-icons/react';
import type {Icon} from '@phosphor-icons/react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {ToneBadge} from '../../../../src/shared/components/SceneKit';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {COLORS} from '../constants';
import {enterAt, hit, tween} from '../../../../src/shared/motion';
import {cue} from '../cues';

const mono = (color: string, size = 24): React.CSSProperties => ({
  fontFamily: monoFontFamily,
  fontSize: size,
  fontWeight: 700,
  letterSpacing: 2,
  color,
  lineHeight: 1.15,
});

const NodeCard: FC<{
  x: number;
  y: number;
  tone: 'ink' | 'blue' | 'orange';
  icon: Icon;
  title: string;
  sub: string;
  enter: number;
  pulse: number;
}> = ({x, y, tone, icon: Glyph, title, sub, enter, pulse}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: 400,
      backgroundColor: COLORS.card,
      border: `2px solid ${COLORS.cardBorder}`,
      borderRadius: 26,
      padding: '26px 28px',
      boxShadow: '0 16px 36px rgba(13,15,20,0.12)',
      opacity: enter,
      transform: `translateY(${(1 - enter) * 30}px) scale(${1 + 0.03 * pulse})`,
      clipPath: `inset(0 0 ${(1 - enter) * 100}% 0)`,
    }}
  >
    <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
      <ToneBadge icon={Glyph} tone={tone} size={72} radius={20} />
      <span style={{fontFamily: headingFontFamily,          fontSize: 42, fontWeight: 700, color: COLORS.ink, lineHeight: 1}}>
        {title}
      </span>
    </div>
    <div style={{...mono(COLORS.secondary, 23), marginTop: 14}}>{sub}</div>
  </div>
);

/**
 * ANSWER (bigger reveal) — three free-floating node cards on a diagonal,
 * linked by SVG paths that stroke-draw on their cues; each tier spotlights
 * (previous cards dim) as the narration reaches it.
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();
  const cEmacs = cue('answer', 0);
  const cSearch = cue('answer', 8);
  const cWorker = cue('answer', 13);
  const cFrames = cue('answer', 16);
  const cGPU = cue('answer', 21);

  const shellIn = enterAt(frame, cEmacs, 24);
  const mainIn = enterAt(frame, cEmacs, 24);
  const mainPulse = hit(frame, cEmacs, 10, 0.6);
  const conn1 = tween(frame, cSearch, 34, 0, 1);
  const workerIn = enterAt(frame, cWorker, 24);
  const workerPulse = hit(frame, cWorker, 10, 0.6);
  const conn2 = tween(frame, cFrames, 34, 0, 1);
  const gpuIn = enterAt(frame, cGPU, 24);
  const gpuPulse = hit(frame, cGPU, 10, 0.6);
  // Spotlight: earlier tiers dim as focus moves down the chain.
  const mainDim = tween(frame, cWorker, 24, 1, 0.62);
  const workerDim = tween(frame, cGPU, 24, 1, 0.62);

  const arrow = (tx: number, ty: number, color: string, p: number, key: string) => (
    <g key={key} opacity={p}>
      <path
        d={`M ${tx - 16} ${ty - 18} L ${tx} ${ty} L ${tx + 16} ${ty - 18}`}
        fill="none"
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );

  return (
    <Layout beatIndex={4}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 826, height: 1087, opacity: shellIn}}>
        <svg width="826" height="1087" viewBox="0 0 826 1087" style={{position: 'absolute', left: 0, top: 0}}>
          <path
            d="M 200 214 C 300 290, 470 300, 562 376"
            fill="none"
            stroke={COLORS.accent}
            strokeWidth="7"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={100}
            strokeDashoffset={100 * (1 - conn1)}
          />
          {arrow(570, 380, COLORS.accent, tween(frame, cSearch + 26, 10, 0, 1), 'a1')}
          <path
            d="M 520 558 C 420 648, 320 638, 232 712"
            fill="none"
            stroke={COLORS.ink}
            strokeWidth="7"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={100}
            strokeDashoffset={100 * (1 - conn2)}
          />
          {arrow(222, 716, COLORS.ink, tween(frame, cFrames + 26, 10, 0, 1), 'a2')}
        </svg>

        <div style={{opacity: mainDim}}>
          <NodeCard x={0} y={36} tone="ink" icon={Cpu} title="Main VM" sub="EMACS LISP · SEQUENTIAL · YOUR KEYS" enter={mainIn} pulse={mainPulse} />
        </div>
        <div
          style={{
            ...mono(COLORS.accent, 22),
            position: 'absolute',
            left: 448,
            top: 248,
            opacity: conn1,
          }}
        >
          SEARCH · PARSING
        </div>
        <div style={{opacity: workerDim}}>
          <NodeCard x={426} y={380} tone="blue" icon={Gear} title="Worker VMs" sub="SEARCH · PARSING · SYNCS" enter={workerIn} pulse={workerPulse} />
        </div>
        <div
          style={{
            ...mono(COLORS.ink, 22),
            position: 'absolute',
            left: 440,
            top: 692,
            opacity: conn2,
          }}
        >
          FRAMES OUT
        </div>
        <NodeCard x={0} y={724} tone="orange" icon={GraphicsCard} title="GPU Thread" sub="WGPU · FRAME SNAPSHOTS" enter={gpuIn} pulse={gpuPulse} />

        <div
          style={{
            ...mono(COLORS.secondary, 23),
            position: 'absolute',
            left: 430,
            top: 760,
            width: 396,
            opacity: gpuIn,
          }}
        >
          MULTITHREADED SYSTEM.
          <br />
          SEQUENTIAL LISP.
        </div>
      </div>
    </Layout>
  );
};
