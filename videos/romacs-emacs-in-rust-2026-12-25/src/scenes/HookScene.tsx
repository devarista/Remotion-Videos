import type {FC} from 'react';
import {useCurrentFrame} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {DevIcon} from '../../../../src/shared/components/DevIcon';
import {PixelBuddy} from '../../../../src/shared/components/PixelBuddy';
import {MeterBar} from '../../../../src/shared/components/SceneKit';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {COLORS} from '../constants';
import {countUp, easeProgress, enterAt, hit, tween, EASE_IN_OUT} from '../../../../src/shared/motion';
import {cue} from '../cues';

const mono = (color: string, size = 27): React.CSSProperties => ({
  fontFamily: monoFontFamily,
  fontSize: size,
  fontWeight: 700,
  letterSpacing: 2.2,
  color,
  lineHeight: 1.15,
});

/**
 * HOOK (micro-hook) — no card: faint code rows drift behind a giant freeze
 * readout; the “11.6s” slams on “froze”, then spotlight shifts as the Rust
 * answer (10.3 ms) mask-reveals beside Ferris. Living highlight sweep moves
 * down the code rows; PixelBuddy hops on the impact word.
 */
export const HookScene: FC = () => {
  const frame = useCurrentFrame();
  const cEmacs = cue('hook', 0);
  const cFroze = cue('hook', 1);
  const cRust = cue('hook', 5);
  const cAnswered = cue('hook', 8);
  const c10 = cue('hook', 10);

  const headIn = enterAt(frame, cEmacs, 22);
  const freezeSecs = countUp(frame, cFroze, 46, 11.6);
  const barP = tween(frame, cFroze, 52, 0, 1, EASE_IN_OUT);
  const frozeHit = hit(frame, cFroze, 9, 0.6);
  const rustIn = enterAt(frame, cRust, 22);
  const answerP = easeProgress(frame, cAnswered, 38);
  const tenIn = enterAt(frame, c10, 20);
  const tenHit = hit(frame, c10, 9, 0.6);
  // Spotlight: the freeze number dims once the answer owns the frame.
  const focusDim = tween(frame, c10, 26, 1, 0.5);
  const buddyHop = -7 * hit(frame, cFroze + 3, 9, 0.55) - 5 * hit(frame, c10 + 3, 9, 0.55);
  const floatRust = Math.sin(frame / 26) * 7;
  const zoomSubject = 1 + 0.014 * Math.sin(frame / 43);
  const zoomFreeze = 1 + 0.012 * Math.sin(frame / 47 + 2.1);
  const zoomAnswer = 1 + 0.016 * Math.sin(frame / 39 + 4.0);
  const activeRow = Math.floor(frame / 16) % 8;
  const rows = [0.86, 0.62, 0.94, 0.5, 0.78, 0.66, 0.9, 0.56];

  return (
    <Layout beatIndex={0}>
      {/* faint code rows with a travelling highlight sweep (kept clear of the subject row) */}
      <div style={{position: 'absolute', left: 0, top: 560, width: 826, opacity: 0.4}}>
        {rows.map((w, i) => (
          <div
            key={i}
            style={{
              height: 20,
              borderRadius: 10,
              width: `${w * 760}px`,
              marginBottom: 21,
              backgroundColor: i === activeRow ? COLORS.accentSoft : COLORS.grid,
              border: i === activeRow ? `2px solid ${COLORS.accent}` : '2px solid transparent',
              boxSizing: 'border-box',
            }}
          />
        ))}
      </div>

      {/* subject cluster */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 180,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          backgroundColor: COLORS.card,
          border: `2px solid ${COLORS.cardBorder}`,
          borderRadius: 24,
          padding: '20px 26px',
          boxShadow: '0 12px 28px rgba(13,15,20,0.10)',
          opacity: headIn,
          transform: `translateY(${(1 - headIn) * 24}px) scale(${zoomSubject})`,
        }}
      >
        <DevIcon name="emacs" size={96} />
        <div>
          <div style={{fontFamily: headingFontFamily, fontSize: 52, fontWeight: 700, color: COLORS.ink, lineHeight: 1}}>
            GNU Emacs
          </div>
          <div style={{...mono(COLORS.secondary, 24), marginTop: 8}}>xdisp.c · 40,000 LINES</div>
        </div>
      </div>

      <PixelBuddy
        size={104}
        hop={buddyHop}
        tilt={-4}
        style={{position: 'absolute', right: 0, top: 792, opacity: headIn}}
      />

      {/* the freeze — its own wrapper card */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 360,
          width: 826,
          backgroundColor: COLORS.card,
          border: `2px solid ${COLORS.cardBorder}`,
          borderRadius: 28,
          padding: '30px 36px',
          boxSizing: 'border-box',
          boxShadow: '0 16px 36px rgba(13,15,20,0.10)',
          opacity: focusDim,
          transform: `scale(${zoomFreeze})`,
        }}
      >
        <div style={mono(COLORS.error)}>UI FREEZE</div>
        <div
          style={{
            fontFamily: headingFontFamily,
            fontSize: 230,
            fontWeight: 700,
            letterSpacing: '-0.045em',
            lineHeight: 0.95,
            color: COLORS.error,
            transform: `scale(${1 + 0.05 * frozeHit})`,
            transformOrigin: 'left center',
          }}
        >
          {freezeSecs.toFixed(1)}s
        </div>
        <div style={{marginTop: 22, width: 754}}>
          <MeterBar value={barP} color={COLORS.error} height={34} track="#DDD5C0" />
        </div>
      </div>

      {/* the answer — its own wrapper card */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 806,
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          backgroundColor: COLORS.card,
          border: `2px solid ${COLORS.cardBorder}`,
          borderRadius: 24,
          padding: '20px 28px',
          boxShadow: '0 12px 28px rgba(13,15,20,0.10)',
          opacity: tenIn,
          clipPath: `inset(0 ${(1 - answerP) * 100}% 0 0)`,
          transform: `scale(${zoomAnswer})`,
        }}
      >
        <span style={{opacity: rustIn, transform: `translateY(${floatRust}px)`, display: 'inline-flex'}}>
          <DevIcon name="rust" size={120} />
        </span>
        <div>
          <div
            style={{
              fontFamily: headingFontFamily,
              fontSize: 118,
              fontWeight: 700,
              letterSpacing: '-0.04em',
              lineHeight: 1,
              color: COLORS.pass,
              transform: `scale(${1 + 0.06 * tenHit})`,
              transformOrigin: 'left center',
            }}
          >
            10.3&nbsp;ms
          </div>
          <div style={{...mono(COLORS.ink, 25), marginTop: 6}}>ROMACS ANSWERS</div>
        </div>
      </div>
    </Layout>
  );
};
