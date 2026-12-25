import type {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {headingFontFamily, monoFontFamily} from '../../../src/shared/fonts';
import {PixelBuddy} from '../../../src/shared/components/PixelBuddy';
import {COLORS} from './constants';
import {HeroBinarySlab} from './scenes/HeroBinarySlab';

/**
 * Static 1-frame Shorts/TikTok cover (`<slug>-thumbnail`).
 *
 * LinearB v3.1 dark poster (rule 18): #121212 ground, flat grid floor,
 * ember glow top-right + copper glow bottom-left. The rolled
 * split-diptych archetype is overridden by rule 18's base reference.
 * Topic skin: binary size contrast — ember 9.3 MB vs coral 195 MB Pandoc,
 * no-TeX hook. All critical copy inside x120..960, y288..1248.
 */
export const Thumbnail: FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.ground, overflow: 'hidden'}}>
      {/* Flat grid floor. */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
      {/* Ember TR + copper BL glows. */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(900px 800px at 92% 0%, rgba(255,138,61,0.18), rgba(255,138,61,0) 65%), radial-gradient(900px 820px at 0% 100%, rgba(201,133,91,0.14), rgba(201,133,91,0) 65%)',
        }}
      />

      {/* Kicker. */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 300,
          fontFamily: monoFontFamily,
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: 3,
          color: COLORS.accent,
        }}
      >
        THE TECH PROFESSOR
      </div>

      {/* Headline. */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 348,
          fontFamily: headingFontFamily,
          fontSize: 156,
          fontWeight: 700,
          lineHeight: 1.02,
          color: COLORS.accent,
        }}
      >
        9.3 MB
      </div>
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 540,
          fontFamily: headingFontFamily,
          fontSize: 104,
          fontWeight: 700,
          lineHeight: 1.02,
          color: COLORS.text,
        }}
      >
        NO TEX?
      </div>

      {/* Support line. */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 800,
          fontFamily: monoFontFamily,
          fontSize: 24,
          fontWeight: 600,
          color: COLORS.muted,
        }}
      >
        <span style={{color: COLORS.negative}}>195 MB PANDOC</span>
        {' · 15.3x–49.7x'}
      </div>

      {/* Hero slabs: coral fat ghost behind, tilted ember slim slab. */}
      <div style={{position: 'absolute', left: 182, top: 984, opacity: 0.45}}>
        <HeroBinarySlab
          state="fat"
          width={420}
          label="pandoc"
          sizeChip="195 MB"
          tone="coral"
          lineProgress={0.85}
          showCursor={false}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 150,
          top: 960,
          transform: 'rotate(-7deg)',
          transformOrigin: 'top left',
        }}
      >
        <HeroBinarySlab
          state="slim"
          width={420}
          label="weavon"
          sizeChip="9.3 MB"
          tone="ember"
          lineProgress={1}
        />
      </div>

      {/* Footer badge. */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 1215,
          fontFamily: monoFontFamily,
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: 2,
          color: COLORS.text,
          border: `1.5px solid ${COLORS.accent}`,
          borderRadius: 999,
          padding: '10px 18px',
          backgroundColor: 'rgba(18,18,18,0.55)',
        }}
      >
        WHY THE SMALL ONE?
      </div>

      <PixelBuddy size={88} style={{left: 820, top: 1120}} />
    </AbsoluteFill>
  );
};
