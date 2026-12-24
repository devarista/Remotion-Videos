import type {FC} from 'react';
import {useCurrentFrame} from 'remotion';
import {CheckCircle, GitPullRequest, UserPlus} from '@phosphor-icons/react';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';

export interface PhysicalPrCardProps {
  /** 0..1 stroke-draw progress for the diff lines. */
  diffProgress?: number;
  /** 'none' shows the dashed empty owner slot; 'attached' shows the lime owner pill. */
  owner?: 'none' | 'attached';
  /** 'open' = amber OPEN chip; 'merged' = lime MERGED chip + check. */
  state?: 'open' | 'merged';
  /** Rendered width in px (internal layout scales from the 560 base box). */
  width?: number;
  /** 3D tilt in degrees; the parent wrapper must provide perspective. */
  tiltX?: number;
  tiltY?: number;
}

const DIFF_WIDTHS = [410, 290, 460, 230];
const DIFF_SIGNS = ['+', '−', '+', '+'] as const;

const LIME = '#FF8A3D';
const AMBER = '#C9855B';
const RED = '#EA868E';

/**
 * Metallic PR slab for the v3 example-style format. Rendered at a fixed
 * 560x252 box and scaled/tilted by transform from the top-left origin, so
 * callers size their wrapper to `${width} x ${252 * width / 560}` and give
 * it `perspective` when tilt is used.
 */
export const PhysicalPrCard: FC<PhysicalPrCardProps> = ({
  diffProgress = 1,
  owner = 'none',
  state = 'open',
  width = 560,
  tiltX = 0,
  tiltY = 0,
}) => {
  const frame = useCurrentFrame();
  const scale = width / 560;
  const merged = state === 'merged';
  const attached = owner === 'attached';
  const glowColor = merged || attached ? LIME : AMBER;
  const cursorOpacity = frame % 36 < 20 ? 1 : 0;

  return (
    <div
      style={{
        width: 560,
        height: 252,
        transform: `scale(${scale}) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
        transformOrigin: 'top left',
        background: 'linear-gradient(145deg,#26262A,#171717 55%,#1E1E1E)',
        border: '1.5px solid rgba(255,255,255,0.14)',
        borderRadius: 18,
        boxShadow:
          '0 18px 40px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.12)',
        padding: '18px 24px',
        boxSizing: 'border-box',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* underglow ellipse inside the bottom edge (static, state-colored) */}
      <div
        style={{
          position: 'absolute',
          bottom: 6,
          left: '12%',
          width: '76%',
          height: 18,
          borderRadius: '50%',
          background: `radial-gradient(ellipse, ${glowColor} 0%, transparent 70%)`,
          filter: 'blur(6px)',
          opacity: 0.8,
        }}
      />

      {/* header */}
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <span
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            backgroundColor: '#26262A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <GitPullRequest size={26} weight="bold" color="#EDEDED" />
        </span>
        <span
          style={{
            fontFamily: monoFontFamily,
            fontWeight: 700,
            fontSize: 23,
            color: '#EDEDED',
            whiteSpace: 'nowrap',
          }}
        >
          PR #4821
        </span>
        <span
          style={{
            marginLeft: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            fontFamily: monoFontFamily,
            fontWeight: 700,
            fontSize: 20,
            letterSpacing: 1,
            color: merged ? '#0A0F05' : '#A3A3A3',
            backgroundColor: merged ? LIME : '#26262A',
            borderRadius: 999,
            padding: '5px 14px',
            whiteSpace: 'nowrap',
          }}
        >
          {merged ? <CheckCircle size={20} weight="fill" color="#0A0F05" /> : null}
          {merged ? 'MERGED' : 'OPEN'}
        </span>
      </div>

      {/* title */}
      <div
        style={{
          fontFamily: headingFontFamily,
          fontWeight: 700,
          fontSize: 31,
          lineHeight: '34px',
          color: '#EDEDED',
          marginTop: 12,
          whiteSpace: 'nowrap',
        }}
      >
        feat: add retry logic
      </div>

      {/* diff lines — transform-drawn by scaleX as diffProgress advances */}
      <div style={{marginTop: 12, position: 'relative', height: 62}}>
        {DIFF_WIDTHS.map((w, i) => {
          const p = Math.min(1, Math.max(0, diffProgress * 4 - i));
          const minus = DIFF_SIGNS[i] === '−';
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 0,
                top: i * 16,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontWeight: 700,
                  fontSize: 17,
                  lineHeight: '17px',
                  width: 18,
                  flexShrink: 0,
                  color: minus ? RED : LIME,
                }}
              >
                {DIFF_SIGNS[i]}
              </span>
              <span
                style={{
                  display: 'block',
                  width: w,
                  height: 9,
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    display: 'block',
                    width: '100%',
                    height: '100%',
                    borderRadius: 5,
                    transform: `scaleX(${p})`,
                    transformOrigin: 'left center',
                    backgroundColor: minus
                      ? 'rgba(234,134,142,0.7)'
                      : 'rgba(255,138,61,0.85)',
                  }}
                />
              </span>
            </div>
          );
        })}
        {/* blinking cursor after the last diff line */}
        <div
          style={{
            position: 'absolute',
            left: 264,
            top: 48,
            width: 10,
            height: 18,
            backgroundColor: '#FFFFFF',
            opacity: cursorOpacity,
          }}
        />
      </div>

      {/* footer: size bar + owner slot */}
      <div style={{marginTop: 10, display: 'flex', alignItems: 'center', gap: 16}}>
        <div style={{flexGrow: 1}}>
          <div
            style={{
              height: 12,
              borderRadius: 6,
              backgroundColor: '#26262A',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: '100%',
                borderRadius: 6,
                transform: 'scaleX(0.78)',
                transformOrigin: 'left center',
                backgroundColor: merged ? LIME : '#A3A3A3',
              }}
            />
          </div>
          <div
            style={{
              fontFamily: monoFontFamily,
              fontSize: 17,
              color: '#A3A3A3',
              marginTop: 5,
              whiteSpace: 'nowrap',
            }}
          >
            412 lines changed
          </div>
        </div>
        {attached ? (
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontFamily: monoFontFamily,
              fontWeight: 700,
              fontSize: 19,
              letterSpacing: 1,
              color: '#0A0F05',
              backgroundColor: LIME,
              borderRadius: 999,
              padding: '7px 14px',
              whiteSpace: 'nowrap',
            }}
          >
            <CheckCircle size={20} weight="fill" color="#0A0F05" />
            ANA · OWNER
          </span>
        ) : (
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontFamily: monoFontFamily,
              fontWeight: 700,
              fontSize: 19,
              letterSpacing: 1,
              color: AMBER,
              backgroundColor: 'rgba(201,133,91,0.08)',
              border: '2px dashed rgba(201,133,91,0.6)',
              borderRadius: 999,
              padding: '7px 14px',
              whiteSpace: 'nowrap',
            }}
          >
            <UserPlus size={19} weight="bold" color={AMBER} />
            NO OWNER
          </span>
        )}
      </div>
    </div>
  );
};
