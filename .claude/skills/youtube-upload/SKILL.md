---
name: youtube-upload
description: Publish a finished The Tech Professor vertical Short from its project folder to YouTube via Zapier — read or derive the locked clickable title, description, tags, hashtags and 9:16 thumbnail, upload public immediately with subscriber notifications on, verify the live Short, and hand off the pinned comment, playlist/watch-next link, Community poll, cross-post copy and 24–72 h virality follow-up. Use when the user runs /upload inside a video project folder or asks to upload, publish, or package a finished Short for YouTube.
---

# YouTube Upload — The Tech Professor Shorts (Zapier)

`/upload` activates this skill. Resolve the target first:
- **Legacy single-video project:** the **current project folder** contains `review-gate.json`, `src/timeline.json`, `out/tech-short.mp4`, `out/thumbnail.png`; all relative paths below point there.
- **Remotion-Videos workspace (`/upload <slug>` or cwd inside `Remotion-Videos`):** work in the workspace root and target `videos/<slug>/`. Resolve the slug from the first positional token of `$ARGUMENTS` (or the current `videos/<slug>` folder), and treat any remaining `$ARGUMENTS` as the exact title override. Every relative path below (`out/...`, `src/...`, `upload.json`, `script*.md`, `review-gate.json`) resolves inside `videos/<slug>/`; shared code is `src/shared/`, shared scripts are root `scripts/` with `<slug>`, the master mix is `public/videos/<slug>/audio/mix_final.wav`, and the MP4/thumbnail are `videos/<slug>/out/tech-short.mp4` + `videos/<slug>/out/thumbnail.png`. Run workspace reads from the root and pass the slug: `python scripts/gate.py require <slug>`, `npm run render -- <slug>`, `npm run thumbnail -- <slug>`.
- **Workspace preflight additions:** `python scripts/gate.py require <slug>` must pass (approved gate for this exact slug, narration hash + timeline match); `videos/<slug>/review-gate.json` must have `project == <slug>` and `status == "approved"`. Freshness: no video input may be newer than the MP4 among `videos/<slug>/**` (except `out/`, `upload.json`, `video.json` non-code metadata), shared `src/shared/**`, `src/Root.tsx`, and `public/videos/<slug>/audio/mix_final.wav`; no thumbnail input may be newer than the PNG among `videos/<slug>/src/Thumbnail.tsx`, `videos/<slug>/src/constants.ts`, `src/shared/**`, and `src/Root.tsx` (do NOT count `src/registry.ts` or `scripts/video-template/**` — they legitimately change when another video is added). If `upload.json` exists it must be newer than `videos/<slug>/src/timeline.json` and `videos/<slug>/src/Thumbnail.tsx`; otherwise stop and tell the user to run `npm run render -- <slug>` / `npm run thumbnail -- <slug>` from the workspace root. Never re-render or edit project files during upload.

**Locked defaults:** upload **public immediately** via the connected Zapier YouTube account **The Tech Professor** (`@the_techprofessor`, channel ID `UCp4PSOiA5EmsoMBW719ebvQ`), with subscriber notifications on, using the 9:16 thumbnail `out/thumbnail.png` (the default YouTube thumbnail — `upload.json.thumbnail` defaults to `out/thumbnail.png` unless a manifest overrides it). Running `/upload` is explicit authorization to publish — **do not ask for another confirmation** unless a hard gate below fails. Only use private/unlisted/scheduled publishing if the user explicitly asks for it in the current conversation.

## 0. Source of truth

Precedence: current user instructions → non-empty `$ARGUMENTS` (exact title override, strip wrapping quotes) → `upload.json` in the project root → derive everything with §2 from `src/timeline.json`, `src/Thumbnail.tsx` and the channel's existing Shorts.

