import type {FC} from 'react';
import {CheckCircle, XCircle} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  enterAt,
  hit,
  riseStyle,
  springPop,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';
import {RefereeGlyph, RulebookGlyph} from '../illustrations';

/**
 * ANSWER — "Rattle's code reader is like a referee; its grammar is the
 * rulebook. The proof shows the referee follows the rulebook, not that the
 * rulebook matches what coders meant."
 * Stacked mapping tiles (code reader = referee, grammar = rulebook) followed
 * by two formula rows: green CODE READER = GRAMMAR ✓ then red
 * GRAMMAR = WHAT CODERS MEANT ✗. Formula animation is silent (protected line).
 */
export const AnswerScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cRattles = cue('answer', 0); // "Rattle's"
  const cReferee = cue('answer', 6); // "referee"
  const cGrammar = cue('answer', 8); // "grammar"
  const cRulebook = cue('answer', 11); // "rulebook"
  const cThe = cue('answer', 12); // "The" (formula starts)
  const cRulebook2 = cue('answer', 19); // "rulebook," end of follows clause
  const cNot = cue('answer', 20); // "not"
  const cMeant = cue('answer', 27); // "meant"

  const shellIn = enterAt(frame, cRattles, 14);
  const tile1In = enterAt(frame, cRattles, 12);
  const refPulse = springPop(frame, fps, cReferee, 11, 235, 0.65);
  const tile2In = enterAt(frame, cGrammar, 12);
  const bookPulse = springPop(frame, fps, cRulebook, 11, 235, 0.65);
  const row1In = enterAt(frame, cThe, 12);
  const checkPop = springPop(frame, fps, cRulebook2, 11, 235, 0.65);
  const row2In = enterAt(frame, cNot, 12);
  const crossPop = springPop(frame, fps, cMeant, 11, 235, 0.65);

  const buddyHop =
    -5 * hit(frame, cReferee + 2, 8, 0.55) - 6 * hit(frame, cMeant + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cMeant, 6, 8, 0.85);

  return (
    <Layout beatIndex={4}>
      <SceneCard
        title="referee + rulebook"
        reveal={[
          {at: cRattles, bottom: 150},
          {at: cGrammar, bottom: 298},
          {at: cThe, bottom: 402},
          {at: cNot, bottom: 506},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — code reader = referee */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 132,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#F4F7FF',
            border: '2px solid rgba(47,91,255,0.32)',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '0 18px',
            ...riseStyle(tile1In, 16),
          }}
        >
          <RefereeGlyph size={98} />
          <div style={{minWidth: 0}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 39,
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                  lineHeight: 1,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                code reader
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  height: 34,
                  padding: '0 10px',
                  borderRadius: 9,
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid rgba(47,91,255,0.30)',
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  color: COLORS.accent,
                  whiteSpace: 'nowrap',
                }}
              >
                parser
              </span>
            </div>
            <div
              style={{
                marginTop: 8,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontFamily: headingFontFamily,
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
                transform: `scale(${0.94 + 0.06 * refPulse})`,
                transformOrigin: 'left center',
              }}
            >
              <span>= a referee</span>
            </div>
          </div>
        </div>

        {/* 2 — grammar = rulebook */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 166,
            width: 782,
            height: 132,
            boxSizing: 'border-box',
            borderRadius: 24,
            backgroundColor: '#F4F7FF',
            border: '2px solid rgba(47,91,255,0.32)',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '0 18px',
            ...riseStyle(tile2In, 16),
          }}
        >
          <RulebookGlyph size={102} />
          <div style={{minWidth: 0}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <span
                style={{
                  fontFamily: headingFontFamily,
                  fontSize: 39,
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                  lineHeight: 1,
                  color: COLORS.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                grammar
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  height: 34,
                  padding: '0 10px',
                  borderRadius: 9,
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid rgba(47,91,255,0.30)',
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  color: COLORS.accent,
                  whiteSpace: 'nowrap',
                }}
              >
                its rules
              </span>
            </div>
            <div
              style={{
                marginTop: 8,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontFamily: headingFontFamily,
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                color: COLORS.accent,
                whiteSpace: 'nowrap',
                transform: `scale(${0.94 + 0.06 * bookPulse})`,
                transformOrigin: 'left center',
              }}
            >
              <span>= the rulebook</span>
              <span
                style={{
                  display: 'inline-block',
                  width: 26,
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: COLORS.error,
                  marginLeft: 4,
                }}
              />
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  color: '#D92D2D',
                  whiteSpace: 'nowrap',
                }}
              >
                one wrong rule
              </span>
            </div>
          </div>
        </div>

        {/* 3 — green formula row: code reader = grammar */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 314,
            width: 782,
            height: 88,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: COLORS.passSoft,
            border: '2px solid rgba(24,180,107,0.40)',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '0 18px',
            ...riseStyle(row1In, 14),
          }}
        >
          <div style={{minWidth: 0}}>
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 0.7,
                lineHeight: 1,
                color: '#0E8A54',
                whiteSpace: 'nowrap',
              }}
            >
              THE PROOF SHOWS
            </div>
            <div
              style={{
                marginTop: 7,
                fontFamily: headingFontFamily,
                fontSize: 34,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              CODE READER = GRAMMAR
            </div>
          </div>
          <span
            style={{
              marginLeft: 'auto',
              width: 50,
              height: 50,
              borderRadius: 25,
              backgroundColor: COLORS.pass,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              opacity: frame >= cRulebook2 ? Math.min(1, checkPop * 2.4) : 0,
              transform: `scale(${0.65 + 0.35 * checkPop})`,
              boxShadow: '0 8px 16px rgba(24,180,107,0.20)',
            }}
          >
            <CheckCircle size={31} weight="fill" color="#FFFFFF" />
          </span>
        </div>

        {/* 4 — red formula row: grammar = what coders meant */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 414,
            width: 782,
            height: 92,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: COLORS.errorSoft,
            border: '2px solid rgba(239,68,68,0.42)',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '0 18px',
            ...riseStyle(row2In, 14),
          }}
        >
          <div style={{minWidth: 0}}>
            <div
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 0.7,
                lineHeight: 1,
                color: '#D92D2D',
                whiteSpace: 'nowrap',
              }}
            >
              IT DOESN'T SHOW
            </div>
            <div
              style={{
                marginTop: 7,
                fontFamily: headingFontFamily,
                fontSize: 33,
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              GRAMMAR = WHAT CODERS MEANT
            </div>
          </div>
          <span
            style={{
              marginLeft: 'auto',
              width: 50,
              height: 50,
              borderRadius: 25,
              backgroundColor: COLORS.error,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              opacity: frame >= cMeant ? Math.min(1, crossPop * 2.4) : 0,
              transform: `scale(${0.65 + 0.35 * crossPop})`,
              boxShadow: '0 8px 16px rgba(239,68,68,0.20)',
            }}
          >
            <XCircle size={31} weight="fill" color="#FFFFFF" />
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
