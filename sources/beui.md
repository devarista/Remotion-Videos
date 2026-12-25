# beUI — optional motion/UI reference (not installed)

beUI (https://beui.dev/) is a copy-paste library of animated React components
and blocks built with Framer Motion (`motion`) and Tailwind CSS v4, installed
via the shadcn CLI as `@beui/<slug>`. Includes motion primitives (tilt cards,
magnetic buttons, sliding tabs, animated toast stacks, bookshelves, nav with
hover previews) and agent/AI UI components + blocks. Useful as a reference
for interaction/motion craft and component anatomy.

**Use if needed** — optional reference / source; not a replacement for the
Remocn → Snapcn priority.

## Install (if actually used)

shadcn needs a `components.json` (this workspace has one). Add the registry
entry if the CLI asks:

```json
"registries": {
  "@beui": "https://beui.dev/r/{name}.json"
}
```

```bash
npx shadcn@latest add @beui/<slug>
```

Docs per component: `https://beui.dev/r/{slug}.md`; index at
`https://beui.dev/r`; raw source at `https://beui.dev/r/{slug}/raw`.
Theme tokens: `https://beui.dev/r/theme.json` / `https://beui.dev/theme.css`.
Agent skill (optional): `npx skills add starc007/ui-components --skill beui`
(MCP: `https://mcp.beui.dev/mcp`).

## Links

- Site: https://beui.dev/
- Component docs (Markdown): https://beui.dev/r/{slug}.md
- LLM index: https://beui.dev/llms.txt

## License

Free and open source components + a paid beUI Pro tier (`pro.beui.dev`).
Verify the license/tier of a specific component before shipping.

## Remotion constraints (House Style Rules 16–18 win)

- Components are React + Tailwind v4 + Framer Motion and rely on
  runtime interaction. Never install/import `motion` (Framer Motion) or
  Tailwind runtime styling into Remotion scenes; this workspace has no
  Tailwind pipeline in compositions.
- Use as motion/layout reference or port the idea to deterministic
  `useCurrentFrame()`-driven React/SVG/canvas with the House Style palette.
- Any added source goes to the shared kit only when universal and must pass
  `npm run typecheck`.
