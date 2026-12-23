import type {FC} from 'react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {easeProgress, enterAt} from '../../../../src/shared/motion';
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

const Meter: FC<{
  label: string;
  valueLabel: string;
  color: string;
  p: number;
  endLabel: React.ReactNode;
}> = ({label, valueLabel, color, p, endLabel}) => (
  <div style={{marginTop: 44}}>
    <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
      <span style={monoLabel(DARK.paper)}>{label}</span>
      <span style={{...monoLabel(color), opacity: p}}>{valueLabel}</span>
    </div>
    <div
      style={{
        marginTop: 14,
        width: 754,
        height: 30,
        borderRadius: 15,
        backgroundColor: '#1B2233',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 15,
          backgroundColor: color,
          transform: `scaleX(${p})`,
          transformOrigin: 'left center',
        }}
      />
    </div>
    <div style={{marginTop: 10, opacity: p}}>{endLabel}</div>
  </div>
);

const CatchChip: FC<{enter: number; strikeP?: number; children: React.ReactNode}> = ({
  enter,
  strikeP,
  children,
}) => (
  <span
    style={{
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      padding: '16px 24px',
      borderRadius: 999,
      border: `2px solid ${DARK.border}`,
      backgroundColor: '#101625',
      opacity: enter,
      transform: `translateY(${(1 - enter) * 18}px)`,
    }}
  >
    {children}
    {strikeP !== undefined ? (
      <span
        style={{
          position: 'absolute',
          left: 14,
          right: 14,
          top: '52%',
          height: 5,
          borderRadius: 3,
          backgroundColor: DARK.red,
          transform: `scaleX(${strikeP})`,
          transformOrigin: 'left center',
        }}
      />
    ) : null}
  </span>
);

/** PAYOFF — final drop: freezes collapse, pure-Lisp meter stays GNU-long; the catches enter as struck chips. */
export const PayoffScene: FC = () => {
  const frame = useCurrentFrame();
  const cFreezes = cue('payoff', 0);
  const cVanish = cue('payoff', 2);
  const cGNU = cue('payoff', 7);
  const c3 = cue('payoff', 11);
  const cLinux = cue('payoff', 17);
  const cTTY = cue('payoff', 20);
  const cMac = cue('payoff', 21);
  const c600 = cue('payoff', 23);

  const shellIn = enterAt(frame, cFreezes, 24);
  const freezeP = easeProgress(frame, cFreezes, 40);
  const vanishIn = enterAt(frame, cVanish, 18);
  const lispP = easeProgress(frame, c3, 44);
  const linuxIn = enterAt(frame, cLinux, 18);
  const ttyIn = enterAt(frame, cTTY, 14);
  const ttyStrike = easeProgress(frame, cTTY, 18);
  const macIn = enterAt(frame, cMac, 14);
  const macStrike = easeProgress(frame, cMac, 18);
  const linesIn = enterAt(frame, c600, 18);

  return (
    <Layout beatIndex={5}>
      <StagePanel
        enter={shellIn}
        title={
          <>
            <DevIcon name="rust" size={52} />
            <span style={{...monoLabel(DARK.paper), fontSize: 30}}>ROMACS, HONESTLY</span>
          </>
        }
        right={<span style={monoLabel(DARK.muted)}>THE CATCHES</span>}
      >
        <Meter
          label="FREEZE"
          valueLabel="≈ GONE"
          color={DARK.greenBright}
          p={Math.max(0.035, freezeP * 0.035)}
          endLabel={<span style={{...monoLabel(DARK.greenBright), opacity: vanishIn}}>NEARLY VANISH</span>}
        />
        <Meter
          label="PURE LISP LOOPS"
          valueLabel="GNU ≈ 3× FASTER"
          color={DARK.violet}
          p={lispP}
          endLabel={
            <span style={{display: 'inline-flex', alignItems: 'center', gap: 12, opacity: lispP}}>
              <DevIcon name="emacs" size={44} />
              <span style={monoLabel(DARK.paper)}>GNU NATIVE-COMP WINS HERE</span>
            </span>
          }
        />

        <div style={{...monoLabel(DARK.red), marginTop: 64}}>AND THE FINE PRINT</div>
        <div style={{marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 16}}>
          <CatchChip enter={linuxIn}>
            <DevIcon name="linux" size={46} />
            <span style={monoLabel(DARK.paper)}>LINUX-ONLY</span>
          </CatchChip>
          <CatchChip enter={ttyIn} strikeP={ttyStrike}>
            <span style={monoLabel(DARK.paper)}>NO TTY</span>
          </CatchChip>
          <CatchChip enter={macIn} strikeP={macStrike}>
            <span style={monoLabel(DARK.paper)}>NO MACOS</span>
          </CatchChip>
          <CatchChip enter={linesIn}>
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 34,
                fontWeight: 700,
                color: DARK.rust,
                lineHeight: 1,
              }}
            >
              −600,000
            </span>
            <span style={monoLabel(DARK.paper)}>LINES CUT</span>
          </CatchChip>
        </div>
        <div style={{...monoLabel(DARK.faint), marginTop: 22, opacity: linesIn}}>
          NOT CHASING GNU PARITY — ON PURPOSE
        </div>
      </StagePanel>
    </Layout>
  );
};