- `upload.json` is **project-local**, never copied between videos. It holds the locked package: `title`, `description`, `tags`, `hashtags`, `settings`, `pinnedComment`, `watchNext`, `playlist`, `communityPoll`, `crossPost`, plus `video` / `thumbnail` paths (`thumbnail` defaults to `out/thumbnail.png`, the YouTube default).
- If `upload.json` exists, use it verbatim except for a non-empty `$ARGUMENTS` title override. Still validate limits, thumbnail/description consistency and facts against `src/timeline.json`.
- Without `upload.json`, generate the full package using §2. Do not stall asking the user to pick a title; choose the strongest formula match and go.
- Never re-render, edit project files, or change `out/*` during an upload.
- **Humanizer pass on the description (mandatory, every upload):** the publishing description must be run through the user's `humanizer` skill (`blader/humanizer`, skill id `humanizer` — load it with the Skill tool or read `C:\Users\arzaa\.agents\skills\humanizer\SKILL.md` / `~/.config/opencode/skills/humanizer/SKILL.md`) before it is saved to `upload.json` or sent to YouTube. Rewrite only the prose blocks — keep the hook first block (≤ ~140 chars), the watch-next title + link, the subscribe line, the 3–4 trailing hashtags and every fact/number/version verbatim; then re-validate title/description/tags limits and facts. Never upload an un-humanized description. If the video is already live with an older description, update it in place (YouTube Data API `videos.update`, `part=snippet`, resending title + tags + categoryId + languages with the new description) instead of re-uploading, verify by reading the video back, and update `upload.json` to match.
- **File fields need public URLs (Zapier):** `video` and `thumbnail` are file fields. Passing a local path makes Zapier turn the string into a `.txt` file, and YouTube rejects it with `Media type 'text/plain' is not supported.` Stage the MP4 + PNG at temporary public direct URLs (e.g. `curl -F "reqtype=fileupload" -F "time=1h" -F "fileToUpload=@<abs path>" https://litterbox.catbox.moe/resources/internals/api.php`), HEAD-verify `Content-Type` (`video/mp4` / `image/png`) and byte size, then pass those URLs to Upload Video (and the thumbnail URL to Update Video Thumbnail). After a failed attempt, run Find Video before retrying — never create a duplicate.

## 1. Preflight — hard gates (read-only; stop on any failure)

1. **Files exist and are non-empty:** `out/tech-short.mp4`, `out/thumbnail.png` (or manifest paths).
2. **Video contract with `ffprobe`:** H.264, **1080×1920** (9:16 vertical), 30 fps, has audio, duration **5–180 s** and within 0.6 s of `totalDurationSec` in `src/timeline.json`. Any vertical/square video up to 3 minutes is automatically a YouTube Short — never require `#Shorts` for classification.
3. **Thumbnail contract:** PNG or JPEG, **≤ 2 MB** (Zapier limit), 1080×1920 / 9:16 House Style v3 cover, legible at 270×480.
4. **Freshness in the project root:**
   - No video input may be newer than the MP4: `src/Video.tsx`, `src/scenes/**`, `src/components/**`, `src/constants.ts`, `src/cues.ts`, `src/captions.ts`, `src/timeline.json`, `src/fonts.ts`, `src/motion.ts`, `public/audio/mix_final.wav`.
   - No thumbnail input may be newer than the PNG: `src/Thumbnail.tsx`, `src/Root.tsx`, `src/constants.ts`, `src/fonts.ts`, `src/components/{DevIcon,RustCrab,PixelBuddy}.tsx`.
   - If `upload.json` exists, it must be newer than both `src/timeline.json` and `src/Thumbnail.tsx`; otherwise it is stale metadata from another video/project — stop and report.
   - On staleness: stop and tell the user to run `npm run render` / `npm run thumbnail` (and refresh/remove `upload.json` if stale); never upload a stale render.
5. **Connected channel is correct:** inspect Zapier actions, then run the YouTube channel lookup read action (`find_channel` / `youtube_find_channel`) against the default connection. Confirm title **The Tech Professor**, handle **@the_techprofessor**, channel ID **UCp4PSOiA5EmsoMBW719ebvQ**. If no connection or a different channel is connected, stop and report the mismatch; never upload to another channel. Never print internal connection IDs or tokens.
6. **Manifest validation (if `upload.json` used):** title ≤ 100 chars, description ≤ 5,000 chars, joined tags ≤ 500 chars (commas included), 3–5 hashtags present at the end of the description, no `#Shorts` requirement, copy matches `src/timeline.json` facts (numbers, names, verdict).

