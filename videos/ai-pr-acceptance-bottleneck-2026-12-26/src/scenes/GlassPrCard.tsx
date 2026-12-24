import type {FC} from 'react';
import {useCurrentFrame} from 'remotion';
import {CheckCircle, GitPullRequest, UserPlus} from '@phosphor-icons/react';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';

export interface GlassPrCardProps {
  /** 0..1 stroke-draw progress for the diff lines. */
  diffProgress?: number;
  /** 'none' shows the dashed empty owner slot; 'attached' shows the owner chip. */
  owner?: 'none' | 'attached';
  /** 'open' = blue OPEN chip; 'merged' = green MERGED chip + check. */
  state?: 'open' | 'merged';
  /** Rendered width in px (internal layout scales from the 560 base box). */
  width?: number;
  /** 3D tilt in degrees; the parent wrapper must provide perspective. */
  tiltX?: number;
  tiltY?: number;
}

const DIFF_WIDTHS = [410, 290, 460, 230];
const DIFF_SIGNS = ['+', '−', '+', '+'] as const;

const INK = '#EAF0FF';
const MUTED = '#8FA3C8';
const BLUE = '#5B8CFF';
const GREEN = '#2BD47E';
const RED = '#FF5A5A';

/**
 * Dark glass PR card for the new cinematic format. Rendered at a fixed
 * 560x252 box and scaled/tilted by transform from the top-left origin, so
 * callers size their wrapper to `${width} x ${252 * width / 560}`.
 */
export const GlassPrCard: FC<GlassPrCardProps> = ({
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
  const cursorOpacity = frame % 36 < 20 ? 1 : 0;

  return (
    <div
      style={{
        width: 560,
        height: 252,
        transform: `scale(${scale}) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
        transformOrigin: 'top left',
        backgroundColor: 'rgba(13,20,38,0.85)',
        border: '1.5px solid rgba(255,255,255,0.18)',
        borderRadius: 20,
        boxShadow: '0 32px 80px rgba(0,0,0,0.55), 0 8px 24px rgba(0,0,0,0.35)',
        padding: '18px 24px',
        boxSizing: 'border-box',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* header */}
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <span
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            backgroundColor: 'rgba(91,140,255,0.18)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <GitPullRequest size={26} weight="bold" color={BLUE} />
        </span>
        <span
          style={{
            fontFamily: monoFontFamily,
            fontWeight: 700,
            fontSize: 23,
            color: INK,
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
            color: merged ? GREEN : BLUE,
            backgroundColor: merged ? 'rgba(43,212,126,0.16)' : 'rgba(47,91,255,0.18)',
            borderRadius: 999,
            padding: '5px 14px',
            whiteSpace: 'nowrap',
          }}
        >
          {merged ? <CheckCircle size={20} weight="fill" color={GREEN} /> : null}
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
          color: INK,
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
                  color: minus ? RED : GREEN,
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
                    backgroundColor: minus ? 'rgba(255,90,90,0.75)' : 'rgba(43,212,126,0.75)',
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
            height: 16,
            backgroundColor: INK,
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
              backgroundColor: 'rgba(255,255,255,0.10)',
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
                backgroundColor: merged ? GREEN : RED,
              }}
            />
          </div>
          <div
            style={{
              fontFamily: monoFontFamily,
              fontSize: 17,
              color: MUTED,
              marginTop: 5,
              whiteSpace: 'nowrap',
            }}
          >
            412 lines changed
          </div>
        </div>
        {owner === 'attached' ? (
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontFamily: monoFontFamily,
              fontWeight: 700,
              fontSize: 19,
              color: GREEN,
              backgroundColor: 'rgba(43,212,126,0.14)',
              border: '1.5px solid rgba(43,212,126,0.45)',
              borderRadius: 999,
              padding: '7px 14px',
              whiteSpace: 'nowrap',
            }}
          >
            <CheckCircle size={20} weight="fill" color={GREEN} />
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
              color: RED,
              backgroundColor: 'rgba(255,90,90,0.08)',
              border: '2px dashed rgba(255,90,90,0.65)',
              borderRadius: 999,
              padding: '7px 14px',
              whiteSpace: 'nowrap',
            }}
          >
            <UserPlus size={19} weight="bold" color={RED} />
            NO OWNER
          </span>
        )}
      </div>
    </div>
  );
};
