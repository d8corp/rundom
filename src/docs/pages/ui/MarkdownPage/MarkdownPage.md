# Markdown

The `<Markdown>` component parses Markdown text and renders it into reactive DOM elements using `@textlint/markdown-to-ast`.

| Prop     | Type                     | Description                                                             |
|----------|--------------------------|-------------------------------------------------------------------------|
| [**map**](#map)   | `MarkdownMap`            | Custom rendering map for AST nodes                                      |
| [**text**](#text) | `ObservableProp<string>` | Markdown text to parse and render. Can be a string or observable string |

Use the `Markdown` component to render static Markdown strings or dynamic, reactive Markdown sources.

## text
---

Pass a Markdown string to `text` to render it:

```:text View
Unknown example: text
```
```tsx Code
import { rundom, Markdown } from 'rundom'

const text = '### Hello World\n\nThis is **markdown** content.'

rundom(
  <Markdown text={text} />
)
```

### Typography

Wrap `<Markdown>` in `<Typography>` to apply typographic styles to the rendered content:

```:typography View
Unknown example: typography
```
```tsx Code
import { rundom, Markdown, Typography } from 'rundom'

rundom(
  <Typography>
    <Markdown 
      text='This is **markdown** content inside `<Typography>`.'
    />
  </Typography>
)
```

### Reactive text

You can pass a Slot or any other observable. The content is re-rendered whenever the value changes:

```:reactiveText View
Unknown example: reactiveText
```
```tsx Code
import { rundom, Markdown, Flex, Button, Typography } from 'rundom'
import { Slot } from 'rune-hub'

const text = new Slot(() => 'Some text.')

const update = () => {
  text.set(`New reactive content! **${Math.random()}**`)
}

rundom(
  <Flex vertical gap={8}>
    <Typography>
      <Markdown text={text} />
    </Typography>
    <Button onclick={update}>Update</Button>
  </Flex>
)
```

## map
---

Use `map` to override or extend how Markdown AST nodes are rendered. Keys are node type names from `@textlint/markdown-to-ast` (for example `Header`, `Paragraph`, `Emphasis`, `Link`). Nodes without an entry in `map` are rendered by default. Each renderer receives the node and the `render` function, so always render `children` through `render(child, render)`, otherwise nested content will be lost:

```:customMap View
Unknown example: customMap
```
```tsx Code
import { rundom, Markdown, Text } from 'rundom'
import type { MarkdownMap } from 'rundom'

const map: MarkdownMap = {
  Emphasis: ({ children }, render) => (
    <Text color='danger'>
      {children?.map(child => render(child, render))}
    </Text>
  ),
}

rundom(
  <Markdown
    text="Hello *world*!"
    map={map}
  />
)
```

## What's Next?
---

- [\<Typography>](/ui/typography) — styles for text content, including rendered Markdown
- [\<Flex>](/ui/flex) — layout for arranging components
- [\<Button>](/ui/button) — handling user actions such as updating reactive text
