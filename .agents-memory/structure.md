---
description: built-in components, UI layers, hooks, utils, docs and theme. Read when adding files or locating code.
updated: 2026-12-30
---

# Repository Structure

- `src/bin/`: CLI entry (`rundom.ts`), commands (`commands/init`, `start`, `build`, `preview`), plus `helpers.ts` (env and Vite config) and `theme.ts` (compiles `theme.scss`; start and build use the result in memory, while `buildEnv.ts` / `npm run build:theme` writes it to `.env.theme`). `preview` only serves `<app>/build` and ignores project env/config.
- `src/rundom.ts`: the core runtime for mounting JSX into the DOM (`rundom()`).
- `src/jsx-runtime.ts` and `src/jsx-dev-runtime.ts`: custom JSX runtime.
- `src/components/`: built-in control components:
  - `<Show>` / `<Hide>`: conditional rendering.
  - `<For>`: reactive list rendering with DOM reconciliation (LCS algorithm).
  - `<Router>` / `createRouting`: router with support for `useParam`, `useParams`, nesting, and guards.
  - `<Suspense>` / `<Lazy>` / `<Delay>`: async boundaries and deferred rendering.
  - `<Portal>`: rendering outside the main tree (into `document.body` or an arbitrary node).
  - `<Try>`: catching rendering errors.
- `src/ui/`: design system, split into layers:
  - `primitive/` (`Flex`, `Grid`, `Box`, `Link`, `Spin`)
  - `layout/` (`Card`, `Details`, `GridItem`, `Scrollbar`, `Table`, `TableCell`, `TableHeaderCell`, `TableRow`, `VirtualList`)
  - `block/` (`Button`, `Field`)
  - `inline/` (`Code`, `Divider`)
  - `interaction/` (`Input`, `CheckBox`, `RadioBox`, `Toggle`, `Option`, `Options`)
  - `typography/` (`Description`, `Eyebrow`, `Text`, `Typography`, `Markdown`)
  - `popup/` (`CardHeader`, `Dropdown`, `Message`, `Popover`, `Select`)
  - `feedback/` (`Arrow`)
  - `widget/` (`Devtools`, ...)
  - `icons/`
- `src/hooks/`: lifecycle hooks (`useEffect`, `useOnce`, `useClear`, `useCtx`, `useUIProps`).
- `src/utils/`: utilities for context (`Context`), reactivity (`inject`, `injectAll`, `use`), DOM, and styles (`addCSS`).
- `src/docs/`: documentation site and interactive component playground. Pages are built from pairs of `<Name>Page.tsx` + `<Name>Page.md`.
- `theme.scss` + `buildEnv.ts`: the unified theme design system. `npm run build:theme` compiles it into `.env.theme`. Semantic palettes live in `src/docs/styles/colors.scss` as `$color-<semantic>-<shade>` plus `-a<opacity>` variants; `neutral` is the gray scale (formerly `secondary`), `info` is blue.
