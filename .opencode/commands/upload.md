---
description: Upload the current The Tech Professor video project to YouTube Shorts — public immediately via Zapier with the locked metadata formula, 9:16 thumbnail, verification, and pinned-comment / cross-post handoff.
---

Load and follow the **`youtube-upload`** skill before doing anything else:

- Use the Skill tool with id `youtube-upload`.
- If the Skill tool cannot find it, read the first existing file below directly:
  - `C:\Users\arzaa\.config\opencode\skills\youtube-upload\SKILL.md`
  - `C:\Users\arzaa\.agents\skills\youtube-upload\SKILL.md`
  - `C:\Users\arzaa\.claude\skills\youtube-upload\SKILL.md`

Resolve the target before preflight:
- **Remotion-Videos workspace:** if `$ARGUMENTS` starts with a slug (`/upload <slug> [exact title override]`) or the cwd is inside `Remotion-Videos`, work from the workspace root and target `videos/<slug>/`. All relative paths below (`out/tech-short.mp4`, `out/thumbnail.png`, `upload.json`, `script.md`, `src/timeline.json`, `review-gate.json`, etc.) resolve inside `videos/<slug>/`. Shared-thumbnail/code checks also cover `src/shared/**`, `src/Root.tsx`, `src/registry.ts`; master audio is `public/videos/<slug>/audio/mix_final.wav`. Run `python scripts/gate.py require <slug>` as a hard preflight gate (approved gate for this slug, narration + timeline match). On staleness, tell the user to run `npm run render -- <slug>` / `npm run thumbnail -- <slug>` from the workspace root. Remaining `$ARGUMENTS` after the slug is the exact title override.
- **Legacy single-video project:** work in the current project folder (contains `src/timeline.json`, `out/tech-short.mp4`, `out/thumbnail.png`); all `$ARGUMENTS` are the exact title override.

Running `/upload` is explicit authorization to publish **public immediately** through the connected Zapier YouTube account **The Tech Professor** (`@the_techprofessor`, channel ID `UCp4PSOiA5EmsoMBW719ebvQ`) with subscriber notifications on. Do not ask for another confirmation unless a hard gate fails.

Arguments: in the workspace the first token is `<slug>` and any remaining text is the optional exact title override; in a legacy project the whole argument is the optional title override. Leave empty to use `upload.json` or derive the title with the skill formula: `$ARGUMENTS`

## Required flow

1. **Preflight (read-only; hard stops):**
   - `out/tech-short.mp4` and `out/thumbnail.png` exist and are non-empty.
   - ffprobe: MP4 is H.264, 1080×1920 (9:16 vertical), 30 fps, has audio, duration 5–180 s and within 0.6 s of `totalDurationSec` in `src/timeline.json`. Do not require `#Shorts`.
   - Thumbnail is PNG/JPEG, ≤ 2 MB, 1080×1920, legible at 270×480.
   - Freshness: no video input (`src/Video.tsx`, `src/scenes/**`, `src/components/**`, `src/constants.ts`, `src/cues.ts`, `src/captions.ts`, `src/timeline.json`, `src/fonts.ts`, `src/motion.ts`, `public/audio/mix_final.wav`) is newer than the MP4; no thumbnail input (`src/Thumbnail.tsx`, `src/Root.tsx`, `src/constants.ts`, `src/fonts.ts`, `src/components/{DevIcon,RustCrab,PixelBuddy}.tsx`) is newer than the PNG. If `upload.json` exists, it must be newer than both `src/timeline.json` and `src/Thumbnail.tsx` (stale manifest = stop).
   - **Workspace gate:** `python scripts/gate.py require <slug>` exits 0 (approved gate for the exact slug; `videos/<slug>/review-gate.json` `project == <slug>`, `status == "approved"`, narration SHA-256 + `videos/<slug>/src/timeline.json` match).
   - **Workspace freshness:** no input newer than `videos/<slug>/out/tech-short.mp4` among `videos/<slug>/**` (excluding `out/`, `upload.json`, and non-code metadata), `src/shared/**`, `src/Root.tsx`, and `public/videos/<slug>/audio/mix_final.wav`; no input newer than `videos/<slug>/out/thumbnail.png` among `videos/<slug>/src/Thumbnail.tsx`, `videos/<slug>/src/constants.ts`, `src/shared/**`, and `src/Root.tsx` (do NOT count `src/registry.ts` or `scripts/video-template/**`, which legitimately change when another video is added). If `videos/<slug>/upload.json` exists, it must be newer than `videos/<slug>/src/timeline.json` and `videos/<slug>/src/Thumbnail.tsx`; otherwise stop and report.
   - Zapier YouTube connection resolves to The Tech Professor (`UCp4PSOiA5EmsoMBW719ebvQ`); otherwise stop.
