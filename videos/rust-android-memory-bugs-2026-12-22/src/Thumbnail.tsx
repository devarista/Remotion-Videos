import type {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from './constants';
import {headingFontFamily, monoFontFamily} from '../../../src/shared/fonts';
import {
  ThumbBackdrop,
  ThumbBuddy,
  ThumbKicker,
} from '../../../src/shared/components/ThumbnailKit';
import {DevIcon} from '../../../src/shared/components/DevIcon';
import {AndroidMark, OldRoomsArt, NewWingArt} from './illustrations';

/**
 * v3.14 cover — split-diptych (rolled 4/9 from seed
 * `rust-android-memory-bugs-2026-12-22`, skipped none).
 * Two stacked worlds: top = old C/C++ rooms (red bug density ~1,000/MLOC),
 * bottom = new Rust wing (green, 0.2/MLOC) with Ferris. Headline bridges
 * the seam. Copy from approved hook/verdict only: "Google didn't rewrite
 * Android. Its memory-bug rate still fell over 1,000-fold." (Security Blog
 * Nov 13, 2025: ~1,000 vs 0.2 per MLOC, <20% of total in 2025.)
 * Frame: copy inside x 102..978, clear y 0..220 / y 1620..1920.
 */
export const Thumbnail: FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.canvas, overflow: 'hidden'}}>
      <ThumbBackdrop background="#F6F3EC">
        {/* graph paper, very light */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(${COLORS.grid} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.grid} 1px, transparent 1px)`,
            backgroundSize: '44px 44px',
            opacity: 0.7,
          }}
        />

        {/* TOP panel — old rooms / C++ bug density (red family = wrong/bad) */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 0,
            height: 920,
            background:
              'linear-gradient(180deg, #FDECEC 0%, #F6F3EC 78%)',
            borderBottom: '3px solid rgba(239,68,68,0.35)',
          }}
        />
        {/* red bug dots burst, top panel */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 300, height: 260}}>
          {[
            [120, 30], [230, 90], [340, 20], [470, 80], [590, 30], [710, 100],
            [820, 40], [170, 150], [300, 180], [440, 140], [580, 190], [700, 150],
          ].map(([x, y], i) => (
            <span
              key={i}
              style={{
                position: 'absolute',
                left: x,
                top: y,
                width: 22,
                height: 22,
                borderRadius: 11,
                backgroundColor: COLORS.error,
                opacity: 0.85,
              }}
            />
          ))}
        </div>

        <div style={{position: 'absolute', left: 102, top: 252, width: 876}}>
          <ThumbKicker color={COLORS.error} />
          <div
            style={{
              marginTop: 26,
              fontFamily: headingFontFamily,
              fontWeight: 700,
              fontSize: 148,
              lineHeight: 0.92,
              letterSpacing: '-0.045em',
              color: COLORS.ink,
              whiteSpace: 'nowrap',
            }}
          >
            1,000 bugs
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: monoFontFamily,
              fontWeight: 600,
              fontSize: 30,
              letterSpacing: 1.2,
              color: COLORS.error,
              whiteSpace: 'nowrap',
            }}
          >
            PER MILLION LINES · C++
          </div>
        </div>

        {/* house tile sits on the seam (old rooms art, large) */}
        <div
          style={{
            position: 'absolute',
            left: 560,
            top: 640,
            width: 420,
            height: 250,
          }}
        >
          <OldRoomsArt />
        </div>

        {/* BOTTOM panel — new wing / Rust (green family = fix) */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 920,
            bottom: 0,
            background:
              'linear-gradient(180deg, #F6F3EC 0%, #E4F7EE 55%, #D2F0DF 100%)',
          }}
        />

        <div style={{position: 'absolute', left: 102, top: 980, width: 520}}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <DevIcon name="rust" size={92} />
            <span
              style={{
                fontFamily: monoFontFamily,
                fontWeight: 600,
                fontSize: 28,
                letterSpacing: 1.4,
                color: '#0E8A54',
              }}
            >
              NEW WING · RUST
            </span>
          </div>
          <div
            style={{
              marginTop: 26,
              fontFamily: headingFontFamily,
              fontWeight: 700,
              fontSize: 190,
              lineHeight: 0.9,
              letterSpacing: '-0.05em',
              color: '#0E8A54',
              whiteSpace: 'nowrap',
            }}
          >
            0.2
          </div>
          <div
            style={{
              fontFamily: headingFontFamily,
              fontWeight: 700,
              fontSize: 44,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: COLORS.ink,
            }}
          >
            per million lines
          </div>
        </div>

        {/* new-wing art right of the number */}
        <div
          style={{
            position: 'absolute',
            right: 90,
            top: 1020,
            width: 360,
            height: 214,
          }}
        >
          <NewWingArt />
        </div>

        {/* verdict line bridging the seam copy */}
        <div
          style={{
            position: 'absolute',
            left: 102,
            right: 102,
            top: 1410,
            display: 'flex',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <AndroidMark size={76} />
          <div
            style={{
              fontFamily: headingFontFamily,
              fontWeight: 700,
              fontSize: 52,
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
              color: COLORS.ink,
              whiteSpace: 'nowrap',
            }}
          >
            No rewrite. <span style={{color: COLORS.rust}}>1,000× fewer bugs.</span>
          </div>
        </div>
      </ThumbBackdrop>
      <ThumbBuddy size={110} tilt={-4} style={{right: 118, top: 838}} />
    </AbsoluteFill>
  );
};
