import type {FC} from 'react';
import {
  ArrowLeft,
  Bug,
  CheckCircle,
  UserCircle,
  XCircle,
} from '@phosphor-icons/react';
import {interpolateColors, useCurrentFrame, useVideoConfig} from 'remotion';
import {Layout} from '../../../../src/shared/components/Layout';
import {SceneCard} from '../../../../src/shared/components/SceneKit';
import {COLORS} from '../constants';
import {headingFontFamily, monoFontFamily} from '../../../../src/shared/fonts';
import {
  enterAt,
  hit,
  riseStyle,
  springPop,
  tween,
  wiggle,
} from '../../../../src/shared/motion';
import {cue} from '../cues';

const TABS = [
  {label: '1 · one letter', active: true},
  {label: '2 · trait: spec', active: false},
  {label: '3 · impl Copy', active: false},
];

const CODE = {
  hint: '#[allow(unreachable_patterns)]',
  letterLine: "'a' => 1,",
  numberLine: '1 => 1,',
};

/**
 * DELAY 2 — "A developer found three bugs in Rattle's code reader. A harmless
 * hint before one letter caused an error. The same hint before a number worked."
 * Nameplate + three bug tabs → rejected sample (#[allow] + 'a' => 1) with red
 * ERROR on "caused" → accepted control (1 => 1) with green WORKS on "worked".
 */
