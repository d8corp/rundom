# Dynamic

The `<Dynamic>` component renders a tag or a component that is chosen by the `element` prop.
Use it when you do not know in advance what to render. It saves you from repeating the same markup for every option.

| Prop                      | Type                          | Description                                  |
|---------------------------|-------------------------------|----------------------------------------------|
| [**children**](#children) | `JSX.Element`                 | Content placed inside the rendered element   |
| [**element**](#element)   | `string` \| `Component` \| `Slot` | What to render (default: `'div'`)        |

All other props are passed to the rendered tag or component.

## Basic usage
---

An old price is crossed out and a new one is bold. The content is written once, only the tag differs:

```tsx
//! View
//> basic
//! Code
import { rundom, Dynamic } from 'rundom'

interface PriceProps {
  value: string
  isOld?: boolean
}

function Price ({ value, isOld }: PriceProps) {
  return <Dynamic element={isOld ? 's' : 'b'}>{value}</Dynamic>
}

rundom(
  <>
    <Price value='$8' isOld />{' '}
    <Price value='$5' />
  </>
)
```

## Element
---

`element` accepts a tag name, a component, or a `Slot` that holds one of them.

Props of the chosen tag go right next to `element`:

```tsx
//! View
//> props
//! Code
import { rundom, Dynamic } from 'rundom'

rundom(
  <Dynamic element='progress' value={70} max={100} />
)
```

### Switching the element
---

To change the element on the fly, pass a `Slot`. A shopping list can switch between bullets and numbers without describing its items twice:

```tsx
//! View
//> slot
//! Code
import { rundom, Dynamic } from 'rundom'
import { Slot } from 'rune-hub'

const list = new Slot<'ul' | 'ol'>(() => 'ul')

const toggleList = () => {
  list.set(list.value === 'ul' ? 'ol' : 'ul')
}

rundom(
  <>
    <button onclick={toggleList}>Toggle numbers</button>
    <Dynamic element={list}>
      <li>Bread</li>
      <li>Milk</li>
    </Dynamic>
  </>
)
```

*Pass the `Slot` itself. A plain function in `element` is treated as a component, not as a reactive value.*

### Components

A component can change the whole structure of elements, not just one tag. The markup around the children changes, while everything inside stays as it was.

Type an address, then toggle the layout:

```tsx
//! View
//> component
//! Code
import { rundom, Dynamic } from 'rundom'
import { Slot } from 'rune-hub'

function Plain ({ children }: { children?: JSX.Element }) {
  return <div>{children}</div>
}

function Framed ({ children }: { children?: JSX.Element }) {
  return (
    <fieldset>
      <legend>Delivery</legend>
      {children}
      <div>Free over $50</div>
    </fieldset>
  )
}

const layout = new Slot(() => Plain)

const toggleLayout = () => {
  layout.set(layout.value === Plain ? Framed : Plain)
}

rundom(
  <>
    <button onclick={toggleLayout}>Toggle layout</button>
    <Dynamic element={layout}>
      <input placeholder='Address' />
    </Dynamic>
  </>
)
```

The component receives the other props of `<Dynamic>` and decides where to put `children`.

## Children
---

When the `Slot` in `element` changes, the outer element is replaced, but the children stay the same. They are not created again.

Type something into the field, then toggle the frame:

```tsx
//! View
//> children
//! Code
import { rundom, Dynamic } from 'rundom'
import { Slot } from 'rune-hub'

const wrapper = new Slot<'div' | 'fieldset'>(() => 'div')

const toggleWrapper = () => {
  wrapper.set(wrapper.value === 'div' ? 'fieldset' : 'div')
}

rundom(
  <>
    <button onclick={toggleWrapper}>Toggle frame</button>
    <Dynamic element={wrapper}>
      <input placeholder='Type something' />
    </Dynamic>
  </>
)
```

*The text stays in the field, because the field was moved into the new element.*

## What's Next?
---

- Use [\<Show>](/show) and [\<Hide>](/hide) to render content by a condition
- Load a component on demand with [\<Lazy>](/lazy)
- Learn how reactive values work in [State Management](/state-management)
