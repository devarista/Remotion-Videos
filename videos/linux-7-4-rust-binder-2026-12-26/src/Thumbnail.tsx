import type {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {DevIcon} from '../../../src/shared/components/DevIcon';
import {headingFontFamily, monoFontFamily} from '../../../src/shared/fonts';

/**
 * Static 1-frame Shorts/TikTok cover (`<slug>-thumbnail`).
 * Thumbnail archetype: LinearB dark poster (House Style rule 18, v3.1) —
 * supersedes the reference-card/thumbnail-roll picks for new videos.
 * Modelled reference: ai-pr-acceptance-bottleneck-2026-12-26 cover
 * (Fireship/terminal macro-number poster): #121212 ground, flat grid,
 * ember/copper glows, giant ember numeral, coral second headline line,
 * mono stat subline, tilted mini glass card bottom-right.
 * Topic skin: Charcoal & Ember — Linux 7.4 deleted 11,470 lines of C
 * Binder; Rust is now the only Binder (76% -> <20% memory bugs).
 */
export const Thumbnail: FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#121212', overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(900px 800px at 92% 0%, rgba(255,138,61,0.18), rgba(255,138,61,0) 65%), radial-gradient(900px 820px at 0% 100%, rgba(201,133,91,0.14), rgba(201,133,91,0) 65%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: 102,
          top: 300,
          fontFamily: monoFontFamily,
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: 6,
          color: '#A3A3A3',
          whiteSpace: 'nowrap',
        }}
      >
        LINUX 7.4 · ANDROID IPC
      </div>

      <div
        style={{
          position: 'absolute',
          left: 102,
          top: 360,
          fontFamily: headingFontFamily,
          fontSize: 260,
          fontWeight: 700,
          lineHeight: 1,
          letterSpacing: -6,
          color: '#FF8A3D',
          fontVariantNumeric: 'tabular-nums',
          whiteSpace: 'nowrap',
        }}
      >
        11,470
      </div>

      <div
        style={{
          position: 'absolute',
          left: 102,
          top: 740,
          fontFamily: headingFontFamily,
          fontSize: 92,
          fontWeight: 700,
          lineHeight: 1.08,
          letterSpacing: -1,
          whiteSpace: 'nowrap',
        }}
      >
        <div style={{color: '#EDEDED'}}>C LINES GONE.</div>
        <div style={{color: '#EA868E'}}>RUST ONLY BINDER.</div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 102,
          top: 990,
          fontFamily: monoFontFamily,
          fontSize: 27,
          fontWeight: 600,
          letterSpacing: 2,
          color: '#A3A3A3',
          whiteSpace: 'nowrap',
        }}
      >
        76% → &lt;20% MEMORY BUGS · 2009—2026
      </div>

      <div
        style={{
          position: 'absolute',
          left: 560,
          top: 1280,
          width: 380,
          boxSizing: 'border-box',
          padding: '26px 28px',
          backgroundColor: '#1E1E1E',
          border: '1px solid rgba(255,255,255,0.18)',
          borderRadius: 20,
          transform: 'rotate(-4deg)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <DevIcon name="rust" size={34} />
          <span style={{fontFamily: headingFontFamily, fontSize: 36, fontWeight: 700, color: '#EDEDED'}}>
            BINDER
          </span>
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: monoFontFamily,
            fontSize: 19,
            letterSpacing: 2,
            color: '#A3A3A3',
          }}
        >
          ANDROID IPC · RUST
        </div>
        <div style={{marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10}}>
          <div style={{width: '72%', height: 10, borderRadius: 99, backgroundColor: '#FF8A3D'}} />
          <div style={{width: '52%', height: 10, borderRadius: 99, backgroundColor: '#3A3A40'}} />
          <div style={{width: '62%', height: 10, borderRadius: 99, backgroundColor: '#FF8A3D'}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
