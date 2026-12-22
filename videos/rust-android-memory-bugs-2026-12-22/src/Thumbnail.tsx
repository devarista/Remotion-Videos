import type {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from './constants';
import {headingFontFamily, monoFontFamily} from '../../../src/shared/fonts';
import {DevIcon} from '../../../src/shared/components/DevIcon';
import {ThumbBuddy} from '../../../src/shared/components/ThumbnailKit';

/**
 * v3.15 cover — terminal-frame macro-number split (research-backed rebuild;
 * supersedes the rejected v3.14 pale split-diptych). Modelled on the
 * Fireship/terminal + number-first teardowns from deep research
 * (2026-12-22): near-black ground #0D1117 (never pure black), ONE dominant
 * number hero per side, ≤5 hook words, white heavy type with hard shadows,
 * red/green as REGION FILLS only (never color-on-color text), all critical
 * copy inside y 288..1248 / x 120..960 (cross-platform safe zone).
 *
 * Roll: terminal-frame 5/9 (raw pick split-diptych skipped — last two
 * recorded). Facts (script.md / Google Security Blog Nov 13, 2025):
 * C/C++ ~1,000 memory-safety bugs per million lines vs Rust 0.2; hook
 * "Google didn't rewrite Android. Its memory-bug rate still fell over
 * 1,000-fold." Marks: C++ + Rust Ferris (v3.13).
 */
export const Thumbnail: FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#0D1117', overflow: 'hidden'}}>
      {/* left: deep crimson fill (C++ danger region) */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: '50%',
          height: '100%',
          background: 'linear-gradient(180deg, #4A0E0E 0%, #2A0808 100%)',
        }}
      />
      {/* right: deep teal fill (Rust safe region) */}
      <div
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          width: '50%',
          height: '100%',
          background: 'linear-gradient(180deg, #0B3D2E 0%, #07231B 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 0,
          width: 4,
          height: '100%',
          marginLeft: -2,
          background: '#FFFFFF',
          opacity: 0.35,
        }}
      />

      {/* kicker — inside cross-platform safe band (y≥288) */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 300,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          fontFamily: monoFontFamily,
          fontWeight: 600,
          fontSize: 27,
          letterSpacing: 5,
          color: '#FFFFFF',
          whiteSpace: 'nowrap',
        }}
      >
        <span
          style={{
            width: 20,
            height: 20,
            borderRadius: 5,
            backgroundColor: COLORS.rustBright,
            flexShrink: 0,
          }}
        />
        THE TECH PROFESSOR
      </div>

      {/* LEFT — C++ side */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          top: 410,
          width: 420,
          textAlign: 'center',
        }}
      >
        <div style={{display: 'flex', justifyContent: 'center'}}>
          <DevIcon name="cplusplus" size={140} />
        </div>
        <div
          style={{
            marginTop: 18,
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 128,
            lineHeight: 0.9,
            letterSpacing: '-0.05em',
            color: '#FFFFFF',
            textShadow: '6px 6px 0 rgba(0,0,0,0.65)',
            whiteSpace: 'nowrap',
          }}
        >
          1,000
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 64,
            lineHeight: 1,
            letterSpacing: '-0.02em',
            color: '#FFFFFF',
            textShadow: '4px 4px 0 rgba(0,0,0,0.65)',
          }}
        >
          BUGS
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: monoFontFamily,
            fontWeight: 600,
            fontSize: 27,
            letterSpacing: 1.5,
            color: '#FFB3B3',
            whiteSpace: 'nowrap',
          }}
        >
          PER 1M LINES · C++
        </div>
      </div>

      {/* RIGHT — Rust side */}
      <div
        style={{
          position: 'absolute',
          right: 60,
          top: 410,
          width: 420,
          textAlign: 'center',
        }}
      >
        <div style={{display: 'flex', justifyContent: 'center'}}>
          <DevIcon name="rust" size={140} />
        </div>
        <div
          style={{
            marginTop: 18,
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 128,
            lineHeight: 0.9,
            letterSpacing: '-0.05em',
            color: '#FFFFFF',
            textShadow: '6px 6px 0 rgba(0,0,0,0.65)',
            whiteSpace: 'nowrap',
          }}
        >
          0.2
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 64,
            lineHeight: 1,
            letterSpacing: '-0.02em',
            color: '#FFFFFF',
            textShadow: '4px 4px 0 rgba(0,0,0,0.65)',
          }}
        >
          BUGS
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: monoFontFamily,
            fontWeight: 600,
            fontSize: 27,
            letterSpacing: 1.5,
            color: '#A7F3D0',
            whiteSpace: 'nowrap',
          }}
        >
          PER 1M LINES · RUST
        </div>
      </div>

      {/* center VS badge — clear gap above the digits */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 430,
          transform: 'translateX(-50%) rotate(-4deg)',
          width: 118,
          height: 118,
          borderRadius: 59,
          backgroundColor: COLORS.rust,
          border: '6px solid #FFFFFF',
          boxShadow: '0 16px 36px rgba(0,0,0,0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: headingFontFamily,
          fontWeight: 700,
          fontSize: 50,
          letterSpacing: '-0.02em',
          color: '#FFFFFF',
        }}
      >
        VS
      </div>

      {/* verdict hook — 4 words, inside y≤1248 safe band */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          right: 120,
          top: 1020,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 84,
            lineHeight: 0.98,
            letterSpacing: '-0.04em',
            color: '#FFFFFF',
            textShadow: '5px 5px 0 rgba(0,0,0,0.65)',
            whiteSpace: 'nowrap',
          }}
        >
          BUG COUNT
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 84,
            lineHeight: 0.98,
            letterSpacing: '-0.04em',
            color: COLORS.rustBright,
            textShadow: '5px 5px 0 rgba(0,0,0,0.65)',
            whiteSpace: 'nowrap',
          }}
        >
          JUST CRASHED.
        </div>
      </div>
      <ThumbBuddy size={96} tilt={-4} style={{right: 120, top: 288}} />
    </AbsoluteFill>
  );
};
