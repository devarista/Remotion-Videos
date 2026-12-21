---
description: Create a new researched vertical tech Short (Remotion + TikTok/Shorts thumbnail) INSIDE the shared Remotion-Videos workspace at D:\dev\CariDuit\the-tech-prof\Remotion-Videos — no new npm install, no new template copy, shared global components, per-video folder + per-video Review Gate, mandatory review before any code/audio/render. Use when the user runs /gen-video with a topic or pasted title.
---

# /gen-video — Shared Remotion-Videos Short Builder

You are creating one new video inside the shared Remotion project `D:\dev\CariDuit\the-tech-prof\Remotion-Videos`. One install, one git repo, many compositions. Read and follow the `tech-shorts-remotion` skill (House Style v3.7 workspace layer) — it is authoritative for craft and workspace details; this command is the execution driver. Where this prompt and a skill conflict, this prompt's Hard Review Gate + workflow win.

## HARD REVIEW GATE — MANDATORY, TWO-PHASE, NO EXCEPTIONS (House Style v3.6 + Remotion-Videos workspace)

**Origin: on 2026-12-19 the agent treated supplied "Details" as approval, skipped the Review Gate, wrote Remotion code + audio and rendered before any approval. That must never happen again.** This block overrides every convenience instruction below; if any later section conflicts with it, this block wins.

**Target layout:** video folder `D:\dev\CariDuit\the-tech-prof\Remotion-Videos\videos\<slug>`; gate `videos/<slug>/review-gate.json` (`project == <slug>`); commands run from the `Remotion-Videos` root with the slug.

1. **PHASE 1 — GATE ONLY. Before explicit approval you may ONLY:** research the topic online (Step 1); generate at least 6 hook candidates, score them 1–10 on Stop power / Curiosity / Specificity / Controversy / Visualizability / Speakability, and pick the RECOMMENDED default + 2 alternatives (Step 2.5); roll the Delay 1 archetype (House Style v3.8: `python scripts/delay1_roll.py <slug>`) and draft the 7-beat script in that archetype's narrative recipe, audit Delay 1 -> Closing with the `ai-writing-signs` skill (full Wikipedia WP:AISIGNS catalog) and rewrite it with the `humanizer` skill (the Hook is never humanized/softened), and build the storyboard + verified facts/sources. Present the gate in chat only.
   - **FORBIDDEN before explicit approval:** creating `videos/<slug>` or any scaffold/template copy; running `npm run new -- <slug>`; writing `script-editable.md`, any Remotion scene/component/timeline/captions/cues/audio/thumbnail/review-gate file; editing shared kit files for the pending video; running `scripts/make_vo.py`, `scripts/mix_audio.py`, `scripts/audio_check.py`, `npm run audio`, `npm run audio:check`, `npm run render`, `npm run thumbnail`, `npm run dev`, `npm run stills`, `node scripts/stills.mjs`, `node scripts/video-cli.mjs studio|render|thumbnail`, `npm install`, `git init`, `remotion render|still|studio`, or `gate.py approve`.