2. **Resolve the locked package:**
   - Source order: current user instructions → non-empty `$ARGUMENTS` (title override only) → `upload.json` → derive with the skill's House Upload Formula.
   - Validate title ≤ 100 chars (target 40–60, no hashtags/emojis), description ≤ 5,000 chars (hook first block ≤ ~140 chars, facts from `src/timeline.json`, one Watch-next Short link, subscribe line, 3–4 hashtags at the end), joined tags ≤ 500 chars (10–15 relevant tags), and factual consistency. Never reuse another video's copy.
   - **Humanizer pass on the description (mandatory, every upload — House Style v3.3):** load the `humanizer` skill (`blader/humanizer`) and rewrite the description's prose blocks before anything is published — remove em-dash chains, stock AI words, staged one-liners and aphorism lines ("Size lies — …"). Keep the hook first block (≤ ~140 chars), the watch-next title + link, the subscribe line, the 3–4 trailing hashtags and every fact/number/version verbatim; then re-validate description/title/tags limits and facts. Save the humanized text as `upload.json`'s `description` and publish that exact text. If the video is already live with an older description, update it in place via YouTube Data API `videos.update` (`part=snippet`, resending title + tags + categoryId + languages with the new description), verify by reading the video back, and sync `upload.json` — never re-upload just to change the description.
3. **Upload once via Zapier → YouTube → Upload Video** (`youtube_upload_video`; inspect actions first):
   - Files: these are Zapier **file fields** — use `out/thumbnail.png` as the default YouTube thumbnail; pass public direct URLs (HEAD-verified `video/mp4` + `image/png`), never local paths (Zapier turns local-path strings into `.txt` files and YouTube rejects them with `Media type 'text/plain' is not supported.`). Stage `out/tech-short.mp4` + `out/thumbnail.png` at temporary public URLs (e.g. `curl -F "reqtype=fileupload" -F "time=1h" -F "fileToUpload=@<abs path>" https://litterbox.catbox.moe/resources/internals/api.php`), then pass those URLs with title, description (humanized), tags from the package.
   - `category_id` `28` (Science & Technology), `privacy_status` `public`, `made_for_kids` `false`, `default_language` `en`, `default_audio_language` `en`, `license` `youtube`, `embeddable` `true`, `public_stats_viewable` `true`, `notify_subscribers` `true`, `publish_at` empty.
   - On an error/timeout, run **Find Video** on the channel first before retrying — never blindly create a duplicate upload.
4. **Thumbnail + verify:**
   - Capture `video_id`; if the inline thumbnail did not apply, call **Update Video Thumbnail** (`youtube_update_video_thumbnail`) with `video_id` + the public thumbnail URL (never a local path). Fallback only if the API refuses: manual Studio on computer → Content → Short → Edit → Thumbnail → Upload file. Never re-upload just for the thumbnail.
   - Read back with **Find Video** and confirm channel, public status, exact title, description/link/hashtags, duration and custom-thumbnail flag. Report the live URL `https://www.youtube.com/shorts/<video_id>`.
5. **Report + manual handoff (label manual steps clearly — Zapier cannot pin comments, create playlists, post Community polls or cross-post):**
   - Final report: URL + video ID, published time, visibility, title, description (humanized), tags, hashtags, verification evidence, thumbnail status and any mismatch.
   - Handoff copy: pinned comment (post/pin immediately, reply to early comments), playlist steps + existing video IDs, Community poll, TikTok/Reels caption, X/LinkedIn text, optional English `.vtt` captions, and the 24–48 h Shorts metrics checklist (Viewed vs. swiped away, average % viewed, comments, subscribers, traffic sources; no title/thumbnail edits for 48 h unless a factual error; no repost/delete).
