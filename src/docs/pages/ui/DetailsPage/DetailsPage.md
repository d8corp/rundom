# Details

`<Details>` is a disclosure block built on the native `<details>` and `<summary>` elements.
It keeps the browser semantics, keyboard support and accessibility.

`summary` sets the content of the `<summary>` element, and `children` are rendered directly inside `<details>` after it, without extra wrappers.
The open state is controlled with `opened`, and `onToggle` reports native toggle changes.

| Prop | Type | Description |
|------|------|-------------|
| [**opened**](#opened) | `ObservableProp<boolean>` | Open state. When omitted, the native `<details>` element manages it |
| [**summary**](#summary) | `JSXElement` | Content of the `<summary>` element |
| EVENTS |  |  |
| [**onToggle**](#ontoggle) | `(opened: boolean) => void` | Called with the new open state when the block is toggled |

In addition to the props listed above, `<Details>` accepts all native `<details>` attributes such as `class`, `style`, `id` and `title`.
The native `open` state and `toggle` event are handled through `opened` and `onToggle`.

## Summary
---

`summary` sets the content of the `<summary>` element.
It accepts any JSX, so the header can be composed from other components.
When `summary` is omitted, only the disclosure [\<Arrow>](/ui/arrow) is rendered in `<summary>`, and the block still toggles:

```:basic View
Unknown example: basic
```
```tsx Code
import { rundom, Details } from 'rundom'

rundom(
  <Details summary='What is rundom?'>
    A UI component library and reactive DOM runtime.
  </Details>
)
```

### Custom summary
---

Pass JSX to `summary` to render a composed header, for example an [\<Eyebrow>](/ui/eyebrow) label:

```:customSummary View
Unknown example: customSummary
```
```tsx Code
import { rundom, Details, Eyebrow } from 'rundom'

rundom(
  <Details summary={<Eyebrow color='text'>What is rundom?</Eyebrow>}>
    A UI component library and reactive DOM runtime.
  </Details>
)
```

## Opened
---

`opened` controls whether the block is open:

- Omitted: `<Details>` uses the native `<details>` state. The block starts closed and toggles when `<summary>` is clicked.
- A `Slot`: the state is kept in sync with the `Slot`. Clicking `<summary>` writes the new value into the `Slot` and calls `onToggle`; changing the `Slot` directly updates the block without calling `onToggle`.
- A boolean or getter: the value is applied to the native open state. Clicking `<summary>` still toggles the block and calls `onToggle` with the new value; for a getter, update the source value in `onToggle` to keep them in sync.

The example keeps the open state in a `Slot` and mirrors it with a button:

```:controlled View
Unknown example: controlled
```
```tsx Code
import { rundom, Button, Details, Flex } from 'rundom'
import { Slot } from 'rune-hub'

const opened = new Slot(() => false)
const toggleOpened = () => opened.set(!opened.raw)

rundom(
  <Flex vertical gap={8}>
    <Details summary='Controlled details' opened={opened}>
      The parent keeps the open state.
    </Details>
    <Flex gap={8} align='center'>
      <Button onclick={toggleOpened}>Toggle</Button>
      Opened: {() => String(opened.value)}
    </Flex>
  </Flex>
)
```

Pass a static boolean to open the block initially:

```:readonly View
Unknown example: readonly
```
```tsx Code
import { rundom, Details } from 'rundom'

rundom(
  <Details summary='Opened by default' opened>
    This block starts open.
  </Details>
)
```

## onToggle
---

`onToggle` receives the new open state when the block is toggled, including when `<details>` is toggled outside `<summary>`.
With a getter or another read-only source, pass `onToggle` to mirror the requested changes into your own state.
Changing a controlled `Slot` directly updates the block without emitting `onToggle`.

The example shows a message when the block opens:

```:onToggle View
Unknown example: onToggle
```
```tsx Code
import { rundom, Details, message } from 'rundom'

const handleToggle = (value: boolean) => {
  if (value) {
    message('Opened!')
  }
}

rundom(
  <Details summary='Track changes' onToggle={handleToggle}>
    Click the summary to change the state.
  </Details>
)
```

## Theme
---

The default styles of `<Details>` come from the theme and are configured with environment variables:

| Variable | Description |
|----------|-------------|
| `RD_THEME_DETAILS` | CSS of the component that is added to the page |
| `RD_THEME_DETAILS__ROOT` | Class name(s) of the root `<details>` element, always applied |
| `RD_THEME_DETAILS__SUMMARY` | Class name(s) of the `<summary>` element, always applied |

The summary includes the [\<Arrow>](/ui/arrow) component, so the arrow follows the Arrow theme.
The default `<Details>` theme styles the summary layout, handles the arrow in the open and closed states and animates opening and closing.
A custom theme can replace both.

### Replacing the component

Set `RD_UI_DETAILS` to a module alias, and `<Details>` will be taken from the `Details` export of that module:

```tsx .env
RD_UI_DETAILS='@theme/details'
```
```tsx theme/details.tsx
import { DetailsComponent, DetailsProps } from 'rundom'

export function Details (props: DetailsProps) {
  return <DetailsComponent {...props} data-testid='details' />
}
```

## What's Next?
---

- Explore [\<Card>](/ui/card) to group related content
- Use [\<Flex>](/ui/flex) to lay out content inside the disclosure
- Learn about [\<Popover>](/ui/popover) for content shown as an overlay
- Add [\<Button>](/ui/button) for actions inside the block