2. **STOP — END THE TURN AFTER THE GATE.** Output only the Review Gate in chat: Default Hook (RECOMMENDED + score) + 2 scored Alternatives + Delay 1 archetype roll (House Style v3.8: `<id> — <name>`, roll `<k>/<N>` from seed `<slug>`) + full humanized 7-beat script (audited with `ai-writing-signs`) with word count and estimated duration + Storyboard table + Verified facts & sources + the question "Adjust the hook/script or proceed?". Then stop and wait.
3. **Approval is ONLY a new user message sent AFTER seeing the gate** that explicitly says to proceed/approve (e.g. "approved", "proceed", "go"). Supplied inputs ("Title", "Details", a locked hook/core visual/ending loop) are **not** gate approval. Never self-approve. Never infer approval from silence, from a hook selection alone, or from "everything below is locked". Never back-fill `script.md`/`script-editable.md` or the gate after building.
4. **PHASE 2 — BUILD. Only after that explicit user approval:** run `npm run new -- <slug> --title "<Working title>" --publish <YYYY-MM-DD>` from the `Remotion-Videos` root (no `npm install`, no git init, no template copy); write `videos/<slug>/script-editable.md` and `script.md` from the exact approved gate narration (put `Delay 1 archetype: <id>` under the `script.md` title and in the Delay 1 `Markers:` note); run `python scripts/gate.py seal <slug>`; record approval with `python scripts/gate.py approve <slug> --quote "<user's explicit approving message>"`; then run the shared slug commands (`python scripts/make_vo.py <slug>`, `npm run audio -- <slug>`, `npm run audio:check -- <slug>`, `npm run stills -- <slug> ...`, `npm run render -- <slug>`, `npm run thumbnail -- <slug>`). If the gate is missing, pending, belongs to another slug, or narration hash/timeline mismatches, scripts exit `[REVIEW GATE BLOCKED]` — never bypass, edit or delete a guard to force a build.
5. **Narration edits invalidate approval.** Any hook/beat/word/pause/marker change to `videos/<slug>/script-editable.md` requires: STOP -> `python scripts/gate.py reopen <slug>` -> present the changed narration + updated Review Gate in chat -> wait for a NEW explicit user approval -> `seal` (if pending) + `approve <slug> --quote "..."` -> regenerate VO, timeline, captions, cues, audio, stills, MP4 and thumbnail.
6. **Gate binding rule:** approval for one slug never authorizes another slug or shared-kit edits. The gate is bound to `<slug>`, its narration hash and its timeline narration. Shared-kit edits are only for universal fixes and must pass `npm run typecheck` for all videos. Never copy a gate or another video's `script.md`/`upload.json`.
7. **No shortcuts:** no "audio only", no "quick still", no "preview render", no "test TTS in the project" before approval. Gate guards (`scripts/gate.py`, package-script pre-guards, `make_vo.py`/`mix_audio.py`/`audio_check.py`/`stills.mjs`/`video-cli.mjs`, and the OpenCode `review-gate.js` plugin) exist to stop you — treat `[REVIEW GATE BLOCKED]` as a hard stop, not an obstacle.

## Workspace contract (short version — full table in `tech-shorts-remotion`)

- Root: `D:\dev\CariDuit\the-tech-prof\Remotion-Videos`. One shared `package.json` / `node_modules` / git repo / `scripts/` / `src/shared/` / `audio/sfx/` / `public/`.
- Shared House Style kit: `src/shared/theme.ts` (zones, colors, Beat types), `src/shared/fonts.ts` (regular Inter 700 + JetBrains Mono — never Inter Tight), `src/shared/motion.ts`, `src/shared/video.tsx` (`VideoSpecProvider`, `useVideoSpec`, `buildBeats`, `createCue`), `src/shared/components/*` (Layout, CaptionTrack, SceneKit, WrongStamp, PixelBuddy, Doodle, WindowBar, ComparisonBars, RustCrab, DevIcon, Stamp, IconBadge, LangIcon, etc.).
- Per-video folder `videos/<slug>/`: `index.ts` (composition def: `<slug>` + `<slug>-thumbnail`), `src/Video.tsx`, `src/Thumbnail.tsx`, `src/scenes/*`, `src/{constants,captions,cues}.ts`, `src/timeline.json`, `script.md`, `script-editable.md`, `video.json`, `review-gate.json`, `upload.json`, `audio/`, `voiceover/`, `out/`.
- Outputs: `videos/<slug>/out/tech-short.mp4`, `videos/<slug>/out/thumbnail.png`; mastered audio `videos/<slug>/voiceover/mix_final.wav` copied to `public/videos/<slug>/audio/mix_final.wav`, consumed by `Video.tsx` as `<Audio src={staticFile('videos/<slug>/audio/mix_final.wav')} />`.
- Never copy shared components/scripts into a video folder; if a visual component is reusable, promote it into `src/shared/` and typecheck every video. Never run `npm install` or `git init` per video.
- `videos/<slug>/video.json`: `{ "title": "...", "publishDate": "YYYY-MM-DD", "mix": { "keyLines": [{"name","start","end"}] }, "stills": { "frames": [] } }`. `keyLines` replaces per-video `KEY_LINES`; `stills.frames` feeds `npm run stills -- <slug>`.
- `<slug>` = kebab-case topic + target publish date (e.g. `rust-in-android-2027-01-05`), lowercase letters/digits/single hyphens, unique inside `videos/`. The generator refuses to overwrite an existing folder.

### Shared slug commands (run from `Remotion-Videos` root)

