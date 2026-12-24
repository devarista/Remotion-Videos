import type {FC} from 'react';
import {AbsoluteFill} from 'remotion';
import {GitPullRequest} from '@phosphor-icons/react';
import {COLORS} from './constants';
import {headingFontFamily, monoFontFamily} from '../../../src/shared/fonts';
import {ThumbBuddy} from '../../../src/shared/components/ThumbnailKit';

/**
 * Static 1-frame Shorts/TikTok cover (`<slug>-thumbnail`).
 * Thumbnail archetype: reference-card (House Style v3.16/v3.17,
 * topic-recolored) — reference geometry (card left 134 / top 520 / width 812,
 * middle-band safe position) with a steel-blue review-queue skin recreated
 * from the topic (never the cream reference skin). Roll returned vs-arena
 * 1/9; the reference format supersedes split experiments per AGENTS.md.
 * Modelled reference: Fireship/terminal macro-number cover.
 * Copy derives from the approved hook: "AI code gets written fast. Then it
 * waits 4.6 times longer for review." Hero: mini acceptance bars (green
 * manual 84.4% vs red AI 32.7%) + queue payoff. PixelBuddy on the card edge.
 */
export const Thumbnail: FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#EEF3FA', overflow: 'hidden'}}>
      {/* 44px graph-paper grid, steel-blue topic wash */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(18,32,58,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(18,32,58,0.08) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(760px 700px at 88% 12%, rgba(217,119,6,0.16), rgba(217,119,6,0) 68%), radial-gradient(800px 760px at 6% 88%, rgba(47,91,255,0.14), rgba(47,91,255,0) 70%)',
        }}
      />

      {/* poster card — reference geometry, topic-recolored */}
      <div
        style={{
          position: 'absolute',
          left: 134,
          top: 520,
          width: 812,
          boxSizing: 'border-box',
          padding: '60px 56px 56px',
          backgroundColor: '#FFFFFF',
          border: '2px solid rgba(47,91,255,0.35)',
          borderRadius: 28,
          boxShadow:
            '0 30px 70px rgba(18,32,58,0.16), 0 8px 20px rgba(18,32,58,0.08)',
        }}
      >
        {/* kicker */}
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: 4,
              backgroundColor: COLORS.accent,
              display: 'inline-block',
            }}
          />
          <span
            style={{
              fontFamily: monoFontFamily,
              fontSize: 24,
              fontWeight: 600,
              lineHeight: '26px',
              letterSpacing: 4.6,
              color: COLORS.accent,
              whiteSpace: 'nowrap',
            }}
          >
            THE TECH PROFESSOR
          </span>
        </div>

        {/* 3-line headline */}
        <div
          style={{
            marginTop: 44,
            fontFamily: headingFontFamily,
            fontWeight: 700,
            fontSize: 108,
            lineHeight: 0.98,
            letterSpacing: '-0.03em',
            color: COLORS.ink,
            whiteSpace: 'nowrap',
          }}
        >
          <div>AI PRs WAIT</div>
          <div style={{color: COLORS.error}}>
            4.6× LONGER
          </div>
          <div style={{color: COLORS.accent}}>FOR REVIEW</div>
        </div>

        {/* hero bars + payoff */}
        <div
          style={{
            marginTop: 46,
            display: 'flex',
            alignItems: 'center',
            gap: 30,
          }}
        >
          <div
            style={{
              width: 118,
              height: 118,
              borderRadius: 24,
              backgroundColor: '#FFF7E8',
              border: '2px solid rgba(217,119,6,0.45)',
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <GitPullRequest size={58} weight="bold" color="#D97706" />
          </div>
          <div style={{flexGrow: 1, minWidth: 0}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <div
                style={{
                  width: 300,
                  height: 22,
                  borderRadius: 6,
                  backgroundColor: COLORS.pass,
                }}
              />
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontWeight: 700,
                  fontSize: 24,
                  color: COLORS.pass,
                }}
              >
                84.4%
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginTop: 12,
              }}
            >
              <div
                style={{
                  width: 116,
                  height: 22,
                  borderRadius: 6,
                  backgroundColor: COLORS.error,
                }}
              />
              <span
                style={{
                  fontFamily: monoFontFamily,
                  fontWeight: 700,
                  fontSize: 24,
                  color: COLORS.error,
                }}
              >
                32.7%
              </span>
            </div>
            <div
              style={{
                marginTop: 16,
                fontFamily: headingFontFamily,
                fontWeight: 700,
                fontSize: 36,
                lineHeight: '42px',
                color: COLORS.ink,
                whiteSpace: 'nowrap',
              }}
            >
              Why the queue, not the code?
            </div>
          </div>
        </div>
      </div>

      <ThumbBuddy size={104} tilt={-4} style={{right: 236, top: 466}} />
    </AbsoluteFill>
  );
};
