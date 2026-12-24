import type {FC} from 'react';
import {CheckCircle, GitPullRequest, UserPlus} from '@phosphor-icons/react';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';

export interface HeroPrCardProps {
  /** 0–1 stroke-draw progress for the diff lines. */
  diffProgress?: number;
  /** 'none' shows the dashed empty owner slot; 'attached' shows the owner chip. */
  owner?: 'none' | 'attached';
  /** 'open' = blue OPEN chip; 'merged' = green MERGED chip + check. */
  state?: 'open' | 'merged';
  /** Base render width in px (internal layout scales from 560). */
  width?: number;
}

const DIFF_WIDTHS = [410, 290, 460, 230];
const DIFF_SIGNS = ['+', '−', '+', '+'] as const;

/**
 * THE hero object (Pipeline v4.1 hero-object continuity): one illustrated
 * AI pull-request card that acts through all seven beats — written here,
 * queued, measured, reached, fixed, merged. Same asset every beat; scenes
 * change its context (gate, bars, reviewer, owner chip), never its identity.
 * Rendered at a fixed 560×252 box and scaled by the parent wrapper, so the
 * card's bbox stays inside every container it sits in (v3.11).
 */
export const HeroPrCard: FC<HeroPrCardProps> = ({
  diffProgress = 1,
  owner = 'none',
  state = 'open',
  width = 560,
}) => {
  const scale = width / 560;
  const merged = state === 'merged';
  const chipColor = merged ? COLORS.pass : COLORS.accent;
  const chipBg = merged ? COLORS.passSoft : COLORS.accentSoft;

  return (
    <div
      style={{
        width: 560,
        height: 252,
        transform: `scale(${scale})`,
        transformOrigin: 'top left',
        backgroundColor: '#FFFFFF',
        border: `2px solid ${merged ? 'rgba(24,180,107,0.5)' : 'rgba(47,91,255,0.3)'}`,
        borderRadius: 18,
        boxShadow: '0 10px 24px rgba(18,32,58,0.10)',
        padding: '20px 24px',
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
            backgroundColor: COLORS.accentSoft,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <GitPullRequest size={26} weight="bold" color={COLORS.accent} />
        </span>
        <span
          style={{
            fontFamily: monoFontFamily,
            fontWeight: 700,
            fontSize: 23,
            color: COLORS.ink,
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
            color: chipColor,
            backgroundColor: chipBg,
            borderRadius: 999,
            padding: '5px 14px',
            whiteSpace: 'nowrap',
          }}
        >
          {merged ? (
            <CheckCircle size={20} weight="fill" color={COLORS.pass} />
          ) : null}
          {merged ? 'MERGED' : 'OPEN'}
        </span>
      </div>

      {/* title */}
      <div
        style={{
          fontFamily: headingFontFamily,
          fontWeight: 700,
          fontSize: 31,
          lineHeight: '36px',
          color: COLORS.ink,
          marginTop: 12,
          whiteSpace: 'nowrap',
        }}
      >
        feat: add retry logic
      </div>

      {/* diff lines — stroke-drawn by clip width as diffProgress advances */}
      <div style={{marginTop: 12, position: 'relative', height: 52}}>
        {DIFF_WIDTHS.map((w, i) => {
          const p = Math.min(1, Math.max(0, diffProgress * DIFF_WIDTHS.length - i));
          const minus = DIFF_SIGNS[i] === '−';
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 0,
                top: i * 13,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                width: w + 30,
                overflow: 'hidden',
              }}
            >
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontWeight: 700,
                  fontSize: 17,
                  lineHeight: '17px',
                  width: 18,
                  color: minus ? COLORS.error : COLORS.pass,
                }}
              >
                {DIFF_SIGNS[i]}
              </span>
              <span
                style={{
                  display: 'block',
                  height: 9,
                  borderRadius: 5,
                  width: w * p,
                  backgroundColor: minus
                    ? 'rgba(239,68,68,0.55)'
                    : 'rgba(24,180,107,0.45)',
                }}
              />
            </div>
          );
        })}
      </div>

      {/* footer: size bar + owner slot */}
      <div
        style={{
          marginTop: 10,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <div style={{flexGrow: 1}}>
          <div
            style={{
              height: 12,
              borderRadius: 6,
              backgroundColor: 'rgba(13,15,20,0.08)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: '78%',
                borderRadius: 6,
                backgroundColor: merged ? COLORS.pass : COLORS.error,
                opacity: 0.75,
              }}
            />
          </div>
          <div
            style={{
              fontFamily: monoFontFamily,
              fontSize: 17,
              color: COLORS.secondary,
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
              color: COLORS.pass,
              backgroundColor: COLORS.passSoft,
              border: '2px solid rgba(24,180,107,0.45)',
              borderRadius: 999,
              padding: '7px 14px',
              whiteSpace: 'nowrap',
            }}
          >
            <CheckCircle size={20} weight="fill" color={COLORS.pass} />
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
              color: COLORS.error,
              border: '2px dashed rgba(239,68,68,0.55)',
              borderRadius: 999,
              padding: '7px 14px',
              whiteSpace: 'nowrap',
            }}
          >
            <UserPlus size={19} weight="bold" color={COLORS.error} />
            NO OWNER
          </span>
        )}
      </div>
    </div>
  );
};
