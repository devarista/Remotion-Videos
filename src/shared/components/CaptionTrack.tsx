import type {CSSProperties, FC} from 'react';
import {useCurrentFrame} from 'remotion';
import {COLORS} from '../theme';
import {headingFontFamily} from '../fonts';
import {EASE_OUT, ping, tween} from '../motion';
import {useVideoSpec} from '../video';

const HIGHLIGHT = '#D2DDFF';
/** Past (already spoken) words — darkened from #8A8F99 to ~5.2:1 on cream. */
const PAST_INK = '#5F6672';

const CORNERS: CSSProperties[] = [
  {left: -6, top: -6},
  {right: -6, top: -6},
  {left: -6, bottom: -6},
  {right: -6, bottom: -6},
];

/** Split trailing punctuation so the selection box hugs only the word stem. */
const splitTrailingPunct = (text: string): {stem: string; tail: string} => {
  const m = text.match(/^(.*?)([.,!?;:]+)$/);
  if (m && m[1].length > 0) {
    return {stem: m[1], tail: m[2]};
  }
  return {stem: text, tail: ''};
};

/**
 * Green Box live caption track: shows the current 2–5 word chunk; past words
 * are dark grey, the active word is ink on a pale-blue highlight wrapped in a
 * blue selection frame with corner handles, future words stay ink. Negative
 * words (NEGATIVE_WORDS) are red instead: red text, pale-red highlight and a
 * red frame/handles, and they stay red once passed while the chunk is shown.
 * The chunk mounts + fades in on its first spoken word's cue (nothing renders
 * before the narrator starts), and every word cue moves the selection box with
 * a tiny physics pop. Trailing punctuation sits outside the selection frame.
 */
export const CaptionTrack: FC<{beatIndex: number}> = ({beatIndex}) => {
  const frame = useCurrentFrame();
  const {beats, captionChunks, captionOverrides, negativeWords, cue} =
    useVideoSpec();
  const beat = beats[beatIndex];
  const tokens = beat.narration.split(/\s+/);
  const chunks = captionChunks[beat.id];
  const overrides = captionOverrides[beat.id] ?? {};

  // Active word = last word whose cue frame has passed (-1 before the first).
  let active = -1;
  for (let i = 0; i < tokens.length; i++) {
    if (cue(beat.id, i) <= frame) {
      active = i;
    }
  }

  let chunkIndex = chunks.findIndex(([a, b]) => active >= a && active <= b);
  if (chunkIndex < 0) {
    chunkIndex = 0;
  }
  const [start, end] = chunks[chunkIndex];
  const chunkStartFrame = cue(beat.id, start);
  // Nothing shows before the chunk's first word is spoken; then fade + rise in.
  const enter = tween(frame, chunkStartFrame, 9, 0, 1, EASE_OUT);
  const chunkOpacity = tween(frame, chunkStartFrame, 6, 0, 1, EASE_OUT);

  // A hidden word (override null) keeps the previous visible word active.
  let activeVisible = active;
  while (activeVisible >= start && overrides[activeVisible] === null) {
    activeVisible--;
  }

  const activeCue = active >= 0 ? cue(beat.id, active) : Infinity;
  const wordPop =
    active >= 0 ? Math.max(0, ping(frame, activeCue, 4, 1.15)) : 0;
  const wordScale = 1 + 0.04 * wordPop;

  return (
    <div
      style={{
        maxWidth: 876,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        columnGap: 22,
        rowGap: 10,
        opacity: chunkOpacity,
        transform: `translateY(${(1 - enter) * 22}px) scale(${
          0.93 + 0.07 * enter
        })`,
        transformOrigin: 'center center',
      }}
    >
      {Array.from({length: end - start + 1}, (_, k) => start + k).map((gi) => {
        const ov = overrides[gi];
        if (ov === null) {
          return null;
        }
        const text = ov ?? tokens[gi];
        const {stem, tail} = splitTrailingPunct(text);
        const isActive = active >= 0 && gi === activeVisible;
        const isPast = gi < active;
        const isNegative = negativeWords[beat.id]?.includes(gi) ?? false;
        const color = isNegative
          ? COLORS.error
          : isActive || !isPast
            ? COLORS.ink
            : PAST_INK;
        const highlight = isNegative ? COLORS.errorSoft : HIGHLIGHT;
        const frameColor = isNegative ? COLORS.error : COLORS.accent;
        return (
          <span
            key={`${chunkIndex}-${gi}`}
            style={{
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'baseline',
              margin: '0 -12px',
              fontFamily: headingFontFamily,
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: -1.6,
              lineHeight: 1.08,
              color,
              whiteSpace: 'nowrap',
            }}
          >
            {/* Word stem: highlight + selection frame wrap only these letters */}
            <span
              style={{
                position: 'relative',
                display: 'inline-block',
                padding: '0 12px',
              }}
            >
              {isActive ? (
                <span
                  style={{
                    position: 'absolute',
                    left: 10,
                    right: 10,
                    top: 3,
                    bottom: 2,
                    borderRadius: 12,
                    backgroundColor: highlight,
                    transform: 'rotate(-0.9deg)',
                  }}
                />
              ) : null}
              <span
                style={{
                  position: 'relative',
                  display: 'inline-block',
                  transform: `scale(${isActive ? wordScale : 1})`,
                }}
              >
                {stem}
              </span>
              {isActive ? (
                <span
                  style={{
                    position: 'absolute',
                    left: 2,
                    right: 2,
                    top: -4,
                    bottom: -4,
                    border: `2.5px solid ${frameColor}`,
                    borderRadius: 3,
                    pointerEvents: 'none',
                  }}
                >
                  {CORNERS.map((pos, i) => (
                    <span
                      key={i}
                      style={{
                        position: 'absolute',
                        width: 9,
                        height: 9,
                        borderRadius: 2,
                        backgroundColor: frameColor,
                        ...pos,
                      }}
                    />
                  ))}
                </span>
              ) : null}
            </span>
            {/* Trailing punctuation stays outside the selection box */}
            {tail ? (
              <span
                style={{
                  position: 'relative',
                  display: 'inline-block',
                  transform: `scale(${isActive ? wordScale : 1})`,
                  transformOrigin: 'left center',
                }}
              >
                {tail}
              </span>
            ) : null}
          </span>
        );
      })}
    </div>
  );
};
