# Remocn — main component source (installed locally, no MCP)

Remocn is a shadcn-style registry of 935 MIT-licensed Remotion components
(transitions, text reveals, charts, captions, terminal/chat scenes, number
rolls). Components land as editable source via the shadcn CLI — there is
**no runtime package** and **no MCP server**; the files are copied into this
repo and are yours to edit.

**Priority rule (2026-12-22):** when a beat needs a visual effect and nothing
in the House Style shared kit (`src/shared/components/`) fits, search Remocn
first, then Snapcn (see `sources/snapcn.md`), then hand-roll.

## Install

```bash
npx shadcn@latest init        # creates components.json (one-time, done)
npx shadcn@latest add @remocn/<name>
```

Every `add` copies source into `src/components/remocn/` (this workspace's
`components.json` aliases `@/components` -> `src/components`) and pulls
`registryDependencies` transitively. Full catalog:
`curl https://remocn.dev/llms-components.txt` (935 rows: name, use-for,
length at 30fps, docs link). Component docs are also served as Markdown
(`https://remocn.dev/docs/<group>/<name>.md`).

**Alias gotcha:** the `@/` alias must resolve in *both* `tsconfig.json`
(`paths`) and `remotion.config.ts` (`Config.overrideWebpackConfig` sets
webpack `resolve.alias['@']`). tsc passing alone does not prove the
bundler resolves `@/lib/remocn/*` — verified 2026-12-22 with a bundle probe.

## In this workspace

- Installed starter set lives in `src/components/remocn/`; shared `src/`
  code imports them as `@/components/remocn/<name>`.
- Per-video scenes may import them directly; scenes that need the House
  Style window/caption chrome should wrap the Remocn piece inside
  `Layout` / `SceneCard` like any other beat visual.
- Timings in the catalog are counted at 30fps — this workspace *is* 30fps,
  so `Length` frames map 1:1 onto `Sequence` durations (add hold time on
  top of `Length`; it is a floor, not the whole beat).

## Wiring rule

Components are added to the **shared** kit (`src/components/remocn/`) only
when they are universal (usable by any future video). One-off per-video
pieces still land there for now — keep them namespaced by component name
and imported via the `@/` alias. After any add, run `npm run typecheck`.
