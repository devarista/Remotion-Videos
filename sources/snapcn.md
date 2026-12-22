# Snapcn — secondary component source (installed locally, no MCP)

Snapcn is a shadcn-style registry of 69 MIT-licensed Remotion components
(text reveals/swaps, device frames, terminal sessions, AI-chat streams,
karaoke/word captions, logo stings, hero scenes). Like Remocn it lands as
editable source via the shadcn CLI — no runtime package, no MCP server.

**Priority:** Remocn first (`sources/remocn.md`); use Snapcn when Remocn has
no match (e.g. `text-swap`, `word-flip`, `phone-frame`, `terminal-simulator`
variants) or its look fits the beat better.

## Install

```bash
npx shadcn@latest add @snapcn/<name>
```

`@snapcn` resolves from the shadcn registry directory without a
`registries` entry (the CLI also records it in `components.json`).
Source lands in `src/components/snap-cn/` (this workspace's
`components.json` aliases `@/components` -> `src/components`, resolved by
`tsconfig.json` + `remotion.config.ts`).
Catalog: https://snapcn.dev/docs/components (21 curated groups listed in
the repo README; 69 components total).

## In this workspace

- Starter set lives in `src/components/snap-cn/`; import as
  `@/components/snap-cn/<name>`.
- Same wiring rule as Remocn: shared kit only for universal pieces, wrap
  inside `Layout` / `SceneCard` for House Style chrome, run
  `npm run typecheck` after adds.
