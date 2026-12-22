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

/**
 * v3.14 cover — vs-arena variant of portrait-pop roll (rolled 6/9
 * portrait-pop from seed `rag-vs-fine-tuning-2026-12-20`; the script names
 * no household-name person, so per §G the honest variant is used: the
 * OpenAI mark as the authority hero instead of an invented face).
 * Two worlds collide at a diagonal seam: left = RAG open book (green win),
 * right = fine-tuning weights (red wrong-for-facts). Giant VS on the seam.
 * Copy from approved hook/verdict only: "OpenAI's own cookbook says
 * fine-tuning is the wrong way to teach facts." / "RAG is facts;
 * fine-tuning is form." Frame: copy inside x 102..978, clear y 0..220 /
 * y 1620..1920.
 */
export const Thumbnail: FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#0D0F14', overflow: 'hidden'}}>
      <ThumbBackdrop background="#0D0F14">
        {/* diagonal seam: left green-ink world, right rust-red world */}
        <div
          style={{
            position: 'absolute',
            left: -200,
            top: 0,
            width: '62%',
            height: '100%',
            background:
              'linear-gradient(135deg, #123528 0%, #0D0F14 62%)',
            transform: 'skewX(-8deg)',
            transformOrigin: 'top left',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: -200,
            top: 0,
            width: '52%',
            height: '100%',
            background:
              'linear-gradient(225deg, #3A1408 0%, #0D0F14 62%)',
            transform: 'skewX(-8deg)',
            transformOrigin: 'top right',
          }}
        />
        {/* seam glow line */}
        <div
          style={{
            position: 'absolute',
            left: '54%',
            top: -40,
            width: 6,
            height: 2000,
            background: COLORS.accentBright,
            transform: 'skewX(-8deg)',
            opacity: 0.9,
            boxShadow: '0 0 28px rgba(124,151,255,0.8)',
          }}
        />

        <div style={{position: 'absolute', left: 102, top: 252, width: 876}}>
          <ThumbKicker color="#FFFFFF" squareColor={COLORS.rustBright} />
        </div>

        {/* LEFT hero — RAG open book (green) */}
        <div style={{position: 'absolute', left: 102, top: 430, width: 430}}>
          <div
            style={{
              fontFamily: headingFontFamily,
              fontWeight: 700,
              fontSize: 150,
              lineHeight: 0.92,
              letterSpacing: '-0.045em',
              color: '#FFFFFF',
              whiteSpace: 'nowrap',
            }}
          >
            RAG
            <span style={{color: COLORS.pass}}> ✓</span>
          </div>
          <div
            style={{
              marginTop: 16,
              fontFamily: monoFontFamily,
              fontWeight: 600,
              fontSize: 29,
              letterSpacing: 1.2,
              color: COLORS.pass,
              whiteSpace: 'nowrap',
            }}
          >
            FACTS · OPEN BOOK
          </div>
          {/* open book glyph */}
          <svg
            width={300}
            height={190}
            viewBox="0 0 300 190"
            style={{marginTop: 30, display: 'block'}}
          >
            <path
              d="M150 38 C118 18 78 14 34 22 V148 C78 140 118 144 150 164 C182 144 222 140 266 148 V22 C222 14 182 18 150 38 Z"
              fill="#E4F7EE"
              stroke="#18B46B"
              strokeWidth="7"
              strokeLinejoin="round"
            />
            <path d="M150 38 V164" stroke="#18B46B" strokeWidth="6" />
            <line x1="56" y1="52" x2="128" y2="46" stroke="#0D0F14" strokeWidth="6" opacity="0.35" strokeLinecap="round" />
            <line x1="56" y1="78" x2="128" y2="72" stroke="#0D0F14" strokeWidth="6" opacity="0.35" strokeLinecap="round" />
            <line x1="56" y1="104" x2="118" y2="100" stroke="#0D0F14" strokeWidth="6" opacity="0.35" strokeLinecap="round" />
            <line x1="172" y1="46" x2="244" y2="52" stroke="#0D0F14" strokeWidth="6" opacity="0.35" strokeLinecap="round" />
            <line x1="172" y1="72" x2="244" y2="78" stroke="#0D0F14" strokeWidth="6" opacity="0.35" strokeLinecap="round" />
            <line x1="172" y1="100" x2="234" y2="104" stroke="#0D0F14" strokeWidth="6" opacity="0.35" strokeLinecap="round" />
          </svg>
        </div>

        {/* RIGHT hero — fine-tune weights (red ✗) */}
        <div
          style={{
            position: 'absolute',
            right: 102,
            top: 430,
            width: 400,
            textAlign: 'right',
          }}
        >
          <div
            style={{
              fontFamily: headingFontFamily,
              fontWeight: 700,
              fontSize: 92,
              lineHeight: 0.95,
              letterSpacing: '-0.04em',
              color: '#FFFFFF',
              whiteSpace: 'nowrap',
            }}
          >
            FINE-TUNE
          </div>
          <div
            style={{
              marginTop: 12,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              color: COLORS.error,
              fontFamily: headingFontFamily,
              fontWeight: 700,
              fontSize: 64,
              lineHeight: 1,
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 64,
                height: 64,
                borderRadius: 32,
                backgroundColor: COLORS.error,
                color: '#FFFFFF',
                fontSize: 40,
              }}
            >
              ✗
            </span>
            <span>wrong way</span>
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: monoFontFamily,
              fontWeight: 600,
              fontSize: 29,
              letterSpacing: 1.2,
              color: COLORS.error,
              whiteSpace: 'nowrap',
              textAlign: 'right',
            }}
          >
            FOR FACTS · FORM ONLY
          </div>
        </div>

        {/* center VS badge on the seam */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 830,
            transform: 'translateX(-50%) rotate(-4deg)',
            width: 210,
            height: 210,
            borderRadius: 105,
            backgroundColor: COLORS.accent,
            border: '6px solid #FFFFFF',
            boxShadow: '0 18px 40px rgba(13,15,20,0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 92,
            letterSpacing: '-0.03em',
            color: '#FFFFFF',
          }}
        >
          VS
        </div>

        {/* bottom verdict + authority mark */}
        <div
          style={{
            position: 'absolute',
            left: 102,
            right: 102,
            top: 1330,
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
              whiteSpace: 'nowrap',
            }}
          >
            Don&apos;t fine-tune
            <br />
            <span style={{color: COLORS.rustBright}}>facts.</span>
          </div>
          <div
            style={{
              marginTop: 26,
              display: 'flex',
              alignItems: 'center',
              gap: 18,
            }}
          >
            <DevIcon name="openai" size={76} />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontWeight: 600,
                fontSize: 36,
                lineHeight: 1.15,
                color: 'rgba(255,255,255,0.75)',
              }}
            >
              OpenAI&apos;s cookbook says so.
            </span>
          </div>
        </div>
      </ThumbBackdrop>
      <ThumbBuddy size={110} tilt={-4} style={{right: 118, top: 1540}} />
    </AbsoluteFill>
  );
};
