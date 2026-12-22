# Graph Report - Remotion-Videos  (2026-12-21)

## Corpus Check
- Corpus is ~17,998 words - fits in a single context window. You may not need a graph.

## Summary
- 371 nodes · 794 edges · 10 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Shared Scene Components
- Review Gate Validation
- Video Spec & Timeline
- Voiceover & Narration Scripts
- Workspace CLI & Scaffolding
- Motion & Caption Utilities
- Stem Mixer & Mastering
- Loudness Measurement
- Brand Icons & Logos
- Stamp Graphics

## God Nodes (most connected - your core abstractions)
1. `GateError` - 24 edges
2. `resolve_video_dir()` - 15 edges
3. `gate_problems()` - 15 edges
4. `seal_pending()` - 15 edges
5. `reopen()` - 15 edges
6. `load_gate()` - 14 edges
7. `require_approved()` - 14 edges
8. `approve()` - 14 edges
9. `main()` - 14 edges
10. `narration_hash()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `load_segments()` --uses--> `GateError`  [INFERRED]
  scripts/make_vo.py → scripts/gate.py
- `Thumbnail()` --calls--> `PixelBuddy()`  [EXTRACTED]
  scripts/video-template/src/Thumbnail.tsx → src/shared/components/PixelBuddy.tsx
- `Video()` --calls--> `VideoSpecProvider()`  [EXTRACTED]
  scripts/video-template/src/Video.tsx → src/shared/video.tsx
- `main()` --calls--> `GateError`  [EXTRACTED]
  scripts/audio_check.py → scripts/gate.py
- `main()` --calls--> `require_approved()`  [EXTRACTED]
  scripts/audio_check.py → scripts/gate.py

## Import Cycles
- None detected.

## Communities (10 total, 0 thin omitted)

### Community 0 - "Shared Scene Components"
Cohesion: 0.05
Nodes (52): video, Thumbnail(), Root(), ComparisonBars(), ComparisonBarsProps, buildArc(), DoodleCircle(), DoodleCircleProps (+44 more)

### Community 1 - "Review Gate Validation"
Cohesion: 0.14
Nodes (27): approve(), _check_project(), _check_script_md(), clean_text(), gate_path(), gate_problems(), GateError, load_gate() (+19 more)

### Community 2 - "Video Spec & Timeline"
Cohesion: 0.06
Nodes (25): CAPTION_CHUNKS, CAPTION_OVERRIDES, NEGATIVE_WORDS, BEATS, DURATION_IN_FRAMES, GREEN_TEXT, TOTAL_DURATION_SEC, cue (+17 more)

### Community 3 - "Voiceover & Narration Scripts"
Cohesion: 0.08
Nodes (17): main(), load_config(), main(), recorded_history(), roll_archetype(), narration_hash_from_segments(), parse_editable_script(), spoken_text() (+9 more)

### Community 4 - "Workspace CLI & Scaffolding"
Cohesion: 0.07
Nodes (30): lines, outDir, root, wanted, BEAT_ORDER, fail(), main(), parseArgs() (+22 more)

### Community 5 - "Motion & Caption Utilities"
Cohesion: 0.08
Nodes (21): CaptionTrack(), CORNERS, splitTrailingPunct(), BadgeTone, IconBadgeProps, TONES, Layout(), Spark (+13 more)

### Community 6 - "Stem Mixer & Mastering"
Cohesion: 0.13
Nodes (15): add_at(), build_pad(), configure(), db(), decode_stereo(), gain(), main(), load_sound() (+7 more)

### Community 7 - "Loudness Measurement"
Cohesion: 0.15
Nodes (16): build_ffmpeg_command(), build_parser(), compare_targets(), emit_json(), extract_loudnorm_json(), _finite_float(), LoudnessCommandError, LoudnessTimeoutError (+8 more)

### Community 8 - "Brand Icons & Logos"
Cohesion: 0.21
Nodes (10): DevIcon(), DevIconName, DevIconProps, FILTERS, TINTS, URLS, Side(), Half() (+2 more)

### Community 9 - "Stamp Graphics"
Cohesion: 0.22
Nodes (8): makeSpecks(), mulberry32(), Speck, STAR_POINTS, STARS, WEAR_SCUFFS, WEAR_SPECKS, WrongStampProps

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `GateError` connect `Review Gate Validation` to `Voiceover & Narration Scripts`, `Stem Mixer & Mastering`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Should `Shared Scene Components` be split into smaller, more focused modules?**
  _Cohesion score 0.05030834144758196 - nodes in this community are weakly interconnected._
- **Why does `COLORS` connect `Shared Scene Components` to `Stamp Graphics`, `Video Spec & Timeline`, `Motion & Caption Utilities`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `Review Gate Validation` be split into smaller, more focused modules?**
  _Cohesion score 0.13829787234042554 - nodes in this community are weakly interconnected._
- **Why does `resolve_video_dir()` connect `Review Gate Validation` to `Voiceover & Narration Scripts`, `Stem Mixer & Mastering`?**
  _High betweenness centrality (0.008) - this node is a cross-community bridge._
- **Should `Video Spec & Timeline` be split into smaller, more focused modules?**
  _Cohesion score 0.06376811594202898 - nodes in this community are weakly interconnected._
- **Should `Voiceover & Narration Scripts` be split into smaller, more focused modules?**
  _Cohesion score 0.07781649245063879 - nodes in this community are weakly interconnected._