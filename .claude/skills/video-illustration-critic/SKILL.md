---
name: video-illustration-critic
description: Critique illustrations, icons, diagrams, and visual assets in videos, screenshots, or storyboards and provide actionable improvement fixes. Use when the user asks to review, critique, roast, or improve video illustrations, bad icons, graphics, visual quality, on-screen elements, or motion-graphic assets from a video link, uploaded frames, screenshots, or descriptions. Includes review dimensions for the Tech Professor House Style v2 (live selection-box captions, Ferris crab Rust mark, pixel buddy, hand-drawn doodle loops, sparkle bursts, one-lead-per-beat motion).
---

# Video Illustration Critic

Evaluate on-screen video illustrations, icons, diagrams, and motion with honest, specific design feedback so weak visual assets can be upgraded quickly. Judge like a senior UI/UX designer, illustrator, and animator combined.

## When to Use

- The user shares a video link, video file, screenshots, or frame descriptions and asks to critique the illustrations, icons, or graphics.
- The user wants to know which icons or visual elements look unprofessional, inconsistent, or hard to read.
- The user asks how to redesign, replace, or polish visual assets to make a video look cleaner or its motion feel better.

## Steps

1. Inspect the provided visual input (video frames, screenshots, YouTube link visuals, or description). If only a description is given and visual details are missing, briefly state assumptions and ask for screenshots if pixel-level feedback is needed. When given a video file, sample frames at beat starts, cue/impact moments, and settled states (use `ffmpeg`/contact sheets or `scripts/stills.mjs`); also note duration, resolution, fps, and loudness.
2. Audit illustrations, icons, and diagrams against these core criteria:
   - **Style consistency:** same stroke weight, corner radius, fill style, and detail level across icons; flag mixed packs or mismatched art styles.
   - **Clarity and readability:** instantly recognizable at playback/mobile size; flag overly complex shapes, thin strokes, low contrast.
   - **Polish and craft:** flag generic clip-art aesthetics, awkward proportions, jagged edges, stretched ratios, cheap shadows, harsh colors.
   - **Composition and spacing:** alignment, padding, breathing room, hierarchy, clutter.
   - **Relevance and pacing:** each illustration reinforces the spoken point instead of distracting or filler.
3. Prioritize findings by visual impact (High / Medium / Low) so the most noticeable eyesores are fixed first.
4. For every flagged issue give a concrete, ready-to-execute fix (exact sizes, colors, spacing, layout change, replacement asset) — never vague advice.
5. When helpful, suggest clean upgrades or alternative directions (one cohesive icon family, bolder geometric silhouettes, tighter 2-color + accent palette).
6. **Escalate weak illustrations to `@remotion/lottie` (House Style v3.5):** when a flagged illustration cannot be fixed convincingly with hand-drawn SVG/CSS — or needs polished motion (multi-part mechanism, flowing data/particles, character/object animation) — prescribe a Lottie upgrade: a local, licensed JSON rendered frame-synced with `<Lottie animationData={...} />` from `@remotion/lottie` (install `npx remotion add @remotion/lottie` only when used), mounted on its narration cue inside the `SceneCard` content block / purple-stage safe area, recoloured to the semantic palette (ink `#0D0F14`, red `#EF4444` = negative/wrong/bad, green `#18B46B` = good/fix, blue accent = neutral facts/UI, rust `#E8451C`/`#FF6A3D` = hero stats only), never over the masthead, Green Box captions, PixelBuddy top-right or bottom safe zone `y 1620..1920`. Do not prescribe Lottie for simple icons, badges, stamps, bars or text where the kit already passes. If the overall video audit looks bad, name `@remotion/lottie` as the first thing to try for the weak illustration(s), then re-audit.

## Output Format

- **Overall Impression:** 1–2 sentences on the biggest strength and the main reason visuals feel weak or amateur.
- **Top Visual Fixes (Prioritized):** each flagged element with:
  - **Timestamp / Element:** where or which asset.
  - **What looks bad:** direct, specific critique.
  - **How to fix it:** concrete redesign/replacement action — if the best fix is a Lottie swap, name the animation/asset, the narration cue it mounts on, the palette mapping, and its exact size/placement inside the `SceneCard` / stage.
- **Quick Polish Checklist:** 2–4 fast rules to apply across the rest of the video.

## Design Review Dimensions (UI/UX + Animation)

