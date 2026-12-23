import type {FC, ReactNode} from 'react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
import {Chip, MeterBar} from '../../../../src/shared/components/SceneKit';
import {CheckCircle} from '@phosphor-icons/react';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {COLORS} from '../constants';
import {countUp, enterAt, fmtInt, hit, tween, EASE_IN_OUT} from '../../../../src/shared/motion';
import {cue} from '../cues';

const mono = (color: string, size = 25): React.CSSProperties => ({
  fontFamily: monoFontFamily,
  fontSize: size,
  fontWeight: 700,
  letterSpacing: 2,
  color,
  lineHeight: 1.15,
});

const VIOLET = '#7A5AF8';

const CatchChip: FC<{
  enter: number;
  strikeP?: number;
  zoomPhase?: number;
  children: ReactNode;
}> = ({enter, strikeP, zoomPhase = 0, children}) => {
  const frame = useCurrentFrame();
  const zoom = 1 + 0.02 * Math.sin(frame / 33 + zoomPhase);
  return (
  <span
    style={{
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      padding: '22px 30px',
      borderRadius: 999,
      border: `2px solid ${COLORS.cardBorder}`,
      backgroundColor: COLORS.card,
      boxShadow: '0 8px 20px rgba(13,15,20,0.08)',
      opacity: enter,
      transform: `translateY(${(1 - enter) * 20}px) scale(${enter * zoom})`,
    }}
  >
    {children}
    {strikeP !== undefined ? (
      <span
        style={{
          position: 'absolute',
          left: 16,
          right: 16,
          top: '54%',
          height: 6,
          borderRadius: 3,
          backgroundColor: COLORS.error,
          transform: `scaleX(${strikeP})`,
          transformOrigin: 'left center',
        }}
      />
    ) : null}
  </span>
  );
  };

/**
 * PAYOFF (final drop) — verdict split: collapsed green freeze meter vs the
 * long violet GNU meter (3× count-up slams on “3”), then the fine-print
 * chips land one by one across the bottom, strikes drawing through TTY/macOS.
 */
