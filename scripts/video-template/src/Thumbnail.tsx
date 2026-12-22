import type {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from './constants';
import {headingFontFamily} from '../../../src/shared/fonts';
import {
  ThumbBackdrop,
  ThumbBuddy,
  ThumbKicker,
} from '../../../src/shared/components/ThumbnailKit';

/**
 * Static 1-frame TikTok / Shorts cover (`<slug>-thumbnail`, House Style §G v3.14).
 * SCAFFOLD ONLY — replace entirely in Phase 2 with a FRESH, bold,
 * topic-matched poster built from the rolled archetype family:
 *   python scripts/thumbnail_roll.py <slug>
 * Design the cover around THIS video's hero object / numbers / named marks
 * (v3.13) — never copy the previous video's layout, skin, or palette.
 * Keep only the frame: 1080×1920, copy inside x 102..978, clear of the top
 * y 0..220 strip and bottom y 1620..1920 platform bar, kicker + unclipped
 * PixelBuddy. Record `Thumbnail archetype: <id>` in script.md.
 */
export const Thumbnail: FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.canvas, overflow: 'hidden'}}>
      <ThumbBackdrop>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(${COLORS.grid} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.grid} 1px, transparent 1px)`,
            backgroundSize: '44px 44px',
          }}
        />
        <div style={{position: 'absolute', left: 102, top: 520, width: 876}}>
          <ThumbKicker />
          <div
            style={{
              marginTop: 44,
              fontFamily: headingFontFamily,
              fontWeight: 700,
              fontSize: 120,
              lineHeight: 0.95,
              letterSpacing: '-0.045em',
              color: COLORS.ink,
            }}
          >
            Design this cover
            <br />
            for the topic.
          </div>
          <div
            style={{
              marginTop: 36,
              fontFamily: headingFontFamily,
              fontWeight: 600,
              fontSize: 40,
              lineHeight: 1.2,
              color: COLORS.secondary,
            }}
          >
            Roll the archetype, build the hero, ship bold.
          </div>
        </div>
      </ThumbBackdrop>
      <ThumbBuddy size={110} tilt={-4} style={{right: 130, top: 452}} />
    </AbsoluteFill>
  );
};
