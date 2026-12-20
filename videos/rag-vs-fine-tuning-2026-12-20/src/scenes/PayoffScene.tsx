import type {FC} from 'react';
import {
  BookOpen,
  Check,
  ClockCountdown,
  SlidersHorizontal,
  Timer,
} from '@phosphor-icons/react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {IconBadge} from '../../../../src/shared/components/IconBadge';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {enterAt, hit, riseStyle, springPop, wiggle} from '../../../../src/shared/motion';
import {cue} from '../cues';

/**
 * PAYOFF — "Changing docs and citations go to RAG. Re-index in minutes.
 * Formats, house tone, and tool calls go to fine-tuning; it needs hundreds to
 * thousands of labeled examples and hours to days to retrain. Many teams need
 * both."
 */
export const PayoffScene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cChanging = cue('payoff', 0);
  const cDocs = cue('payoff', 1);
  const cCitations = cue('payoff', 3);
  const cReindex = cue('payoff', 7);
  const cMinutes = cue('payoff', 9);
  const cFormats = cue('payoff', 10);
  const cHouse = cue('payoff', 11);
  const cTone = cue('payoff', 12);
  const cCalls = cue('payoff', 15);
  const cHundreds = cue('payoff', 21);
  const cHours = cue('payoff', 28);
  const cMany = cue('payoff', 33);
  const cBoth = cue('payoff', 36);

  const shellIn = enterAt(frame, cChanging, 14);

  const ragCardIn = enterAt(frame, cChanging, 12);
  const docsPop = springPop(frame, fps, cDocs, 12, 230, 0.6);
  const citationsPop = springPop(frame, fps, cCitations, 12, 230, 0.6);
  const reindexPop = springPop(frame, fps, cReindex, 11, 240, 0.6);
  const minutesPulse = hit(frame, cMinutes, 6, 0.55);

  const tuneCardIn = enterAt(frame, cFormats, 12);
  const formatsPop = springPop(frame, fps, cHouse, 12, 230, 0.6);
  const tonePop = springPop(frame, fps, cTone, 12, 230, 0.6);
  const callsPop = springPop(frame, fps, cCalls, 12, 230, 0.6);
  const hundredsPop = springPop(frame, fps, cHundreds, 12, 230, 0.6);
  const hoursPop = springPop(frame, fps, cHours, 12, 230, 0.6);

  const footerIn = enterAt(frame, cMany, 12);
  const checkPop = springPop(frame, fps, cBoth, 10, 240, 0.6);
  const checkGlow = hit(frame, cBoth, 7, 0.55);

  const buddyHop =
    -4 * hit(frame, cReindex + 2, 8, 0.55) -
    5 * hit(frame, cBoth + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cFormats, 5, 8, 0.85);

  const blueChip: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    height: 48,
    padding: '0 18px',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    border: '2px solid rgba(47,91,255,0.34)',
    color: COLORS.accent,
    fontFamily: headingFontFamily,
    fontSize: 28,
    fontWeight: 700,
    lineHeight: 1,
    whiteSpace: 'nowrap',
  };

  const inkChip: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    height: 48,
    padding: '0 18px',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    border: '2px solid rgba(13,15,20,0.18)',
    color: COLORS.ink,
    fontFamily: headingFontFamily,
    fontSize: 28,
    fontWeight: 700,
    lineHeight: 1,
    whiteSpace: 'nowrap',
  };

  const reqChip: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    height: 46,
    padding: '0 16px',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    border: '2px solid rgba(13,15,20,0.18)',
    color: COLORS.ink,
    fontFamily: monoFontFamily,
    fontSize: 24,
    fontWeight: 700,
    lineHeight: 1,
    whiteSpace: 'nowrap',
  };

  return (
    <Layout beatIndex={5}>
      <SceneCard
        title="the split"
        reveal={[
          {at: cChanging, bottom: 194},
          {at: cFormats, bottom: 474},
          {at: cMany, bottom: 574},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* Card 1 — RAG */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 18,
            width: 786,
            height: 164,
            borderRadius: 24,
            backgroundColor: COLORS.accentSoft,
            border: '2px solid rgba(47,91,255,0.26)',
            boxSizing: 'border-box',
            padding: '16px 22px',
            ...riseStyle(ragCardIn, 20),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 12, height: 52}}>
            <IconBadge icon={BookOpen} tone="softAccent" size={48} />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 34,
                fontWeight: 700,
                color: COLORS.ink,
                lineHeight: 1,
              }}
            >
              RAG
            </span>
            {frame >= cReindex ? (
              <span
                style={{
                  marginLeft: 'auto',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  height: 46,
                  padding: '0 16px',
                  borderRadius: 999,
                  backgroundColor: '#FFFFFF',
                  border: '2px solid rgba(47,91,255,0.35)',
                  color: COLORS.accent,
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  opacity: Math.min(1, reindexPop * 2.4),
                  transform: `scale(${0.8 + 0.2 * reindexPop + 0.05 * minutesPulse})`,
                  transformOrigin: 'right center',
                }}
              >
                <Timer size={26} weight="bold" color={COLORS.accent} />
                re-index · minutes
              </span>
            ) : null}
          </div>

          <div style={{marginTop: 12, display: 'flex', alignItems: 'center', gap: 10}}>
            {frame >= cDocs ? (
              <span
                style={{
                  ...blueChip,
                  opacity: Math.min(1, docsPop * 2.4),
                  transform: `scale(${0.8 + 0.2 * docsPop})`,
                }}
              >
                changing docs
              </span>
            ) : null}
            {frame >= cCitations ? (
              <span
                style={{
                  ...blueChip,
                  opacity: Math.min(1, citationsPop * 2.4),
                  transform: `scale(${0.8 + 0.2 * citationsPop})`,
                }}
              >
                citations
              </span>
            ) : null}
          </div>
        </div>

        {/* Card 2 — Fine-tuning */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 208,
            width: 786,
            height: 254,
            borderRadius: 24,
            backgroundColor: '#F8F6F0',
            border: `2px solid ${COLORS.cardBorder}`,
            boxSizing: 'border-box',
            padding: '16px 22px',
            ...riseStyle(tuneCardIn, 20),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 12, height: 52}}>
            <IconBadge icon={SlidersHorizontal} tone="ink" size={48} />
            <span
              style={{
                fontFamily: headingFontFamily,
                fontSize: 34,
                fontWeight: 700,
                color: COLORS.ink,
                lineHeight: 1,
              }}
            >
              Fine-tuning
            </span>
          </div>

          <div style={{marginTop: 12, display: 'flex', alignItems: 'center', gap: 10}}>
            {frame >= cHouse ? (
              <span
                style={{
                  ...inkChip,
                  opacity: Math.min(1, formatsPop * 2.4),
                  transform: `scale(${0.8 + 0.2 * formatsPop})`,
                }}
              >
                formats
              </span>
            ) : null}
            {frame >= cTone ? (
              <span
                style={{
                  ...inkChip,
                  opacity: Math.min(1, tonePop * 2.4),
                  transform: `scale(${0.8 + 0.2 * tonePop})`,
                }}
              >
                tone
              </span>
            ) : null}
            {frame >= cCalls ? (
              <span
                style={{
                  ...inkChip,
                  opacity: Math.min(1, callsPop * 2.4),
                  transform: `scale(${0.8 + 0.2 * callsPop})`,
                }}
              >
                tool calls
              </span>
            ) : null}
          </div>

          <div style={{marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start'}}>
            {frame >= cHundreds ? (
              <span
                style={{
                  ...reqChip,
                  opacity: Math.min(1, hundredsPop * 2.4),
                  transform: `scale(${0.86 + 0.14 * hundredsPop})`,
                  transformOrigin: 'left center',
                }}
              >
                <Timer size={24} weight="bold" color={COLORS.ink} />
                hundreds–thousands labeled examples
              </span>
            ) : null}
            {frame >= cHours ? (
              <span
                style={{
                  ...reqChip,
                  opacity: Math.min(1, hoursPop * 2.4),
                  transform: `scale(${0.86 + 0.14 * hoursPop})`,
                  transformOrigin: 'left center',
                }}
              >
                <ClockCountdown size={24} weight="bold" color={COLORS.ink} />
                retrain · hours to days
              </span>
            ) : null}
          </div>
        </div>

        {/* Footer — Many teams need both */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 486,
            width: 786,
            height: 76,
            borderRadius: 22,
            backgroundColor: '#F4FBF7',
            border: '2px solid rgba(24,180,107,0.3)',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            ...riseStyle(footerIn, 18),
          }}
        >
          <IconBadge icon={BookOpen} tone="softAccent" size={40} />
          <IconBadge icon={SlidersHorizontal} tone="ink" size={40} />
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 34,
              fontWeight: 700,
              color: COLORS.ink,
              lineHeight: 1,
              whiteSpace: 'nowrap',
              marginLeft: 4,
              marginRight: 4,
            }}
          >
            Many teams need both.
          </span>
          <span
            style={{
              display: 'inline-flex',
              opacity: frame >= cBoth ? Math.min(1, checkPop * 2.2) : 0,
              transform: `scale(${frame >= cBoth ? 0.7 + 0.3 * checkPop : 0.7})`,
              boxShadow: `0 0 ${12 * checkGlow}px rgba(24,180,107,${0.4 * checkGlow})`,
              borderRadius: 21,
            }}
          >
            <IconBadge icon={Check} tone="pass" size={42} radius={21} />
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
