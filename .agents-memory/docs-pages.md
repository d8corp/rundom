---
description: docs page content conventions (per-prop sections, table anchors, examples). Read before adding or editing pages in src/docs/pages.
updated: 2026-12-30
---

# Docs Page Conventions

- Give almost every prop its own section and link the prop name in the props table to that section: `| [**gap**](#gap) | ... |` followed by `## Gap` with a `---` rule underneath. Reference: `src/docs/pages/ui/FlexPage/FlexPage.md`.
- Split the props table into groups like `src/docs/pages/ui/ButtonPage/ButtonPage.md`: own props alphabetically, then composition props (`xxxProps`), then a `| EXTEND |  |  |` separator and the inherited/extended props documented on the page, then a `| EVENTS |  |  |` separator and event/callback props such as `onSelect`. Sort every group alphabetically and include a separator only when its group has rows.
- Do not add standard pass-through props to the props table: plain `children` content, `class`, `style` and native element attributes belong in prose. Keep non-standard props even when their names look native, e.g. reactive form props (`name`, `value`, `placeholder`, `disabled`), `children` as a render function (`For`, `Options`, `Dropdown`, `Pipe`) or a handler with custom behavior (`Button` `onclick` returning a `Promise`).
- Use the prop name as the heading when a section covers a single prop. Grouped behavior gets a descriptive name such as `## Multiple selection`.
- Keep anchors in sync with the heading: lowercase, spaces to hyphens, punctuation dropped (`## Flex property` → `#flex-property`).
- Inherited props may stay unlinked; describe inherited props that are not listed in the table in prose.
- In prose, mention other components as links to their pages: `<Popover>` is a [\<Card>](/ui/card) that appears next to a target element. The component the page documents stays in code without a link. Escape the angle brackets in link text.
- Put the title of a code block after the language: ```` ```tsx src/index.tsx ````. Code blocks that follow each other with no text between them are merged into one block with tabs, each with its own language and title. Separate them with prose to keep them apart. A block with a title needs a language; use `text` for plain text.
- Interactive examples are adjacent `tsx Code` and `:<key> View` blocks. In `:<key> View` the key replaces the language and must exist in the page component's `examples` object. Its body is the fallback shown by ordinary Markdown viewers and when the key is missing: `Unknown example: <key>` by default, any other text is allowed. Keep each snippet self-contained: imports, data, and `rundom(...)`.
- Write snippets for narrow screens: split long imports across lines and keep the rest of the code short enough to read on a phone without horizontal scrolling.
- Keep examples declarative: state updates and other business logic live in named functions above `rundom()` (`const addValue = () => ...`), and handlers are passed by reference (`onclick={addValue}`). Use an inline arrow only to bind an argument in a list (`onclick={() => select(item)}`) or for a trivial callback with no logic.
- Give every section at least one example, and more when a section covers several behaviors. `## What's Next?` is the only section that does not need one.
- Name action functions after what they do (`addValue`, `toggleDisabled`, `handleSave`), not after the event, so the prose can refer to them by name.
- Do not document the visual implementation of a specific theme. Describe the API and the state instead: write "the field exposes the `filled` state" rather than "the label floats to the top". Visual details belong to the theme and can change.
- Put theme environment variables in the `Theme` section, followed by the `### Replacing the component` subsection.
- End a page with `## What's Next?` linking related components and concepts.