## 2. Metadata formula — House Upload Formula

The package must make three things identical: **what the thumbnail promises, what the first 3 seconds say, and what the title claims.** Nothing in the metadata may add a fact the narration does not make.

### 2.1 Title

Target **40–60 characters** (absolute max 100; front-load the keyword + tension inside the first ~40). No hashtags, no emojis, no ALL CAPS, no “You won’t believe”, no clickbait contradicted by the video, no unanswered question.

- **Pattern A — numbers/paradox (preferred when the script has two contrasting verified numbers):**
  `<Context> Has <Big Number> <Unit>. <Challenger> Has <Small Number>. <Verdict>.`
  Worked example (this channel's C-vs-Rust video, locked): `Linux Has 35M Lines of C. Rust Has 65K. Rust Still Won.` (55 chars).
- **Pattern B — contrarian/curiosity claim:**
  `<Subject> Is <Quietly|Actually|Still> <Verb> <Outcome>.`
  Example: `Rust Is Quietly Winning Inside the Linux Kernel` (47 chars).
- **Pattern C — payoff/search-first:**
  `<A> vs <B>: Why <Surprising Verdict>`
  Example: `35M Lines of C vs 65K Rust: Why Rust Still Won` (46 chars).

Choose A if exact numerals are punchy and verified; otherwise B or C. Use digits for large numbers (`35M`, `65K`). Never reuse the C-vs-Rust title for another video.

### 2.2 Description

Target **600–1,200 characters** (max 5,000). Structure:

```text
<Hook restatement + the paradox/question — 1–2 sentences; keep this first block ≤ ~140 chars>

<3–5 sentence explanation using the script's exact facts, names and search keywords; no new claims>

<1-line thesis / payoff>

▶ Watch next: <Related video title>
<https://www.youtube.com/shorts/VIDEO_ID>

🔔 Subscribe to @the_techprofessor for a new tech lesson every day.

#Hashtag1 #Hashtag2 #Hashtag3 #Hashtag4
```

- First block must work as a search snippet and repeat the hook's tension.
- Include the exact entities/numbers from the script (e.g. Linux kernel, Rust, C, Nova, Tyr, Android Binder, 35M, 65K, 0.2%).
- **Watch next:** link one genuinely related existing Short from the channel (use `find_video` on channel `UCp4PSOiA5EmsoMBW719ebvQ` when needed). Omit the block only if no relevant video exists. Never link unrelated or external/affiliate URLs.
- **Hashtags:** 3–4 relevant hashtags at the end of the description only, not in the title. The first 3 appear above the title. No `#Shorts` needed; never use misleading or unrelated trend hashtags; >60 hashtags causes YouTube to ignore all of them.
- No chapters/timestamps, no fake sources, no emoji spam, no repeated keyword walls.
- **Humanizer rewrite before publishing (mandatory):** after assembling the description above, load the `humanizer` skill and rewrite its prose so it reads like plain human speech — remove em-dash chains, stock AI words ("quietly", "just", "seamlessly"), staged one-liners and aphorism lines ("Size lies — …"), colon-led fragment lists. Apply the rewrite to the prose blocks only: the hook first block (≤ ~140 chars), watch-next title + link, subscribe line, 3–4 trailing hashtags and all facts/numbers/versions stay intact. Re-check the length limits and facts afterwards. Save the humanized text as `upload.json`'s `description` and publish that exact text (never the pre-humanizer draft).

### 2.3 Tags (separate from hashtags)

**10–15 relevant tags**, ordered specific → broad, **≤ 500 characters total including commas**. Mix exact entities, comparisons, tools/languages and topic variations (for the example: `linux kernel, linux, rust, rustlang, c programming, rust vs c, linus torvalds, memory safety, nova driver, android binder, ...`). Tags are a low-weight discovery signal — never use misleading tags, unrelated trends, or the same generic list for every video.

### 2.4 Pinned comment (manual)

One short binary/identity question tied to the video's tension + one specific fact, ≤ ~220 chars:

- Example: `Rust is only ~0.2% of the Linux kernel. Would you trust Rust for your next Linux driver — or should new kernel code stay C? 👇`
- Post it from the channel account immediately after upload and pin it in YouTube Studio/app. Zapier has no comment/pin action — hand it off clearly.

### 2.5 Playlist, Community and cross-post copy

- **Playlist:** if `upload.json` names one, tell the user to create it in Studio (a channel with no playlists cannot add via Zapier until it exists) and list the existing video IDs + the new upload to add, in order. Otherwise suggest a short topic playlist and 2–4 related channel videos.
- **Community poll:** a two-line question + 3 options mirroring the video's central choice (e.g. `C / Rust / Depends on the driver`).
- **TikTok / Reels caption:** one-sentence version of the hook + 3–4 relevant tags (never `#fyp`/`#viral` spam).
- **X / LinkedIn text:** 2–3 short lines: the contrast, the surprising verdict, then “57-second breakdown 👇” / link. No hashtag pile.

## 3. Zapier execution — public immediately

Always call `inspect_zapier_actions` first to get the current action keys, tool names and parameter schemas; do not guess them. Known YouTube actions on this account: **Upload Video**, **Update Video Thumbnail**, **Find Video**, **Find Channel**, **Add Video to Playlist**, raw GET/mutating requests.

1. **Upload once** with YouTube **Upload Video** (`youtube_upload_video`):
   - `video` = public direct URL serving `out/tech-short.mp4` (e.g. a temporary file host link, HEAD-verified `video/mp4`; never a local path — Zapier converts local-path strings to `.txt` and YouTube rejects them with `Media type 'text/plain' is not supported.`); `thumbnail` = public direct URL serving `out/thumbnail.png` (HEAD-verified `image/png`); `title`, `description` (the humanized text from §2.2 / `upload.json`), `tags` (list of strings) from the package.
   - `category_id` = `28` (Science & Technology), `privacy_status` = `public`, `made_for_kids` = `false`, `default_language` = `en`, `default_audio_language` = `en`, `license` = `youtube`, `embeddable` = `true`, `public_stats_viewable` = `true`, `notify_subscribers` = `true`, `publish_at` empty.
   - All copy must be final before this call. Do not set `publish_at`, localizations, or recording location.
2. **Duplicate protection:** if Upload Video errors or times out, first run `Find Video` on the channel sorted by date and check whether the Short already posted. Never blindly retry a second upload.
3. **Capture `video_id`** (and URL `https://www.youtube.com/shorts/<video_id>`).
4. **Verify / repair the thumbnail:** if the inline thumbnail did not apply, run **Update Video Thumbnail** (`youtube_update_video_thumbnail`) with `video_id` + the public thumbnail URL (PNG/JPEG ≤ 2 MB, e.g. the staged `image/png` link — never a local path). Shorts custom thumbnails are supported on the channel (all uploads use custom thumbnails), but if the API refuses, fallback is manual: YouTube Studio on a computer → Content → the Short → Edit → Thumbnail → Upload file. Never re-upload the video just to fix the thumbnail.
5. **Read back and verify** with `Find Video` / `youtube_find_video` (or Studio if a field is missing from the API response): channel = The Tech Professor, `privacyStatus`/status = public, exact title, description contains the watch-next link + hashtags, duration ≈ timeline, `hasCustomThumbnail: true` when exposed. Record the video URL as `https://www.youtube.com/shorts/<video_id>` (canonical watch URL `https://www.youtube.com/watch?v=<video_id>` is also fine).
6. **If verification shows a mismatch:** fix what Zapier supports (e.g. re-apply thumbnail). For metadata fields Zapier has no update action for, use a raw YouTube Data API mutating request only if you can map the exact fields safely; otherwise report the exact manual Studio correction. Never delete the upload or publish a duplicate.

## 4. First-hour handoff (manual steps Zapier cannot do)

Give the user this checklist with ready-to-paste copy from `upload.json` (or the derived package):

1. **Pin the comment** immediately (copy in §2.4 / `upload.json.pinnedComment`), then reply to early comments with a follow-up question or specific fact; heart strong ones.
2. **Create/add the playlist** (name + existing video IDs + new video ID) so this Short feeds the channel's Rust/system binge path.
3. **Post the Community poll** if the Community tab is available.
4. **Cross-post** the same vertical file + `thumbnail.png` (TikTok cover) to TikTok, Reels, and X/LinkedIn with the provided native copy; link the new Short where the platform allows.
5. **Optional captions win:** upload an accurate English `.vtt` in Studio → Subtitles (Zapier's upload action has no caption field). Burned-in captions already exist, so this is accessibility/search polish, not a blocker.
6. **Timing:** the upload is live immediately. Shorts distribution has a long tail — exact posting minute matters less than the first-hour engagement and replies.

## 5. Virality feedback loop

- **0–48 h:** do not edit title/thumbnail unless there is a factual error. Reply to comments, keep seeding the poll/cross-posts, and check YouTube Studio → Content → Shorts for **Viewed vs. swiped away**, **average percentage viewed**, the retention curve, likes, comments, shares, subscribers gained and traffic sources (Shorts feed vs. search vs. external).
- **Directional targets (57 s Short):** viewed ≥ ~65–70%, average percentage viewed ≥ ~80–85%, and a few substantive comments early. These are diagnostic thresholds, not guarantees.
- **48–72 h:**
  - Low viewed/swipe rate → hook/packaging needs work: next Short opens with a faster 1–2 s numbers/visual hit; make a fresh cutdown or new angle rather than reposting this file.
  - Retention dips at a timestamp → turn the strongest section into the next Short's hook.
  - Gaining traction → pin a viewer's best comment, push the poll, and publish the next related Short within 24–48 h.
  - Never delete underperformers or repost the same Short; Shorts can surface later and duplicates fragment performance.
- **7-day review:** log title, hook, length, viewed %, average % viewed, comments, subscribers gained and traffic source. Do not assume native “Test & Compare” A/B testing is available for Shorts; test packaging variants on the next uploads instead.

## 6. Final report (required)

Report concisely:

1. **Published:** video URL + ID, published time (UTC), visibility `public`, channel The Tech Professor.
2. **Live metadata:** exact title, description, tags, hashtags.
3. **Checks:** video contract, thumbnail applied (or exact fallback step), read-back verification, watch-next link.
4. **Manual handoff:** pinned comment copy, playlist instructions, Community poll, TikTok/Reels/X/LinkedIn copy, optional VTT note — explicitly marked **not done by Zapier** unless the user confirms they did them.
5. **Next actions:** the 24–48 h metrics checklist and any gate failure if the upload did not run.

Never claim a manual step (pinning, playlist, Community post, cross-post, captions) was completed when Zapier cannot perform it.

## 7. Critical don'ts

- No extra confirmation prompt after `/upload` when preflight passes; `/upload` is the go signal. Stop only on a hard gate failure.
- No uploading the wrong/stale render, wrong channel, or a duplicate after a timeout.
- No copy reuse across videos: `upload.json` is project-local; C-vs-Rust title/description are only for that video.
- No hashtags in the title, no `#Shorts` requirement, no keyword/tag walls, no misleading trends, no emoji-stuffed titles, no unresolved clickbait.
- No promises of virality; optimize the controllable inputs: hook/title/thumbnail alignment, 9:16 cover, watch-next path, pinned debate question, early replies, cross-post, and data-driven next uploads.
- No secrets/connection IDs in output; no silently deleting videos; no re-rendering during upload.

## 8. Worked example (locked)

`D:\dev\CariDuit\remotion-tech\upload.json` is the canonical worked example for the C-vs-Rust video (title 55 chars, 4 hashtags, 14 tags, public-immediate settings, pinned comment, watch-next Short `pt-jrVjdgO0`, playlist IDs, Community poll, cross-post copy). Read it when you need a concrete pattern; never copy its copy onto another video.