- **Composition & dead space:** >15% dead bands top/bottom or a small cluster floating mid-frame on the grid is a structure failure — fix with a filling hero card/layout, not decoration.
- **Hierarchy (one focal point):** each frame needs one obvious hero. Flag equal-weight card/badge rows, headlines competing with stage text, brand colors fighting the accent.
- **Mid-transition / ghost states:** inspect frames *during* phase changes and at beat entry frames, not only settled frames. Half-faded cards, opacity <0.4 text, or washed-out boxes read as broken — P0 defect. Prefer spotlight/tint/marker emphasis or fast ≤12f crossfades.
- **Cut-frame visibility:** every beat's headline and primary card must be visibly entering/composed on its first frame (opacity ≥ 0.85 or fully opaque transform pop). Blank/empty canvas at a cut = P0. Check that entrance offsets don't push full-height stacks past the bottom safe zone/watermark.
- **Overlap & clipping:** pills/tags escaping cards, stamps muddying the logo beneath, halos clipped at bar edges, text covered by badges, sparkles landing on glyphs, buddy/mascot covering badges/labels/titles. Name the exact element and container fix.
- **Type at phone size:** body under ~30px, mono hero numerals (rendering "0 . 2%"), low-contrast captions. Specify exact sizes and font roles (display font for numbers/headlines, mono only for small labels ≥22–26px).
- **Illustration-system consistency:** one style per asset class (flat tinted badges for logos, Phosphor `fill` icons centered in solid high-contrast rounded badges, consistent stroke weight). Flag style clashes (detailed cartoon mascot beside flat logos), identical icons for different things, double-outline metaphors, pale logos washed out on tints (name tint + filter fix, e.g. C logo `brightness(.8) contrast(1.6) saturate(1.9)`).
- **Motion quality:** uniform fade-up / identical spring pop-in on every element or cut = no animation language. Look for one lead entrance per container (no nested staggers), custom strong easing curves (`EASE_OUT cubic-bezier(0.23,1,0.32,1)`, `EASE_IN_OUT (.77,0,.175,1)`, `EASE_DRAWER (.32,.72,0,1)`, `EASE_BACK (.34,1.45,.64,1)`), springs reserved for impact/play (stamp slam, badge spin, pill pop, buddy hop), anticipation before impacts, idle float/breathing, and continuity of recurring elements across cuts.
- **Grounding:** floating rectangles/text on a grid with no cards, tracks, or shadows look unfinished. Diagrams need a visible track/container; cards need consistent radius/border/padding/shadow.

## House Style v2 Review Checklist (Tech Professor kit)

When reviewing a video built with our kit, check these in addition to the dimensions above:

- **Live selection-box captions (Green Box):** current chunk is 2–5 words, max 2 lines at 64px/900; past words grey `#8A8F99`, future ink; active word gets the pale-blue highlight (`#D2DDFF`, rotated −0.9°) inside a 2.5px accent frame with 4 corner handles; frame must hug the word without overlapping neighbours or clipping at screen edges; chunk changes are quick `EASE_OUT` transform settles (opaque, never ghosted); active-word pop is subtle (≤0.04 scale). Verify chunk word-split matches narration tokens (punctuation attached) and every cue lands on the right word.
- **Ferris crab Rust logo:** Rust mark must be the hand-built Ferris crab (`RustCrab`, crab orange `#F0512A`, raised pincers, white eyes + pupils, smile, blush, 4 legs) on a peach badge (`#FFE8DC`), never a gear-R Devicon or another generic crab icon. Check it reads clearly at 34–176px, is centered, and isn't squashed/clipped. No rotation/claw distortion except deliberate cue wiggles (±9° decaying).
- **Pixel buddy (terracotta `#C9654A` pixel critter):** perched on card/window top edges (top −32..−34, right 28), never covering a window title, right label, badge, or body text; hops/tilts are small and decay to neutral at loop frames.
- **Doodle loops (blue hand-drawn circles):** must be complete organic ellipses (JS-sampled wobble + second offset sketch pass at 50%); **no truncated arcs from dasharray/pathLength on ellipses under non-uniform SVG scaling**; size from real ellipse geometry (`0.92W × 0.871H`); the stroke must fully enclose the target with clear margin and never cross the text/letters/number it circles or neighbouring badges; rotation stays small (−1.5..−6°) so clearance holds at corners.
- **Sparkle bursts:** only on impact cues (verdict pill, stamp, MILLIONS); 4–6 four-point stars, EASE_BACK in → EASE_OUT travel → fade/shrink by ~16f; must sit inside card bounds (no clipping by `overflow: hidden`), never cover glyphs; colors from palette (accent/pass/white/crab, accentBright on dark).
- **Stamp & shock ring:** stamp solid pass-green border/white bg, rotate −4°, springs from scale ~1.15→1; shock ring/expanding pulse rings fade out before overlapping text; micro shake ≤4px decaying in <14f.
- **Window bars & cards:** traffic dots + centered bold title (+ optional mono right label); inner content padding accounts for the bar; active rows use chrome tint/border/shadow plus a growing 5px `MarkerBar`; chips active state = pale accent fill + accent border + slight rotate/scale; no overflow past the 876px content width or 1620px stage bottom.
- **Loop neutrality:** at the final frame every Hook/Closing transform must be neutral (emphasis 1, float 0, buddy hop/tilt 0, crab rotate 0, doodle progress 0, sparklesT null, pill scale 1/glow 0). Stage region (y≥560) pixel diff Frame 0 ↔ last frame must be 0 on stills (codec noise only from mp4).
- **Audio hygiene (if reviewing full video):** −14 LUFS / −1 dBTP; pad bed only in body (silent Hook/Closing); exactly 3 swipes; pops/chimes synced to the same word cues as visuals; no per-word ticks.

