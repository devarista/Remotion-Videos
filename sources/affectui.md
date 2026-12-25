# affectUI — optional asset/UI reference (not installed)

affectUI (https://www.affectui.com/) is a registry of 337 agent-ready React
components, screens, blocks, illustrations and motion effects for AI/SaaS
products. Every item is one `.tsx` file with styles inside — no Tailwind, no
animation library, no extra dependencies. Useful for AI-agent UI vocabulary
(agent inbox/task boards, run inspectors, tool-call trees, fallback-chain
flows, terminal/chat screens) and for illustration/layout reference.

**Use if needed** — optional reference / source for beat illustration
patterns; not a replacement for the Remocn → Snapcn priority.

## Install (if actually used)

Register the short name in `components.json`:

```json
"registries": {
  "@affectui": "https://www.affectui.com/r/{name}.json"
}
```

```bash
npx shadcn@latest add @affectui/<slug>
```

Or copy the single `.tsx` file. Source lands in `src/components/ui/<slug>`
(import `@/components/ui/<slug>`). Pro items need `AFFECTUI_TOKEN` as an
`Authorization: Bearer <key>` header on the registry entry (otherwise 401).

## Links

- Site: https://www.affectui.com/
- Components: https://www.affectui.com/components
- Docs: https://www.affectui.com/docs/introduction (full docs:
  https://www.affectui.com/llms-full.txt)
- Screens / Blocks / Illustrations / Motion: `/screens`, `/blocks`,
  `/illustrations`, `/motion`

## License

Free items (75) are MIT and open source; Pro items (262) require a one-time
purchase from $249. Check which tier an item belongs to before using it.

## Remotion constraints (House Style Rules 16–18 win)

- Components use React 19 with built-in dark mode, reduced motion and
  likely hover/click/focus state, timers or CSS transitions. Never import
  interactive/browser-runtime behavior into a Remotion composition.
- Use as layout/illustration reference or port to deterministic
  `useCurrentFrame()`-driven markup with inline styles / SVG.
- Any added source goes to the shared kit only when universal and must pass
  `npm run typecheck`.