| Purpose | Command |
|---|---|
| Scaffold (after approval only) | `npm run new -- <slug> --title "<Working title>" --publish <YYYY-MM-DD>` |
| Seal pending gate | `python scripts/gate.py seal <slug>` |
| Record approval | `python scripts/gate.py approve <slug> --quote "<explicit user approval>"` |
| Reopen after script edit | `python scripts/gate.py reopen <slug>` |
| Inspect gate | `python scripts/gate.py status <slug>` / `require <slug>` / `list` / `require-workspace` |
| VO + timeline | `python scripts/make_vo.py <slug>` |
| Mix + master + QA | `npm run audio -- <slug>` |
| Loudness check | `npm run audio:check -- <slug>` |
| Stills audit | `npm run stills -- <slug> [frame ...] [--out-dir <dir>]` |
| Render MP4 | `npm run render -- <slug>` |
| Thumbnail | `npm run thumbnail -- <slug>` |
| Studio (all approved comps) | `npm run dev` |
| Typecheck all | `npm run typecheck` |
| Refresh shared SFX cache | `npm run sfx:fetch` |

## Required skills — load explicitly every run at these steps

Use the Skill tool each time; if a skill cannot load, read `C:\Users\arzaa\.agents\skills\<skill-id>\SKILL.md` before continuing. Never skip a required skill. Precedence: Hard Review Gate, House Style and this command override generic skill advice; skip web-only guidance that does not apply to a deterministic 1080×1920 video.

| Step | Required skill(s) | Required use |
|---|---|---|
| Phase 1 — research, script, gate | `tech-shorts-remotion`, `video-illustration-critic`, `humanizer`, `ai-writing-signs` | Load `tech-shorts-remotion` before research. Apply `video-illustration-critic` to the storyboard/illustration plan. Load `ai-writing-signs` and audit the drafted 7-beat script against the full Wikipedia WP:AISIGNS catalog — report every AI-writing tell per beat (significance puffery, superficial -ing tails, vague attribution/connection, negative parallelisms, rule of three, AI vocabulary clusters, copula avoidance, chatbot residue, hedging disclaimers, placeholders/editing notes, citation/markup tells, historical and misc signs) and rewrite Delay 1 → Closing to remove them while keeping facts, numbers, names, versions, pause markers and beat word budgets intact. Avoid tells when drafting hook candidates; never edit the chosen Hook — flag any tell to the user instead. Then load `humanizer` and rewrite Delay 1 → Closing (Hook verbatim, facts/numbers unchanged) before the gate; run both passes on publishing descriptions before upload. |
| Phase 2A — scaffold, scripts, every code change | `karpathy-guidelines` | Load immediately after approval, before your first file edit, and keep it active through scenes, thumbnail and scripts: state assumptions, minimum necessary code, surgical changes, clear success criteria, verify. |
| Phase 2B — scene & thumbnail design | `impeccable` | Load before designing the seven scenes and thumbnail; run its setup/craft-floor + relevant new-work/critique/polish playbook. Use its craft for hierarchy, typography, spacing, color, depth, on-screen copy and final polish inside the House Style zones/palette. Do NOT generate web design docs (PRODUCT.md/DESIGN.md) or apply responsive/touch/product-UI rules unless asked; never replace the House Style. Re-apply its critique/polish lens before final render and thumbnail export. |
| Phase 2C — after baseline scene layouts exist, before locking choreography | `find-animation-opportunities` | Read-only sweep of `videos/<slug>/src/scenes` for static or under-animated moments that genuinely improve clarity/emphasis through motion. Report findings in chat, do NOT edit source during the sweep; reject decoration; implement only accepted proposals afterward while obeying narration cues, nothing at frame 0, one lead per beat, no same-frame pile-ups. |
| Phase 2D — during motion/choreography implementation | `gestures` | Required and evaluated every run before animating any scene that depicts direct manipulation (drag, swipe, fling, sheet, swipe-to-dismiss, hold-to-confirm, physical throw/snap). Translate its track-1:1 → release physics, velocity-seeded spring, interruptibility, snap-back and edge-resistance rules into deterministic frame-driven Remotion motion. Never add live pointer/touch handlers. If no scene depicts a gesture, record `gestures: N/A — no gesture scene`; never invent one. |
| Phase 2E — after scenes + choreography exist, before final QA/render | `improve-animations` | Read-only senior motion audit using its audit workflow + plan template. Return a prioritized self-contained plan in chat; do NOT edit source during the audit. Respect deliberate House Style choices (no frame-0, sequential narration sync, caption lock, progress/counter rules) and do not re-litigate them. Execute accepted fixes afterward, then run stills, QA and final render. |
| Final delivery | `video-illustration-critic`, `humanizer` (publishing copy only), `karpathy-guidelines` verification | Final illustration/thumbnail review; humanized upload description; verify every gate before claiming done. |