export const PayoffScene: FC = () => {
  const frame = useCurrentFrame();
  const cFreezes = cue('payoff', 0);
  const cVanish = cue('payoff', 2);
  const c3 = cue('payoff', 11);
  const cLinux = cue('payoff', 17);
  const cTTY = cue('payoff', 20);
  const cMac = cue('payoff', 21);
  const c600 = cue('payoff', 23);

  const shellIn = enterAt(frame, cFreezes, 24);
  const freezeBar = tween(frame, cFreezes, 40, 0, 1, EASE_IN_OUT);
  const vanishIn = enterAt(frame, cVanish, 20);
  const vanishHit = hit(frame, cVanish, 9, 0.6);
  const lispBar = tween(frame, c3, 46, 0, 1, EASE_IN_OUT);
  const threeCount = countUp(frame, c3, 30, 3);
  const threeHit = hit(frame, c3, 10, 0.65);
  const linuxIn = enterAt(frame, cLinux, 20);
  const ttyIn = enterAt(frame, cTTY, 16);
  const ttyStrike = tween(frame, cTTY, 20, 0, 1, EASE_IN_OUT);
  const macIn = enterAt(frame, cMac, 16);
  const macStrike = tween(frame, cMac, 20, 0, 1, EASE_IN_OUT);
  const linesIn = enterAt(frame, c600, 20);
  const linesCount = Math.round(countUp(frame, c600, 36, 600000));
  const fineDim = tween(frame, cLinux, 24, 1, 0.55, EASE_IN_OUT);
  const zoomLeft = 1 + 0.013 * Math.sin(frame / 43 + 1.1);
  const zoomRight = 1 + 0.015 * Math.sin(frame / 39 + 3.3);

  return (
    <Layout beatIndex={5}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 826, height: 1087, opacity: shellIn, paddingTop: 110}}>
        {/* verdict row */}
        <div style={{display: 'flex', gap: 36, alignItems: 'stretch'}}>
          <div
            style={{
              width: 470,
              backgroundColor: COLORS.card,
              border: `2px solid ${COLORS.cardBorder}`,
              borderRadius: 28,
              padding: '28px 30px',
              boxShadow: '0 14px 32px rgba(13,15,20,0.10)',
              transform: `scale(${zoomLeft})`,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
              <span style={{transform: `scale(${1 + 0.08 * vanishHit})`, display: 'inline-flex'}}>
                <IconBadge icon={CheckCircle} tone="pass" size={84} radius={24} />
              </span>
              <div style={{fontFamily: headingFontFamily, fontSize: 60, fontWeight: 700, color: COLORS.ink, lineHeight: 1.05}}>
                Freezes
                <br />
                nearly vanish
              </div>
            </div>
            <div style={{...mono(COLORS.pass, 24), marginTop: 22, opacity: vanishIn}}>FREEZE METER</div>
            <div style={{marginTop: 10}}>
              <MeterBar value={Math.max(0.055, freezeBar * 0.055)} color={COLORS.pass} height={30} track="#DDD5C0" />
            </div>
          </div>

          <div
            style={{
              flex: 1,
              opacity: fineDim,
              backgroundColor: COLORS.card,
              border: `2px solid ${COLORS.cardBorder}`,
              borderRadius: 28,
              padding: '28px 30px',
              boxShadow: '0 14px 32px rgba(13,15,20,0.10)',
              transform: `scale(${zoomRight})`,
            }}
          >
            <div style={mono(VIOLET, 24)}>PURE LISP LOOPS</div>
            <div
              style={{
                fontFamily: headingFontFamily,
                fontSize: 118,
                fontWeight: 700,
                letterSpacing: '-0.04em',
                lineHeight: 1,
                color: VIOLET,
                transform: `scale(${1 + 0.07 * threeHit})`,
                transformOrigin: 'left center',
                marginTop: 8,
              }}
            >
              {threeCount.toFixed(0)}×
            </div>
            <div style={{...mono(COLORS.secondary, 23), marginTop: 4}}>
              GNU NATIVE-COMP FASTER THERE
            </div>
            <div style={{marginTop: 14}}>
              <MeterBar value={lispBar} color={VIOLET} height={30} track="#DDD5C0" />
            </div>
            <div style={{marginTop: 12, display: 'flex', alignItems: 'center', gap: 12, opacity: lispBar}}>
              <DevIcon name="emacs" size={52} />
              <span style={mono(COLORS.ink, 24)}>GNU EMACS WINS THIS ONE</span>
            </div>
          </div>
        </div>

        {/* fine print chips */}
        <div style={{...mono(COLORS.error, 24), marginTop: 110}}>AND THE FINE PRINT</div>
        <div style={{marginTop: 22, display: 'flex', flexWrap: 'wrap', gap: 18, width: 790}}>
          <CatchChip enter={linuxIn} zoomPhase={0.5}>
            <DevIcon name="linux" size={48} />
            <span style={mono(COLORS.ink, 26)}>LINUX-ONLY</span>
          </CatchChip>
          <CatchChip enter={ttyIn} strikeP={ttyStrike} zoomPhase={2.4}>
            <span style={mono(COLORS.ink, 26)}>NO TTY</span>
          </CatchChip>
          <CatchChip enter={macIn} strikeP={macStrike} zoomPhase={4.1}>
            <span style={mono(COLORS.ink, 26)}>NO MACOS</span>
          </CatchChip>
          <CatchChip enter={linesIn} zoomPhase={5.8}>
            <span style={{fontFamily: headingFontFamily, fontSize: 42, fontWeight: 700, color: COLORS.rust, lineHeight: 1}}>
              −{fmtInt(linesCount)}
            </span>
            <span style={mono(COLORS.ink, 26)}>LINES CUT</span>
          </CatchChip>
        </div>
        <div style={{...mono(COLORS.secondary, 23), marginTop: 26, opacity: linesIn}}>
          NOT CHASING GNU PARITY — ON PURPOSE
        </div>
      </div>
    </Layout>
  );
};
