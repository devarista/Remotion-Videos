import type {FC} from 'react';
import {COLORS} from '../theme';
import {headingFontFamily} from '../fonts';
import {DevIcon} from './DevIcon';

interface ComparisonBarsProps {
  /** 0..1 fill progress (1 = final state), animated with scaleX. */
  progress?: number;
  height?: number;
  labelsOpacity?: number;
}

const RUST_SHARE = 65000 / 35000000; // 0.1857% — drawn at true scale

/**
 * One stacked true-scale bar: C fills ~99.8% in ink, Rust is the orange
 * sliver at the right end with a labelled callout. Fill uses `scaleX` so the
 * bar animates from 0 to its exact target percentage on the compositor.
 */
export const ComparisonBars: FC<ComparisonBarsProps> = ({
  progress = 1,
  height = 58,
  labelsOpacity = 1,
}) => {
  return (
    <div style={{width: '100%'}}>
      <div
        style={{
          display: 'flex',
          height,
          borderRadius: height / 2,
          overflow: 'hidden',
          backgroundColor: COLORS.grid,
        }}
      >
        <div
          style={{
            display: 'flex',
            height,
            width: '100%',
            transform: `scaleX(${progress})`,
            transformOrigin: 'left center',
          }}
        >
          <div
            style={{
              height,
              flex: `0 0 ${(1 - RUST_SHARE) * 100}%`,
              backgroundColor: COLORS.ink,
            }}
          />
          <div
            style={{
              height,
              flex: `0 0 ${Math.max(RUST_SHARE * 100, 0.34)}%`,
              backgroundColor: COLORS.rust,
            }}
          />
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: 18,
          fontFamily: headingFontFamily,
          fontSize: 32,
          fontWeight: 700,
          opacity: labelsOpacity,
        }}
      >
        <span
          style={{
            color: COLORS.ink,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <DevIcon name="c" size={44} />
          <span style={{color: COLORS.secondary, fontWeight: 600}}>99.8%</span>
        </span>
        <span
          style={{
            color: COLORS.rust,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <DevIcon name="rust" size={44} />
          <span style={{fontWeight: 600}}>0.2%</span>
        </span>
      </div>
    </div>
  );
};