## Phase 1 — Gate only (no files, no scaffold, no code, no audio)

### Step 1: Research (online)
Verify the core claim, numbers, dates, names, versions and counterpoints from primary sources. Pick the most surprising, verifiable, visually teachable angle. Record source URLs + exact facts for the gate.

### Step 2: Script
- Draft seven beats: Hook → Delay 1 (the rolled v3.8 archetype's narrative recipe — never default to "You picture X. Wrong." / the WrongStamp panel) → Delay 2 (escalation/evidence) → Rehook → Answer → Payoff → Closing. Target 40–48 s, hard cap 50.0 s at +15% edge-tts pace.
- **Delay 1 archetype roll (mandatory, House Style v3.8):** from the `Remotion-Videos` root run `python scripts/delay1_roll.py <slug>` (seed = proposed slug; deterministic sha256 roll skipping the last two recorded videos' archetypes; canonical ids in `scripts/delay1_archetypes.json`, recipes in `tech-shorts-remotion` House Style v3.8). Write Delay 1 with the rolled archetype's narrative recipe and build its storyboard row + `Delay1Scene` from its visual recipe; `WrongStamp`/the expectation-panel layout is allowed ONLY when the roll lands on `myth-bust-wrong-stamp`. Never re-roll to chase a favourite.
- Load `ai-writing-signs` and audit the drafted 7-beat script against its full Wikipedia WP:AISIGNS catalog (content, language/grammar, style/formatting, chatbot residue, hedging disclaimers, placeholders/editing notes, markup, citations, comment/edit-summary, historical and misc signs). Report the hits per beat and rewrite Delay 1 → Closing to remove them — make significance/puffery specific, replace superficial `-ing` tails and vague attribution/connection with the actual fact or result, cut invented negative-parallelism half-claims, use the real item count instead of rule-of-three padding, prefer plain `is/are/has` and precise verbs, and delete chatbot residue, disclaimers and placeholders. While drafting hook candidates avoid the tells; once a Hook is selected for the gate, keep it verbatim and flag any tell to the user instead of changing it. Preserve every `[[pause: 250ms]]` marker, all facts/numbers/names/versions, precise technical terms, approximate beat word counts within ~±3 words, and any sound-keyword beat. Do not over-correct into uniform short sentences, monotonous punctuation, or new triads.
- Load `humanizer` and rewrite Delay 1 → Closing in plain human speech (no em-dash chains, stock AI words, staged one-liners, aphorism couplets). Keep the Hook verbatim (≤ ~5 s), all facts/numbers/names/versions exact, approximate beat word counts within ~±3 words, and any sound-keyword beat. Re-run the `ai-writing-signs` audit on the humanized result and fix any tell the rewrite introduced.
- **Pause markers (mandatory, House Style v3.9):** place `[[pause: 250ms]]` inline immediately after every non-final sentence period inside each beat (e.g. `Everyone says write more tests. [[pause: 250ms]] Nobody mentions...`). No marker at beat end, after `?`/`!`/`;`/`:`, or after decimals like `1.5`. Count markers and include `markers × 250 ms` in the gate's estimated duration and editable narration preview.
- Closing must ask "What do you think?" and invite debate; no generic CTA.

### Step 2.5: Hook search (mandatory)
Generate at least 6 candidates, score each 1–10 on Stop power / Curiosity / Specificity / Controversy / Visualizability / Speakability, then choose the RECOMMENDED default (used in the script) + 2 scored alternatives. Do not soften the Hook with the humanizer.

### Step 3: Mandatory Review Gate — STOP
End your turn and output ONLY the Review Gate in chat:
- **Default Hook** (RECOMMENDED + score) + **2 scored Alternatives**.
- **Delay 1 archetype (v3.8, mandatory):** `Delay 1 archetype: <id> — <name>` + the roll line (`roll <k>/<N>, seed "<slug>", skipped <ids>` from `python scripts/delay1_roll.py <slug>`); the Delay 1 narration and storyboard row follow that archetype's narrative + visual recipe.
- **Full 7-beat script** (AI-signs-audited and humanized Delay 1 → Closing, Hook verbatim, facts intact) with word count and estimated duration inside 40–50 s, plus a preview of the editable narration including the mandatory `[[pause: 250ms]]` markers after every non-final sentence period and any custom `[[markers]]` notes. Workspace rule: do NOT create `videos/<slug>/` or write `script-editable.md`/`script.md` before approval — show everything in chat.
- **Storyboard table** per beat: green-box headline, one hero visual, on-screen copy, narration cue words, sound cue, negative/positive colour roles.
- **Verified facts & sources** (URLs).
- The question: **"Adjust the hook/script or proceed?"**

Then stop and wait for a NEW user message explicitly approving. Never self-approve.

## Phase 2 — Build (ONLY after explicit user approval)

### Step 4: Scaffold + gate + VO/audio
1. Load `karpathy-guidelines` before editing anything. Choose `<slug>` = topic + publish date. From `Remotion-Videos` root: `npm run new -- <slug> --title "<Working title>" --publish <YYYY-MM-DD>`. This writes the video skeleton, pending `review-gate.json`, `video.json`, empty cues, and updates `src/registry.ts`. Do not run `npm install`, do not `git init` inside the video folder.
2. Write `videos/<slug>/script-editable.md` from the exact approved gate narration using this machine-parsed layout:
   ```md
   # Script (editable) — <Title>

   ## 1 · Hook
   Narration:
   <exact approved spoken text with mandatory [[pause: 250ms]] after every non-final sentence period>

   Markers: production notes only (optional)
   ```
   Number all seven sections in order; each needs a `Narration:` block (one paragraph) before the blank line / `Markers:` block. The single line `## N · Title` and the `Narration:` block are parsed by `gate.py` and `make_vo.py`; any other `[[...]]` marker is stripped from spoken text. Then write `videos/<slug>/script.md` — the human record of the same approved narration (no inline markers; put `Delay 1 archetype: <id>` directly under the title so later rolls skip it, and add word count, estimated/actual duration, and a pause/marker table with `[[pause: Nms]]` converted to frames at 30 fps).
3. Update `videos/<slug>/video.json` title/publishDate if needed. Run:
   - `python scripts/gate.py seal <slug>` (pending gate gets narration + SHA-256 from `script-editable.md`)
   - `python scripts/gate.py approve <slug> --quote "<exact user's explicit approving message>"`
4. `python scripts/make_vo.py <slug>` → reads `videos/<slug>/script-editable.md`, generates VO/timeline (content-hash cached; no manual cache deletion), writes `videos/<slug>/src/timeline.json`. Verify `timeline.totalDurationSec` inside 40–50 s (hard cap 50.0; target 40–48). If the narration needs any edit, STOP: edit `script-editable.md`, run `python scripts/gate.py reopen <slug>`, present the changed narration + updated Review Gate, wait for fresh explicit approval, then `approve` again and re-run VO.
5. Update `videos/<slug>/src/captions.ts` (`CAPTION_CHUNKS` 2–5 word inclusive ranges within each beat, `CAPTION_OVERRIDES`, `NEGATIVE_WORDS`, red only for negative/wrong/bad), `videos/<slug>/src/constants.ts` (`GREEN_TEXT` short ALL-CAPS display lines), and `videos/<slug>/audio/cues.json` (declarative `{beat, word, offsetMs, sound, stem, gainDb, pan, note}` schedule; background music pad is procedural; use the shared SFX palette; protected-line windows go in `video.json` → `mix.keyLines`). Word indices match `cues.ts`; `word: null` is relative to beat start.
6. Run `npm run audio -- <slug>` then `npm run audio:check -- <slug>`. QA report: `videos/<slug>/audio/qa-report.json`; master: `videos/<slug>/voiceover/mix_final.wav` copied to `public/videos/<slug>/audio/mix_final.wav`. Gate: −14.0 ±0.5 LUFS, ≤ −1.0 dBTP, stem-sum error 0, key-line deltas in limits, 48 kHz/24-bit/2ch exact duration. If you change cues or key lines, re-mix and re-check.

### Step 5: Design + code the scenes (shared kit, bespoke visuals)
1. Load `impeccable` for scene and thumbnail craft within House Style: warm cream canvas, 44px graph-paper grid, animated content-hugging macOS `SceneCard` vertically centered in the main stage (slim title-bar window at scene start, grows/shrinks with each reveal via `cardHeightAt` / `SceneCard`), PixelBuddy as an absolute sibling riding the top edge unclipped, symmetric 102px gutters, Green Box captions, regular Inter 700 headings (never Inter Tight), semantic colours: ink, blue accent = UI/neutral facts, rust/orange = neutral hero stats/Rust, green = good/fix, red = negative/wrong/bad; no frame-0 render, sequential narration sync, no two major elements starting on the same frame (stagger ≥6–12f), nothing in top `y 0..220` except the 6px progress bar, nothing in bottom `y 1620..1920`.
2. Build seven bespoke scenes in `videos/<slug>/src/scenes/{HookScene,Delay1Scene,Delay2Scene,RehookScene,AnswerScene,PayoffScene,ClosingScene}.tsx` using shared components from `../../../../src/shared/components/<Name>`, local `BEATS`/`COLORS`/`CARD_SHADOW` from `../constants`, and `cue` from `../cues`. Keep scene-local custom illustrations inside the video; do not fork shared kit components. `src/Video.tsx` already wires the provider, grid, beat Sequences and audio. Use the v3.2 reference (latest video) for reveal-step patterns; use `WrongStamp` and the expectation-panel layout ONLY when the rolled Delay 1 archetype is `myth-bust-wrong-stamp` (v3.8), otherwise build `Delay1Scene` from the rolled archetype's visual recipe; use `CAPTION_OVERRIDES` instead of editing narration for captions.
3. **Motion opportunity sweep (required):** load `find-animation-opportunities`; audit the seven scene files read-only after baseline layouts exist. It reports only — keep proposals in chat. Implement accepted opportunities in the scenes afterward, honouring narration cue frames, one-lead-per-beat, no frame-0 and no same-frame pile-ups; reject decoration.
4. **Gestures (required every run):** load `gestures`. If any scene depicts a drag, swipe, fling, bottom sheet, swipe-to-dismiss, hold-to-confirm or physical throw/snap, apply its tracking/release/interruption/spring/snap-back rules as frame-driven Remotion animation (never live touch handlers). If no scene depicts a gesture, explicitly record `gestures: N/A — no gesture scene` in your build notes.
5. **Motion audit (required):** after scenes + choreography exist, load `improve-animations`; run its read-only audit and return a prioritized self-contained plan in chat. Execute accepted fixes afterward, keeping deliberate House Style rules intact. Do not edit source during the audit itself.
6. Re-apply `impeccable`'s critique/polish lens on scenes + thumbnail before export. If a beat's hero illustration is genuinely weak after that review, follow the v3.5 Lottie escalation rule (local-only licensed JSON, frame-synced `<Lottie>`, semantic palette; install `@remotion/lottie@4.0.550` + `lottie-web` at the workspace root only when actually used).

### Step 6: QA, render, thumbnail
Run from the `Remotion-Videos` root, in order:
1. `npm run typecheck` — zero errors across shared kit + all registered videos. If you edited shared kit, re-run and verify other videos still compile.
2. `npm run audio -- <slug>` (if cues/key lines changed) and `npm run audio:check -- <slug>` — inspect `videos/<slug>/audio/qa-report.json`: −14 ±0.5 LUFS, ≤ −1.0 dBTP, `measure_loudness.py` exit 0, stem-sum error 0, key-line deltas in limits, 48 kHz/24-bit/2ch exact duration.
3. **Stills audit:** `npm run stills -- <slug> [frames...]` (or set `stills.frames` in `video.json`; default output `videos/<slug>/out/stills/`). Sample at minimum frame 0 (grid + masthead only, no scene/caption), each beat's first-cue and mid-beat frames, every emphasis/cue frame, caption override/punctuation/past-word frames, and the final frame. Inspect for cue timing, clipping, card symmetry/centering, PixelBuddy unclipped, negative-red vs green-fix vs blue-UI vs orange-hero colours, caption selection frame, trimmed copy, and no frame-0 poster. Review the hero illustrations + thumbnail with the `video-illustration-critic` lens (readable at phone size, on-palette, consistent with the kit, motion tied to narration). Keep short evidence notes.
4. `npm run render -- <slug>` → `videos/<slug>/out/tech-short.mp4` (only composition `<slug>`). Re-render after any later visual/caption/audio edit. Retry once on transient headless browser timeouts.
5. **Final MP4 verification:** `ffprobe` → h264 1080×1920 30/1 + aac 48000 stereo, duration 40–50 s (hard cap 50.0; video duration ≈ timeline + ~1 frame); re-measure the MP4 audio with `python scripts/measure_loudness.py videos/<slug>/out/tech-short.mp4 --target-lufs -14 --lufs-tolerance 0.75 --target-true-peak -0.5 --pretty` (`status: pass`); extract frame 0 + key frames from the MP4 and re-run pixel checks.
6. `npm run thumbnail -- <slug>` → `videos/<slug>/out/thumbnail.png` (1080×1920). Follow House Style §G in `tech-shorts-remotion`: warm cream + 44px grid + soft rusty top-right / blue bottom-left washes; white card `left 134 / top 520 / width 812`, `2px solid #E6E2D8`, radius 28, padding `64px 56px 62px`, PixelBuddy `size 100 / tilt -4 / top -44 / right 26`; exactly FOUR poster elements: kicker (blue rounded square + `THE TECH PROFESSOR`), oversized 3-line headline (Inter 700, 152px/0.93, tracking −0.045em; subject line + one-word turn + blue verdict; rewrite from this video's approved hook/verdict, no wrapped/4th line), footer row (subject icon/DevIcon size 104 + 41px `Why …` payoff ≤ ~24 chars), and PixelBuddy. No captions, screenshots, extra chips, CTA, platform logo, watermark or handle. Inspect full-res + 270×480 downscale; cross-check copy against verified facts. Do not add facts the script lacks.
7. **Skill verification:** confirm `karpathy-guidelines` success criteria are checked; `find-animation-opportunities` sweep notes (accepted/rejected); `gestures` applied or explicit N/A; `improve-animations` audit findings + fixes applied; `impeccable` polish pass completed on scenes/thumbnail.
8. **Final report:** workspace root + commit hash (if repo committed), video folder `videos/<slug>/`, output paths `videos/<slug>/out/tech-short.mp4` + `videos/<slug>/out/thumbnail.png`, duration, size, codec/streams, audio loudness/TP for master + MP4, key-line numbers, thumbnail checks, stills/sync evidence, required-skill application summary, the **publishing plan after render** (item 11 below), and any material unresolved risks. Never claim done without these gates.
9. **Humanizer + script record check:** the narration in `videos/<slug>/script-editable.md`, `script.md`, `src/timeline.json` and `src/captions.ts` is the approved AI-signs-audited, humanized text (Hook verbatim, technical terms unchanged); the publishing description must pass through `ai-writing-signs` and `humanizer` before `/upload` (prose only; hook first block, watch-next link, subscribe line, hashtags and facts intact) and is saved in `videos/<slug>/upload.json`.
11. **Publishing plan after render (mandatory, plan ≠ upload):** with the final report, hand back the publishing plan from the "Publishing plan after render" section below — drafted `title` / `description` / `tags` / `hashtags` / `settings` / `pinnedComment` / `watchNext` / `playlist` / `communityPoll` / `crossPost` / asset paths, length + fact checks, manual steps labeled as manual (pin, playlist, poll, cross-post, VTT, 24–72 h metrics), and the closing tip: `Tip: after render, tell Alessio to run /upload <slug>.` Never invoke `/upload`, stage files, or publish from this command.
10. **Git:** the single Remotion-Videos repo is the only repo. Never `git init` inside `videos/<slug>`. Commit at milestones when working in the repo (scaffold, approved script, scenes, audio + render, thumbnail), scoped to the relevant video/shared changes; report the latest commit hash.

## Publishing plan after render (mandatory — Plan ≠ upload)

Rendering/QA never uploads. **After render + thumbnail QA pass, every build must also hand back a ready-to-run publishing plan** — drafted metadata only, in chat. You do **not** invoke `/upload`, stage files to public URLs, or publish from this command; publishing runs only when the user separately runs `/upload`.

1. **Draft the `upload.json` package** (save a copy in `videos/<slug>/upload.json` only when the user asks to; otherwise show it in the plan). Shape per the `youtube-upload` skill source of truth — do not invent fields or copy another video's package:
   - `title` — House Upload Formula: target 40–60 chars (max 100), keyword + tension front-loaded; no hashtags, emojis or ALL CAPS.
   - `description` — hook first block (≤ ~140 chars) → watch-next Short (`▶ Watch next: <title>` + link, ideally the previous same-series Short; update with the real link once the prior video is live) → subscribe line → 3–4 trailing hashtags at the end only. Prose blocks pass through **`ai-writing-signs` + `humanizer`** before the plan; keep hook block, watch-next link, subscribe line, hashtags and every fact/number/version verbatim.
   - `tags` — 10–15 relevant tags, specific → broad, joined ≤ 500 chars.
   - `settings` — `category_id: 28`, `privacy_status: public`, `made_for_kids: false`, `default_language: en`, `default_audio_language: en`, `license: youtube`, `embeddable: true`, `public_stats_viewable: true`, `notify_subscribers: true`, `publish_at: ""`.
   - `pinnedComment` — one debate-inviting question mirroring the closing beat (e.g. the "What do you think?" topic question), ready to paste.
   - `watchNext` — prior Short id/title/link (or `null` + "newest after this posts" note).
   - `playlist` — topic playlist name + existing video IDs in order, or a suggested new playlist + 2–4 related IDs.
   - `communityPoll` — two-line question + 3 options mirroring the video's central choice (if the Community tab is available).
   - `crossPost` — TikTok / Reels one-line hook caption + 3–4 tags (never `#fyp`/`#viral` spam).
   - `video` / `thumbnail` paths — `videos/<slug>/out/tech-short.mp4` and `videos/<slug>/out/thumbnail.png`, with size + duration.
2. **Show the plan as a checklist** in the handoff: title/desc length check, humanizer note, asset paths/sizes, and the exact run command. End the plan with this tip verbatim:
   > Tip: after render, tell Alessio to run `/upload <slug>`.
3. **Label manual steps clearly — Zapier cannot do them** (never claim them done):
   - post + pin `pinnedComment` immediately after upload; reply to early comments;
   - create/add the playlist in YouTube Studio;
   - Community poll (if available);
   - cross-post the vertical MP4 + thumbnail to TikTok / Reels / X / LinkedIn with the `crossPost` copy;
   - optional accurate `.vtt` in Studio → Subtitles (accessibility polish, not a blocker);
   - 24–72 h metrics check (Viewed vs. swiped away, average % viewed, comments, subscribers, traffic sources; no title/thumbnail edits for 48 h unless a factual error).
4. If `upload.json` already exists for this slug, reuse it verbatim (save the humanizer/AI-signs pass result there) and only re-validate limits/facts.

## Publishing handoff (separate explicit step)

Rendering/QA never uploads, and the publishing plan above is **plan only** — it stages nothing and publishes nothing. When the user is satisfied, they run `/upload <slug>` from the `Remotion-Videos` root (or `/upload` inside the video folder) to activate the `youtube-upload` skill — public-immediately YouTube Shorts upload via Zapier, House Upload Formula, mandatory humanizer pass on the description, read-back verification, and manual pinned-comment/playlist/cross-post handoff. Do not invoke `/upload` or publish automatically; mention the command in your handoff report.

## Critical House Style reminders (full details in `tech-shorts-remotion`)

- **Thumbnail:** mandatory `out/thumbnail.png`; 4 elements only; 3-line headline with one-word twist + blue verdict; centered 812px card; PixelBuddy on top-right edge; no frame-0 poster rule applies only to the video, never to the static thumbnail.
- **Captions:** chunk 2–5 words within a beat; no static caption text; active-word live selection box; trailing punctuation outside the box; past-word contrast ≥ `#5F6672`; negative words red text/highlight/frame; overrides never change narration.
- **Motion:** `useCurrentFrame()` inside `<Sequence>` is sequence-local; `Layout` adds `beat.startFrame` only for the global progress bar; cues come from `cue(beatId, wordIndex)`; progress bars `scaleX` with `easeProgress`; counters ease-out `countUp`; no `hit`/`ping` for progress; no same-frame major starts.
- **Colour semantics:** red `#EF4444` = negative/wrong/bad only; green `#18B46B` = good/fix/safe; blue `accent` = neutral UI/facts/annotation; rust/orange = neutral brand/hero stats/Rust; terracotta `#C9654A` = PixelBuddy only.
- **Delay 1 variety (v3.8):** every video rolls its Delay 1 archetype with `python scripts/delay1_roll.py <slug>` (deterministic random from the slug, skipping the last two recorded videos); the expectation-panel + round `WrongStamp` layout is allowed ONLY for `myth-bust-wrong-stamp`; record `Delay 1 archetype: <id>` in the gate, `script.md` and `script-editable.md` Markers.
- **Pause markers (v3.9):** every beat places `[[pause: 250ms]]` after every non-final sentence period inside the beat; none at beat end, after `?`, or after decimals; count them in the gate duration and list them in `script.md`'s pause table.
- **No shortcuts:** if anything is stale, blocked, or mismatched, STOP and report it rather than working around the gate.