- **Named things in narration = illustration marks (v3.13):** every brand, programming language, framework, database, cloud/OS, GPU/vendor/model, tool, or famous person named in the narration MUST appear in the main-stage illustration on its word cue — `<DevIcon name="…">` (shared self-hosted registry, `scripts/fetch_brand_icons.py`), `<GpuCard>` for named graphics cards, `<PersonCard>` (licensed self-hosted portrait) for household-name people. Captions keep the spoken words and NEVER render marks/portraits. A named thing shown only as plain text in graphics, or a mark inside the Green Box, fails the audit.
- **Thumbnail freshness (v3.14):** every cover must be a fresh bold poster around its own topic (rolled archetype family, hero object/number/marks) — flag any cover that merely reskins the previous video's layout/skin/palette, any fixed light-card template reuse, any headline that wraps/clips at 270×480, and any PixelBuddy/mark clipped by its container. Place it beside the previous cover: composition AND world must differ, not just words.
- **Research thumbnail bar (v3.15):** flag any cover with >3 competing elements, >5 hook words, pale/pure-black low-contrast grounds, red-on-green text, graphics/seams crossing headlines, or critical copy outside x 120..960 / y 288..1248. Must read at 270×480 + squint; hero must fill the safe band.
- **Reference format check (v3.16):** covers default to the user-approved light-card reference (card 134/520/812 middle-band safe position); flag any cover that abandons it for dark arenas/splits without explicit user direction, any headline/payoff that wraps or clips at 270×480, and any card positioned outside the safe middle band.
- **Topic-recolor check (v3.17):** format/geometry must match the reference (card 134/520/812 safe band) but canvas/card colours, washes, accent hues, footer hero, and copy must be recreated from THIS topic — flag any verbatim cream/white clone of the reference skin.
- **Lottie illustrations (v3.5, when present):** runs on Remotion's frame clock via `<Lottie animationData={...} />` from `@remotion/lottie` (no `lottie-web` `play()` loop/timers); local licensed JSON (never remote-fetched at render time); mounts on its narration cue (nothing visible before the cue); recoloured to the semantic palette (red negative, green good/fix, blue neutral facts, rust hero stats only); sits inside the `SceneCard` / stage safe area and never covers the masthead, Green Box captions, PixelBuddy or the bottom safe zone; sized with `style={{width, height}}` so it is not clipped or stretched. If an illustration reads as generic flat clip-art and SVG cannot fix it, flag `@remotion/lottie` as the upgrade.

## Gotchas

- Do not soften obvious flaws with empty compliments. Be direct and constructive while keeping feedback actionable.
- Sample stills at beat entry frames, word-cue frames, phase boundaries, and mid-transitions — ghost states, blank cuts, overlaps, and truncated doodles hide at the boundaries.
- When a container/layout fix is needed, name the exact structural change (hero card filling the stage, slots present from beat start with spotlight chrome, token/type-scale values, exact inset/width numbers) — never "add more content" or "improve spacing".
- Avoid generic advice like "make it look more professional" or "improve the colors." Always specify what is wrong and what exact change fixes it.
- Do not critique audio, script, or pacing unless the user asks for a full video review. Keep focus on illustrations, icons, and visual assets — except when a visual defect is caused by an audio sync cue (then name the cue frame mismatch).
- If a doodle loop or circle appears cut/partial, check for `stroke-dasharray`/`pathLength` on `<ellipse>` with `preserveAspectRatio="none"` first (Chromium bug) and prescribe the JS-sampled polyline path instead.
- If a beat's illustration reads as generic flat shapes, clip-art, cluttered or lifeless, say so plainly and prescribe the `@remotion/lottie` upgrade (`<Lottie animationData={...} />` from `@remotion/lottie`, `npx remotion add @remotion/lottie`, local licensed JSON) — never vague 'make it pop' advice, and never Lottie for simple icons/badges.
- If a Lottie animation is proposed or present: no remote URL fetched at render time, no `lottie-web` `play()` loop/timers, nothing visible before its narration cue, nothing overlapping the masthead, Green Box captions, PixelBuddy or the bottom safe zone; specify the exact palette recolour and `style={{width, height}}`.
