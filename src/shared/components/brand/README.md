# Brand / language marks — local SVG library

Self-hosted Devicon marks (MIT icon set; logos are trademarks of their owners,
used nominatively in editorial illustration). Copied from the Devicons CDN
(`devicons.io` / `@devicons/devicon` on jsDelivr) on 2026-12-22 so Remotion
renders never fetch remote assets at render time (v3.13).

- Served via `src/shared/components/DevIcon.tsx` (`<DevIcon name="…" />`).
  `DevIcon.tsx` imports the inlined constants from `./index.ts` (generated) —
  no webpack SVG rule is needed and `bundle()` picks them up directly.
- One file per mark: `<slug>.svg` (source of truth for regeneration).
  Registry: `DevIcon.tsx` (`DevIconName`, `TINTS`, `FILTERS`).
- To add a mark: add its slug + upstream file to `scripts/fetch_brand_icons.py`
  (`MARKS`), run `python scripts/fetch_brand_icons.py`, register the slug in
  `DevIcon.tsx` (tint + filter if it washes out), and add the spoken name to
  the v3.13 narration-name table in the `tech-shorts-remotion` skill.
  Wide wordmarks (e.g. PyTorch) are cropped to the square glyph — keep the
  mark legible at 44px.
- Rust keeps the hand-built Ferris crab (`RustCrab.tsx`) — never the gear-R
  Devicon SVG. C keeps the existing blue-hex treatment on `c.svg`.

Source: https://devicons.io/ (Devicons, MIT). File names match the upstream
icon files (e.g. `docker-icon.svg` glyph-only, `typescript-icon.svg`).
