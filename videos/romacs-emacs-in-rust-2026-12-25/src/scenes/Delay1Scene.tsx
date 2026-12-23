import type {FC} from 'react';
import {ArrowRight, Code, Eye, MagnifyingGlass, Moon, Terminal} from '@phosphor-icons/react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
import {Chip, MeterBar, ToneBadge} from '../../../../src/shared/components/SceneKit';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {COLORS} from '../constants';
import {countUp, easeProgress, enterAt, fmtInt, hit, tween, EASE_IN_OUT} from '../../../../src/shared/motion';
import {cue} from '../cues';

const mono = (color: string, size = 26): React.CSSProperties => ({
  fontFamily: monoFontFamily,
  fontSize: size,
  fontWeight: 700,
  letterSpacing: 2,
  color,
  lineHeight: 1.15,
});

/**
 * DELAY 1 (mini-payoff, midnight scenario) — split stage, no wrapper:
 * left column = 3 A.M. stall (moon badge, sync→dead chips, one-thread stack
 * of three separate mini-cards); right column = search panel where the
 * 5,000-file count rolls up and 88 ms collapses to 2.5 ms (Remotion-native).
 */
export const Delay1Scene: FC = () => {
  const frame = useCurrentFrame();
  const cPicture = cue('delay1', 0);
  const cSync = cue('delay1', 4);
  const cStops = cue('delay1', 8);
  const cKeyboard = cue('delay1', 12);
  const cRomacs = cue('delay1', 14);
  const cFiles = cue('delay1', 19);
  const c88 = cue('delay1', 22);
  const c25 = cue('delay1', 25);

  const shellIn = enterAt(frame, cPicture, 24);
  const clockP = easeProgress(frame, cPicture, 30);
  const syncIn = enterAt(frame, cSync, 18);
  const deadIn = enterAt(frame, cStops, 18);
  const deadHit = hit(frame, cStops, 9, 0.6);
  const panelIn = enterAt(frame, cRomacs, 26);
  const filesCount = Math.round(countUp(frame, cFiles, 52, 5000));
  const ms88 = countUp(frame, c88, 26, 88);
  const bar88 = tween(frame, c88, 44, 0, 1, EASE_IN_OUT);
  const ms25 = countUp(frame, c25, 30, 2.5);
  const bar25 = tween(frame, c25, 30, 0, 1, EASE_IN_OUT);
  const payoffHit = hit(frame, c25, 9, 0.6);
  const floatPanel = Math.sin(frame / 30) * 5;
  const zoomPanel = 1 + 0.015 * Math.sin(frame / 41 + 1.3);

  const stack = [
    {label: 'REDISPLAY', sub: 'draws the screen', at: cStops},
    {label: 'SYNTAX', sub: 'scans the file', at: cKeyboard},
    {label: 'LISP EVAL', sub: 'runs your code', at: cKeyboard + 12},
  ];

  return (
    <Layout beatIndex={1}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 826, height: 1087, opacity: shellIn, paddingTop: 130}}>
        {/* left: the stall */}
        <div style={{position: 'absolute', left: 0, top: 130, width: 400}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: clockP, clipPath: `inset(0 ${(1 - clockP) * 100}% 0 0)`}}>
            <IconBadge icon={Moon} tone="ink" size={84} radius={22} />
            <span style={{fontFamily: headingFontFamily, fontSize: 64, fontWeight: 700, letterSpacing: '-0.03em', color: COLORS.ink, lineHeight: 1}}>
              3:00 A.M.
            </span>
          </div>

          <div style={{marginTop: 30, display: 'flex', alignItems: 'center', gap: 12, opacity: syncIn}}>
            <Chip tone="ink" mono size={24}>sync starts</Chip>
            <ArrowRight size={32} weight="bold" color={COLORS.error} style={{opacity: deadIn}} />
            <span style={{transform: `scale(${1 + 0.08 * deadHit})`, display: 'inline-flex'}}>
              <Chip tone="red" mono size={24}>keyboard dead</Chip>
            </span>
          </div>

          <div style={{marginTop: 38, position: 'relative'}}>
            {stack.map((s, i) => {
              const p = enterAt(frame, s.at, 20);
              return (
                <div
                  key={s.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    backgroundColor: COLORS.card,
                    border: `2px solid ${COLORS.cardBorder}`,
                    borderRadius: 20,
                    padding: '16px 20px',
                    marginBottom: 16,
                    marginLeft: i * 18,
                    opacity: p,
                    transform: `translateY(${(1 - p) * 22}px) scale(${1 + 0.013 * Math.sin(frame / 37 + i * 1.9)})`,
                    boxShadow: '0 8px 20px rgba(13,15,20,0.08)',
                  }}
                >
                  <ToneBadge icon={i === 0 ? Eye : i === 1 ? Code : Terminal} tone="blue" size={52} radius={16} />
                  <div>
                    <div style={{...mono(COLORS.ink, 26)}}>{s.label}</div>
                    <div style={{...mono(COLORS.secondary, 21), marginTop: 3}}>{s.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{...mono(COLORS.error, 23), marginTop: 6, opacity: deadIn}}>ALL ON ONE THREAD — EVERYTHING WAITS</div>
        </div>

        {/* right: the search payoff */}
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: 430,
            width: 392,
            backgroundColor: COLORS.card,
            border: `2px solid ${COLORS.cardBorder}`,
            borderRadius: 28,
            padding: '28px 30px',
            boxShadow: '0 16px 36px rgba(13,15,20,0.12)',
            opacity: panelIn,
            transform: `translateY(${(1 - panelIn) * 30 + floatPanel}px) scale(${zoomPanel})`,
            clipPath: `inset(0 0 ${(1 - panelIn) * 100}% 0)`,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <IconBadge icon={MagnifyingGlass} tone="accent" size={54} radius={16} />
            <span style={mono(COLORS.ink, 28)}>FUZZY SEARCH</span>
          </div>
          <div style={{marginTop: 26}}>
            <span style={{fontFamily: headingFontFamily, fontSize: 58, fontWeight: 700, color: COLORS.ink, letterSpacing: '-0.02em'}}>
              {fmtInt(filesCount)}
            </span>{' '}
            <span style={mono(COLORS.secondary, 26)}>FILES</span>
          </div>
          <div style={{marginTop: 30}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
              <span style={mono(COLORS.error, 24)}>GNU</span>
              <span style={{...mono(COLORS.error, 30), opacity: bar88}}>{ms88.toFixed(0)} ms</span>
            </div>
            <div style={{marginTop: 8}}>
              <MeterBar value={bar88} color={COLORS.error} height={22} track="#DDD5C0" />
            </div>
          </div>
          <div style={{marginTop: 26}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
              <span style={mono(COLORS.pass, 24)}>ROMACS</span>
              <span
                style={{
                  ...mono(COLORS.pass, 34),
                  opacity: bar25,
                  transform: `scale(${1 + 0.1 * payoffHit})`,
                  display: 'inline-block',
                }}
              >
                {ms25.toFixed(1)} ms
              </span>
            </div>
            <div style={{marginTop: 8}}>
              <MeterBar value={Math.max(0.05, bar25 * 0.05)} color={COLORS.pass} height={22} track="#DDD5C0" />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};
