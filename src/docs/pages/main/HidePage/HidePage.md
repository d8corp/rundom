# Hide

The `<Hide>` component removes its children while a condition is truthy.
Use it when the condition describes why something should disappear: a banner is closed, a form is sent, a limit is reached.

| Prop                      | Type                          | Description                                  |
|---------------------------|-------------------------------|----------------------------------------------|
| [**children**](#children) | `JSX.Element`                 | Content rendered while `when` is falsy       |
| [**fallback**](#fallback) | `JSX.Element`                 | Content rendered while `when` is truthy      |
| [**when**](#when)         | `Slot<T>` \| `() => T` \| `T` | Condition that hides the children            |

## Basic usage
---

A notice stays on the page until the user closes it:

```tsx
//! View
//> basic
//! Code
import { rundom, Hide } from 'rundom'
import { Slot } from 'rune-hub'

const isClosed = new Slot(() => false)
const close = () => isClosed.set(true)

rundom(
  <Hide when={isClosed}>
    <div>
      We use cookies.
      <button onclick={close}>OK</button>
    </div>
  </Hide>
)
```

## Hide or Show
---

`<Hide>` does the opposite of [\<Show>](/show). Choose the one that lets you pass the condition as it is, without negating it.

For example, a document can be switched to read-only mode, where editing is not available. The condition `isReadOnly` already says when to remove the buttons:

```tsx
//! View
//> readonly
//! Code
import { rundom, Hide } from 'rundom'
import { Slot } from 'rune-hub'

const isReadOnly = new Slot(() => false)

const toggleReadOnly = () => {
  isReadOnly.set(!isReadOnly.value)
}

rundom(
  <>
    <button onclick={toggleReadOnly}>
      Read-only mode
    </button>
    <div>Meeting notes</div>
    <Hide when={isReadOnly}>
      <button>Edit</button>
      <button>Delete</button>
    </Hide>
  </>
)
```

With `<Show>` you would need one more `Slot` just to invert `isReadOnly`.

## When
---

`when` accepts a `Slot`, a function or a plain value. Any truthy value hides the children.

Here the button disappears when the cart is full:

```tsx
//! View
//> when
//! Code
import { rundom, Hide } from 'rundom'
import { Slot } from 'rune-hub'

const count = new Slot(() => 0)
const isFull = new Slot(() => count.value >= 3)
const addItem = () => count.set(count.value + 1)
const clearItems = () => count.set(0)

rundom(
  <>
    <div>Items in the cart: {count}</div>
    <button onclick={clearItems}>Clear</button>
    <Hide when={isFull}>
      <button onclick={addItem}>Add item</button>
    </Hide>
  </>
)
```

`isFull` is a `Slot`, so the button is replaced only when the cart becomes full or stops being full.
A function such as `() => count.value >= 3` would create the button again on every change of `count`.

## Fallback
---

`fallback` is what appears instead of the hidden children. Without it, nothing is rendered.

When a product runs out, the `Buy` button gives way to a `Sold out` label:

```tsx
//! View
//> fallback
//! Code
import { rundom, Hide } from 'rundom'
import { Slot } from 'rune-hub'

const stock = new Slot(() => 3)
const isSoldOut = new Slot(() => stock.value === 0)
const buy = () => stock.set(stock.value - 1)
const restock = () => stock.set(3)

rundom(
  <>
    <div>In stock: {stock}</div>
    <button onclick={restock}>Restock</button>
    <Hide
      when={isSoldOut}
      fallback={<span>Sold out</span>}
    >
      <button onclick={buy}>Buy</button>
    </Hide>
  </>
)
```

## Children
---

Hidden children are removed from the page, not just made invisible. When they return, they are created again.

Type something into both fields, then click `Collapse` twice:

```tsx
//! View
//> children
//! Code
import { rundom, Hide } from 'rundom'
import { Slot } from 'rune-hub'

const isCollapsed = new Slot(() => false)

const toggle = () => {
  isCollapsed.set(!isCollapsed.value)
}

const draft = new Slot(() => '')

const changeDraft = (e: Event) => {
  draft.set((e.target as HTMLInputElement).value)
}

rundom(
  <>
    <button onclick={toggle}>Collapse</button>
    <Hide when={isCollapsed}>
      <input placeholder='Forgotten' />
      <input
        placeholder='Saved'
        value={draft}
        oninput={changeDraft}
      />
    </Hide>
  </>
)
```

*The first field comes back empty. The second one keeps its text, because the text is stored in the `draft` slot outside the field.*

## What's Next?
---

- Use [\<Show>](/show) to add content while a condition is truthy
- Render lists with the [\<For>](/for) component
- Learn how reactive values work in [State Management](/state-management)
