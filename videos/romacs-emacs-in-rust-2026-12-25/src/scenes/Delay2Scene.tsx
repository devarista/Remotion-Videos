import type {FC} from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {MeterBar} from '../../../../src/shared/components/SceneKit';
import {Stamp} from '../../../../src/shared/components/Stamp';
import {SparkleBurst} from '../../../../src/shared/components/SparkleBurst';
import {FileGlyph} from '../../../../src/shared/components/SceneKit';
import {WindowBar} from '../../../../src/shared/components/WindowBar';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {COLORS} from '../constants';
import {countUp, easeProgress, enterAt, hit, springPop, tween, EASE_IN_OUT} from '../../../../src/shared/motion';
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
 * DELAY 2 (bigger question → reveal) — the file itself is the stage: code
 * rows highlight-sweep and dim as untouched chunks get skipped, then a
 * native bar race (108 ms vs 0.594 ms true-scale) lands under the 181× stamp.
 */
export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const cSo = cue('delay2', 0);
  const cParsing = cue('delay2', 6);
  const cC = cue('delay2', 10);
  const c108 = cue('delay2', 13);
  const c594 = cue('delay2', 16);
  const c181 = cue('delay2', 21);

  const shellIn = enterAt(frame, cSo, 24);
  const questionP = easeProgress(frame, cSo, 32);
  const wallP = easeProgress(frame, cParsing, 230);
  const cIconIn = enterAt(frame, cC, 18);
  const gnuMs = countUp(frame, c108, 40, 108);
  const gnuBar = tween(frame, c108, 52, 0, 1, EASE_IN_OUT);
  const romMs = countUp(frame, c594, 34, 0.594);
  const romBar = tween(frame, c594, 34, 0, 1, EASE_IN_OUT);
  const stampScale = springPop(frame, fps, c181, 14, 230, 0.6);
  const stampHit = hit(frame, c181, 10, 0.6);
  const activeRow = Math.min(13, Math.floor(wallP * 14));
  const zoomWall = 1 + 0.011 * Math.sin(frame / 45 + 0.6);
  const zoomRace = 1 + 0.014 * Math.sin(frame / 41 + 2.8);

  const rows = [0.9, 0.62, 0.78, 0.5, 0.85, 0.66, 0.94, 0.55, 0.72, 0.6, 0.88, 0.52, 0.7, 0.58];

  return (
    <Layout beatIndex={2}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 826, height: 1087, opacity: shellIn}}>
        <div
          style={{
            ...mono(COLORS.secondary, 32),
            opacity: questionP,
            clipPath: `inset(0 ${(1 - questionP) * 100}% 0 0)`,
          }}
        >
          THE WHOLE TRICK?
        </div>

        <div style={{marginTop: 26, display: 'flex', alignItems: 'center', gap: 18}}>
          <span style={{opacity: cIconIn, transform: `translateY(${(1 - cIconIn) * 18}px)`, display: 'inline-flex'}}>
            <DevIcon name="c" size={84} />
          </span>
          <div>
            <div style={{fontFamily: headingFontFamily, fontSize: 56, fontWeight: 700, color: COLORS.ink, lineHeight: 1}}>
              40,000 lines
            </div>
            <div style={{...mono(COLORS.secondary, 24), marginTop: 6}}>ONE C FILE · PARSED ON EVERY EDIT</div>
          </div>
          <span style={{marginLeft: 'auto', opacity: cIconIn}}>
            <FileGlyph width={92} height={116} lines={5} color={COLORS.ink} fill={COLORS.accentSoft} />
          </span>
        </div>

        {/* file wall — its own editor-window wrapper */}
        <div
          style={{
            marginTop: 34,
            backgroundColor: COLORS.card,
            border: `2px solid ${COLORS.cardBorder}`,
            borderRadius: 24,
            overflow: 'hidden',
            boxShadow: '0 14px 32px rgba(13,15,20,0.10)',
            transform: `scale(${zoomWall})`,
          }}
        >
          <WindowBar title="xdisp.c" right="40,000 lines" />
          <div style={{padding: '22px 26px 18px'}}>
          {rows.map((w, i) => {
            const skipped = i < activeRow;
            const active = i === activeRow;
            return (
              <div
                key={i}
                style={{
                  height: 19,
                  borderRadius: 9,
                  width: `${w * 730}px`,
                  marginBottom: 14,
                  backgroundColor: active ? COLORS.accent : skipped ? COLORS.grid : '#C9CFD9',
                  opacity: skipped ? 0.4 : 1,
                  transform: active ? 'scaleX(1.02)' : 'scaleX(1)',
                  transformOrigin: 'left center',
                }}
              />
            );
          })}
          <div style={{...mono(COLORS.secondary, 23), marginTop: 8}}>
            UNTOUCHED CHUNKS SKIPPED — NO FULL RESCAN
          </div>
          </div>
        </div>

        {/* native bar race — its own wrapper card */}
        <div
          style={{
            marginTop: 40,
            position: 'relative',
            backgroundColor: COLORS.card,
            border: `2px solid ${COLORS.cardBorder}`,
            borderRadius: 24,
            padding: '28px 30px',
            boxShadow: '0 14px 32px rgba(13,15,20,0.10)',
            transform: `scale(${zoomRace})`,
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <span style={mono(COLORS.error, 25)}>GNU EMACS</span>
            <span style={{...mono(COLORS.error, 34), opacity: gnuBar}}>{gnuMs.toFixed(0)} ms</span>
          </div>
          <div style={{marginTop: 8}}>
            <MeterBar value={gnuBar} color={COLORS.error} height={30} track="#DDD5C0" />
          </div>
          <div style={{marginTop: 26, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <span style={mono(COLORS.pass, 25)}>ROMACS</span>
            <span
              style={{
                ...mono(COLORS.pass, 34),
                opacity: romBar,
                transform: `scale(${1 + 0.08 * hit(frame, c594, 9, 0.6)})`,
                display: 'inline-block',
              }}
            >
              {romMs.toFixed(3)} ms
            </span>
          </div>
          <div style={{marginTop: 8}}>
            <MeterBar value={Math.max(0.04, romBar * 0.04)} color={COLORS.pass} height={30} track="#DDD5C0" />
          </div>

          {frame >= c181 ? (
            <div style={{position: 'absolute', right: 150, top: -38}}>
              <Stamp scale={Math.min(1.15, stampScale) * (1 + 0.05 * stampHit)} rotate={-6}>
                181× faster
              </Stamp>
              <span style={{position: 'absolute', left: '50%', top: '50%'}}>
                <SparkleBurst
                  t={frame - c181}
                  dur={26}
                  items={[
                    {x: -120, y: -60, dx: -40, dy: -30, s: 26, color: COLORS.rust},
                    {x: 110, y: -70, dx: 36, dy: -26, s: 22, color: COLORS.accent},
                    {x: 130, y: 40, dx: 42, dy: 24, s: 24, color: COLORS.pass},
                    {x: -110, y: 50, dx: -38, dy: 28, s: 20, color: COLORS.rustBright},
                  ]}
                />
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </Layout>
  );
};
