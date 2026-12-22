import type {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS} from './constants';
import {headingFontFamily, monoFontFamily} from '../../../src/shared/fonts';
import {DevIcon} from '../../../src/shared/components/DevIcon';
import {ThumbBuddy} from '../../../src/shared/components/ThumbnailKit';

/**
 * v3.15 cover — stamp-verdict split (research-backed rebuild; supersedes
 * the rejected v3.14 diagonal arena). Modelled on Fireship + error/fix
 * split teardowns from deep research (2026-12-22): deep navy ground
 * #0A0F1E (never pure black), ONE 3-word hook, red/green as REGION FILLS
 * only with white text + hard shadows (never color-on-color), no graphic
 * crossing text, all critical copy inside y 288..1248 / x 120..960.
 *
 * Roll: stamp-verdict 7/9 (raw pick portrait-pop skipped — last two
 * recorded; script names no household-name person, OpenAI mark is the
 * authority hero). Facts (script.md): Hook "OpenAI's own cookbook says
 * fine-tuning is the wrong way to teach facts."; Answer "RAG is facts;
 * fine-tuning is form."
 */
export const Thumbnail: FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#0A0F1E', overflow: 'hidden'}}>
      {/* left fill: fine-tune danger (deep red region) */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: '50%',
          height: '100%',
          background: 'linear-gradient(180deg, #3D0B0B 0%, #220707 100%)',
        }}
      />
      {/* right fill: RAG retrieval (deep teal region) */}
      <div
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          width: '50%',
          height: '100%',
          background: 'linear-gradient(180deg, #0A2E4F 0%, #061A2E 100%)',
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
          opacity: 0.3,
        }}
      />

      {/* kicker */}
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

      {/* LEFT — fine-tune wrong */}
      <div
        style={{
          position: 'absolute',
          left: 70,
          top: 420,
          width: 400,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: 160,
            height: 160,
            margin: '0 auto',
            borderRadius: 80,
            backgroundColor: COLORS.error,
            border: '6px solid #FFFFFF',
            boxShadow: '0 16px 36px rgba(0,0,0,0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 90,
            lineHeight: 1,
          }}
        >
          ✗
        </div>
        <div
          style={{
            marginTop: 26,
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 68,
            lineHeight: 1,
            letterSpacing: '-0.03em',
            color: '#FFFFFF',
            textShadow: '4px 4px 0 rgba(0,0,0,0.65)',
            whiteSpace: 'nowrap',
          }}
        >
          FINE-TUNE
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: monoFontFamily,
            fontWeight: 600,
            fontSize: 27,
            letterSpacing: 1.5,
            color: '#FFB3B3',
            whiteSpace: 'nowrap',
          }}
        >
          HALLUCINATES FACTS
        </div>
      </div>

      {/* RIGHT — RAG right */}
      <div
        style={{
          position: 'absolute',
          right: 70,
          top: 420,
          width: 400,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: 160,
            height: 160,
            margin: '0 auto',
            borderRadius: 80,
            backgroundColor: COLORS.pass,
            border: '6px solid #FFFFFF',
            boxShadow: '0 16px 36px rgba(0,0,0,0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 90,
            lineHeight: 1,
          }}
        >
          ✓
        </div>
        <div
          style={{
            marginTop: 26,
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 68,
            lineHeight: 1,
            letterSpacing: '-0.03em',
            color: '#FFFFFF',
            textShadow: '4px 4px 0 rgba(0,0,0,0.65)',
            whiteSpace: 'nowrap',
          }}
        >
          RAG
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: monoFontFamily,
            fontWeight: 600,
            fontSize: 27,
            letterSpacing: 1.5,
            color: '#A7F3D0',
            whiteSpace: 'nowrap',
          }}
        >
          READS THE RIGHT PAGE
        </div>
      </div>

      {/* authority line — small, inside safe band above the hook zone end */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 740,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
        }}
      >
        <DevIcon name="openai" size={58} />
        <span
          style={{
            fontFamily: headingFontFamily,
            fontWeight: 600,
            fontSize: 30,
            color: 'rgba(255,255,255,0.88)',
            whiteSpace: 'nowrap',
          }}
        >
          OpenAI&apos;s cookbook says so.
        </span>
      </div>

      {/* THE hook — 3 words, macro type, fully inside y≤1248 */}
      <div
        style={{
          position: 'absolute',
          left: 90,
          right: 90,
          top: 840,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 138,
            lineHeight: 0.94,
            letterSpacing: '-0.045em',
            color: '#FFFFFF',
            textShadow: '6px 6px 0 rgba(0,0,0,0.7)',
            whiteSpace: 'nowrap',
          }}
        >
          DON&apos;T
        </div>
        <div
          style={{
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 138,
            lineHeight: 0.94,
            letterSpacing: '-0.045em',
            color: '#FFFFFF',
            textShadow: '6px 6px 0 rgba(0,0,0,0.7)',
            whiteSpace: 'nowrap',
          }}
        >
          FINE-TUNE
        </div>
        <div
          style={{
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 138,
            lineHeight: 0.94,
            letterSpacing: '-0.045em',
            color: COLORS.rustBright,
            textShadow: '6px 6px 0 rgba(0,0,0,0.7)',
            whiteSpace: 'nowrap',
          }}
        >
          FACTS.
        </div>
      </div>
      <ThumbBuddy size={96} tilt={-4} style={{right: 120, top: 288}} />
    </AbsoluteFill>
  );
};