export const Delay2Scene: FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cStart = cue('delay2', 0); // "A"
  const cFound = cue('delay2', 2); // "found"
  const cBugs = cue('delay2', 4); // "bugs"
  const cReader = cue('delay2', 8); // "reader"
  const cHint = cue('delay2', 11); // "hint"
  const cOne = cue('delay2', 13); // "one"
  const cCaused = cue('delay2', 15); // "caused"
  const cThe = cue('delay2', 18); // "The"
  const cNumber = cue('delay2', 23); // "number"
  const cWorked = cue('delay2', 24); // "worked"

  const shellIn = enterAt(frame, cStart, 14);
  const headerIn = enterAt(frame, cFound, 12);
  const tabEnters = [0, 1, 2].map((i) => enterAt(frame, cBugs + i * 6, 10));
  const panelAIn = enterAt(frame, cReader, 12);
  const hintP = tween(frame, cHint, 8, 0, 1);
  const hintPulse = hit(frame, cHint, 8, 0.55);
  const oneP = tween(frame, cOne, 8, 0, 1);
  const onePulse = hit(frame, cOne, 8, 0.55);
  const errorPop = springPop(frame, fps, cCaused, 11, 235, 0.65);
  const errorP = tween(frame, cCaused, 8, 0, 1);
  const panelBIn = enterAt(frame, cThe, 12);
  const numberP = tween(frame, cNumber, 8, 0, 1);
  const numberPulse = hit(frame, cNumber, 8, 0.55);
  const worksPop = springPop(frame, fps, cWorked, 11, 235, 0.65);
  const footerIn = enterAt(frame, cThe + 6, 10);

  const buddyHop =
    -5 * hit(frame, cCaused + 2, 8, 0.55) - 5 * hit(frame, cWorked + 2, 8, 0.55);
  const buddyTilt = wiggle(frame, cWorked, 6, 8, 0.85);

  return (
    <Layout beatIndex={2}>
      <SceneCard
        title="rattle — code reader"
        reveal={[
          {at: cFound, bottom: 70},
          {at: cBugs, bottom: 130},
          {at: cReader, bottom: 330},
          {at: cThe, bottom: 544},
        ]}
        style={riseStyle(shellIn, 26)}
        buddyHop={buddyHop}
        buddyTilt={buddyTilt}
      >
        {/* 1 — source nameplate */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 18,
            width: 782,
            height: 52,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            ...riseStyle(headerIn, 12),
          }}
        >
          <UserCircle size={38} weight="fill" color={COLORS.accent} />
          <span
            style={{
              fontFamily: headingFontFamily,
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              color: COLORS.ink,
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            Modestas Valauskas
          </span>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              height: 36,
              padding: '0 11px',
              borderRadius: 10,
              backgroundColor: COLORS.accentSoft,
              border: '1.5px solid rgba(47,91,255,0.28)',
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 700,
              color: COLORS.accent,
              whiteSpace: 'nowrap',
            }}
          >
            parser consultant
          </span>
        </div>

        {/* 2 — three bug tabs */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 82,
            width: 782,
            height: 48,
            display: 'flex',
            gap: 8,
          }}
        >
          {TABS.map((tab, i) => (
            <div
              key={tab.label}
              style={{
                flex: 1,
                height: 48,
                boxSizing: 'border-box',
                borderRadius: 14,
                backgroundColor: tab.active ? COLORS.errorSoft : '#FFFFFF',
                border: `2px solid ${
                  tab.active ? 'rgba(239,68,68,0.42)' : COLORS.cardBorder
                }`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 7,
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                color: tab.active ? '#D92D2D' : COLORS.secondary,
                whiteSpace: 'nowrap',
                ...riseStyle(tabEnters[i], 10),
              }}
            >
              {tab.active ? (
                <Bug size={21} weight="fill" color={COLORS.error} />
              ) : null}
              {tab.label}
            </div>
          ))}
        </div>

        {/* 3 — rejected sample: one letter causes an error */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 146,
            width: 782,
            height: 184,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: '#0D0F14',
            border: `2px solid ${interpolateColors(errorP, [0, 1], [
              '#262A35',
              COLORS.error,
            ])}`,
            overflow: 'hidden',
            ...riseStyle(panelAIn, 16),
          }}
        >
          {/* code lines */}
          <div style={{position: 'absolute', left: 18, top: 14}}>
            <div
              style={{
                display: 'inline-block',
                padding: '4px 8px',
                marginLeft: -8,
                borderRadius: 8,
                backgroundColor: `rgba(47,91,255,${0.26 * hintP})`,
                fontFamily: monoFontFamily,
                fontSize: 26,
                fontWeight: 600,
                lineHeight: 1.15,
                color: interpolateColors(hintP, [0, 1], ['#AEB6C4', '#FFFFFF']),
                whiteSpace: 'nowrap',
                transform: `scale(${1 + 0.015 * hintPulse})`,
                transformOrigin: 'left center',
              }}
            >
              {CODE.hint}
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: monoFontFamily,
                fontSize: 29,
                fontWeight: 700,
                lineHeight: 1.15,
                color: '#E7EBF2',
                whiteSpace: 'nowrap',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  padding: '1px 7px',
                  marginLeft: -7,
                  borderRadius: 8,
                  backgroundColor: `rgba(239,68,68,${0.42 * oneP})`,
                  color: interpolateColors(oneP, [0, 1], ['#E7EBF2', '#FFFFFF']),
                  transform: `scale(${1 + 0.04 * onePulse})`,
                  transformOrigin: 'left center',
                }}
              >
                'a'
              </span>
              <span> =&gt; 1,</span>
            </div>
          </div>

          {/* right callout: one letter */}
          <div
            style={{
              position: 'absolute',
              right: 16,
              top: 14,
              width: 204,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 0.8,
                color: COLORS.accentBright,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              ONE LETTER
            </span>
            <div
              style={{
                marginTop: 5,
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                fontFamily: monoFontFamily,
                fontSize: 38,
                fontWeight: 700,
                color: '#FFFFFF',
                lineHeight: 1,
              }}
            >
              <ArrowLeft size={24} weight="bold" color="#8FB0FF" />
              'a'
            </div>
            {frame >= cCaused ? (
              <div
                style={{
                  marginTop: 10,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  height: 42,
                  padding: '0 13px',
                  borderRadius: 12,
                  backgroundColor: COLORS.error,
                  fontFamily: headingFontFamily,
                  fontSize: 27,
                  fontWeight: 700,
                  letterSpacing: '-0.01em',
                  color: '#FFFFFF',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  opacity: Math.min(1, errorPop * 2.4),
                  transform: `scale(${0.72 + 0.28 * errorPop})`,
                }}
              >
                <XCircle size={23} weight="fill" color="#FFFFFF" />
                ERROR
              </div>
            ) : null}
          </div>

          {/* error message line */}
          {frame >= cCaused ? (
            <div
              style={{
                position: 'absolute',
                left: 18,
                bottom: 14,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                opacity: Math.min(1, errorPop * 2.4),
                transform: `translateX(${(1 - Math.min(1, errorPop * 1.4)) * -8}px)`,
              }}
            >
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  color: '#FF8A8A',
                  whiteSpace: 'nowrap',
                }}
              >
                error: expected a pattern
              </span>
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontSize: 24,
                  fontWeight: 600,
                  color: '#AEB6C4',
                  whiteSpace: 'nowrap',
                }}
              >
                the hint is rejected
              </span>
            </div>
          ) : null}
        </div>

        {/* 4 — accepted control: a number works */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 342,
            width: 782,
            height: 150,
            boxSizing: 'border-box',
            borderRadius: 22,
            backgroundColor: '#0D0F14',
            border: '2px solid rgba(24,180,107,0.52)',
            overflow: 'hidden',
            ...riseStyle(panelBIn, 16),
          }}
        >
          <div style={{position: 'absolute', left: 18, top: 14}}>
            <div
              style={{
                display: 'inline-block',
                padding: '4px 8px',
                marginLeft: -8,
                borderRadius: 8,
                backgroundColor: 'rgba(47,91,255,0.20)',
                fontFamily: monoFontFamily,
                fontSize: 26,
                fontWeight: 600,
                lineHeight: 1.15,
                color: '#DDE3EE',
                whiteSpace: 'nowrap',
              }}
            >
              {CODE.hint}
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: monoFontFamily,
                fontSize: 29,
                fontWeight: 700,
                lineHeight: 1.15,
                color: '#E7EBF2',
                whiteSpace: 'nowrap',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  padding: '1px 7px',
                  marginLeft: -7,
                  borderRadius: 8,
                  backgroundColor: `rgba(24,180,107,${0.36 * numberP})`,
                  color: interpolateColors(numberP, [0, 1], ['#E7EBF2', '#FFFFFF']),
                  transform: `scale(${1 + 0.04 * numberPulse})`,
                  transformOrigin: 'left center',
                }}
              >
                1
              </span>
              <span> =&gt; 1,</span>
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              right: 16,
              top: 14,
              width: 204,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontFamily: monoFontFamily,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 0.8,
                color: COLORS.accentBright,
                lineHeight: 1,
                whiteSpace: 'nowrap',
              }}
            >
              A NUMBER
            </span>
            <div
              style={{
                marginTop: 5,
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                fontFamily: monoFontFamily,
                fontSize: 38,
                fontWeight: 700,
                color: '#FFFFFF',
                lineHeight: 1,
              }}
            >
              <ArrowLeft size={24} weight="bold" color="#8FB0FF" />
              1
            </div>
            {frame >= cWorked ? (
              <div
                style={{
                  marginTop: 8,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  height: 42,
                  padding: '0 13px',
                  borderRadius: 12,
                  backgroundColor: COLORS.pass,
                  fontFamily: headingFontFamily,
                  fontSize: 27,
                  fontWeight: 700,
                  letterSpacing: '-0.01em',
                  color: '#FFFFFF',
                  lineHeight: 1,
                  whiteSpace: 'nowrap',
                  opacity: Math.min(1, worksPop * 2.4),
                  transform: `scale(${0.72 + 0.28 * worksPop})`,
                }}
              >
                <CheckCircle size={23} weight="fill" color="#FFFFFF" />
                WORKS
              </div>
            ) : null}
          </div>
        </div>

        {/* footer: issue + reproduction */}
        <div
          style={{
            position: 'absolute',
            left: 22,
            top: 504,
            width: 782,
            height: 40,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            ...riseStyle(footerIn, 8),
          }}
        >
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 600,
              color: COLORS.secondary,
              lineHeight: 1,
              whiteSpace: 'nowrap',
            }}
          >
            DEC 18, 2026 · issue #53 · reproduced 3/3
          </span>
        </div>
      </SceneCard>
    </Layout>
  );
};
