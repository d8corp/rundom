# Details

`<Details>` is a disclosure block built on the native `<details>` and `<summary>` elements.
It keeps the browser semantics, keyboard support and accessibility.

`summary` sets the content of the `<summary>` element, and `children` are rendered directly inside `<details>` after it, without extra wrappers.
The open state is controlled with `opened`. The native `open` and `ontoggle` props are not accepted.

| Prop | Type | Description |
|------|------|-------------|
| [**opened**](#opened) | `ObservableProp<boolean>` | Open state. Defaults to an internal `Slot` that starts closed |
| [**summary**](#summary) | `JSXElement` | Content of the `<summary>` element |
| EVENTS |  |  |
| [**onChangeOpened**](#onchangeopened) | `(opened: boolean) => void` | Called with the requested open state |

In addition to the props listed above, `<Details>` accepts the native attributes of `<details>` except `open` and `ontoggle`.

## Summary
---

`summary` sets the content of the `<summary>` element.
It accepts any JSX, so the header can be composed from other components.
When `summary` is omitted, the summary element stays empty and the block still toggles:

```tsx
//! View
//> basic
//! Code
import { rundom, Details, Flex } from 'rundom'

rundom(
  <Details summary='What is rundom?'>
    <Flex vertical padding={[8, 0, 0, 0]}>
      A UI component library and reactive DOM runtime.
    </Flex>
  </Details>
)
```

### Custom summary
---

Pass JSX to `summary` to render a composed header, for example a Side menu group with an [\<Eyebrow>](/ui/eyebrow) title:

```tsx
//! View
//> customSummary
//! Code
import { rundom, Details, Eyebrow, Flex, Link } from 'rundom'

rundom(
  <Details
    summary={<Eyebrow color='text'>Layout</Eyebrow>}
    style={{ width: '180px' }}
  >
    <Flex vertical gap={4} padding={[8, 0, 0, 0]}>
      <Link href='/ui/details'>Details</Link>
      <Link href='/ui/card'>Card</Link>
      <Link href='/ui/flex'>Flex</Link>
    </Flex>
  </Details>
)
```

## Opened
---

`opened` controls whether the block is open:

- Omitted: `<Details>` creates an internal `Slot` that starts closed; clicking `<summary>` toggles it.
- A `Slot`: the state is controlled by the parent. Clicking `<summary>` writes the new value into the same `Slot` and calls `onChangeOpened`.
- A static boolean or another read-only observable: the block only displays the value. Clicking `<summary>` does not change it, but `onChangeOpened` still receives the requested value.

The example keeps the open state in a `Slot` and mirrors it with a button:

```tsx
//! View
//> controlled
//! Code
import { rundom, Button, Details, Flex, Text } from 'rundom'
import { Slot } from 'rune-hub'

const controlledOpened = new Slot(() => false)
const toggleControlled = () => controlledOpened.set(!controlledOpened.raw)

rundom(
  <Flex vertical gap={8}>
    <Details summary='Controlled details' opened={controlledOpened}>
      <Flex vertical padding={[8, 0, 0, 0]}>
        The parent keeps the open state.
      </Flex>
    </Details>
    <Flex gap={8} align='center'>
      <Button onclick={toggleControlled}>Toggle</Button>
      <Text>Opened: {() => String(controlledOpened.value)}</Text>
    </Flex>
  </Flex>
)
```

Pass a static boolean to display the block in a fixed state:

```tsx
//! View
//> readonly
//! Code
import { rundom, Details, Flex } from 'rundom'

rundom(
  <Details summary='Opened by default' opened>
    <Flex vertical padding={[8, 0, 0, 0]}>
      This block is open and does not toggle on click.
    </Flex>
  </Details>
)
```

## onChangeOpened
---

`onChangeOpened` receives the new state when `<summary>` is clicked or when `<details>` is toggled outside `<summary>` while the state differs.
When `opened` is a read-only observable, pass `onChangeOpened` to mirror the requested changes into your own state.
Changing a controlled `Slot` directly updates the block without emitting `onChangeOpened`:

```tsx
//! View
//> onChangeOpened
//! Code
import { rundom, Details, Flex, Text } from 'rundom'
import { Slot } from 'rune-hub'

const model = new Slot(() => false)
const eventCount = new Slot(() => 0)
const opened = () => model.value

const handleToggleOpened = (value: boolean) => {
  model.set(value)
  eventCount.set(eventCount.raw + 1)
}

rundom(
  <Flex vertical gap={8}>
    <Details summary='Track changes' opened={opened} onChangeOpened={handleToggleOpened}>
      <Flex vertical padding={[8, 0, 0, 0]}>
        Click the summary to change the state.
      </Flex>
    </Details>
    <Flex gap={8} align='center' wrap>
      <Text>Opened: {() => String(model.value)}</Text>
      <Text>Toggle events: {() => String(eventCount.value)}</Text>
    </Flex>
  </Flex>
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

The disclosure arrow is the [\<Arrow>](/ui/arrow) component: it points right while the block is closed and down while it is open, and follows the Arrow theme.
The default `<Details>` theme styles the summary layout and animates opening and closing.
A custom theme can replace both.

### Replacing the component

Set `RD_UI_DETAILS` to a module alias, and `<Details>` will be taken from the `Details` export of that module:

```tsx
//! .env
RD_UI_DETAILS='@theme/details'
//! theme/details.tsx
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
