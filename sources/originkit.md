# Originkit — optional asset/motion reference (not installed)

Originkit (https://www.originkit.dev/) is a free library of animated,
production-ready React/Next.js/Framer components and sections (shader/grid
backgrounds, particle effects, galleries, text motion). Source lands in the
repo; no runtime package. Good for inspecting awwwards-style motion and
effect recipes when Remocn/Snapcn have no match.

**Use:** reference only by default — see the constraints below before
installing anything.

## Install (if actually used)

```bash
npx originkit@latest search <query>   # browse the registry
npx originkit@latest add <name>       # writes to components/originkit/
```

Needs an account (`npx originkit@latest login` — browser OAuth, or
`ORIGINKIT_API_KEY`); copying/installing consume delivery quota. Files land
under `components/originkit` (`src/components/originkit` with a `src/` dir);
pass `--path src/components/originkit` to match this workspace. Check the
generated `components.json` — this workspace keeps its own.

## Links

- Site: https://www.originkit.dev/
- Components: https://www.originkit.dev/docs/components
- Intro: https://www.originkit.dev/intro

## License

CLI is MIT; the hosted component registry/source has its own license
(unknown per index) — verify per component before shipping. Free to use.

## Remotion constraints (House Style Rules 16–18 win)

- Components are authored Framer-first (Framer Motion, annotations) or
  React/Next.js with Tailwind/inline styles. Never paste browser-runtime
  animation (`motion`, CSS transitions/keyframes, `useEffect`, scroll/pointer
  listeners) into a Remotion scene.
- Treat as a visual/motion recipe: port timing, easing, shader/particle/filter
  math into deterministic `useCurrentFrame()`-driven React/SVG/canvas code.
- Any installed source goes to the shared kit only when universal and must
  pass `npm run typecheck`.
