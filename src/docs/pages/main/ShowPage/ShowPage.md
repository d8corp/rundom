# Show

The `<Show>` component renders its children while a condition is truthy, and a fallback while it is falsy.
When the condition is reactive, only the content of `<Show>` is replaced. The components around it do not run again.

| Prop                      | Type                          | Description                                  |
|---------------------------|-------------------------------|----------------------------------------------|
| [**fallback**](#fallback) | `JSX.Element`                 | Content rendered while `when` is falsy       |
| [**when**](#when)         | `Slot<T>` \| `() => T` \| `T` | Condition that selects what to render        |

## Basic usage
---

Pass the condition to `when` and the content as children. A `Slot` keeps the output in sync with its value:

```:basic View
Unknown example: basic
```
```tsx Code
import { rundom, Show } from 'rundom'
import { Slot } from 'rune-hub'

const isVisible = new Slot(() => true)

const toggleVisible = () => {
  isVisible.set(!isVisible.value)
}

rundom(
  <>
    <button onclick={toggleVisible}>Toggle</button>
    <Show when={isVisible}>
      <div>Now you see me</div>
    </Show>
  </>
)
```

## When
---

`when` is checked for truthiness, so `false`, `0`, `''`, `null`, `undefined` and `NaN` hide the children. It accepts:

- A `Slot`: the content is mounted again each time the slot value changes
- A function: the content is mounted again each time a reactive value read inside it changes, even if the result stays the same
- A plain value: the condition is checked once and never updates

To replace the content only when the condition changes, pass a `Slot` that holds the condition itself.
For example, `new Slot(() => count.value > 2)`:

```:when View
Unknown example: when
```
```tsx Code
import { rundom, Show } from 'rundom'
import { Slot } from 'rune-hub'

const count = new Slot(() => 0)
const isBig = new Slot(() => count.value > 2)
const increase = () => count.set(count.value + 1)
const reset = () => count.set(0)

rundom(
  <>
    <button onclick={increase}>Add</button>
    <button onclick={reset}>Reset</button>
    <div>Count: {count}</div>
    <Show when={isBig}>
      <div>The count is greater than 2</div>
    </Show>
  </>
)
```

Pass a `Slot`, not its current value. `when={count.value > 2}` is a plain `boolean`, so it does not react to later changes.

### Avoiding extra mounts

The difference is visible when the children remember the value they were mounted with.
Click `Add` several times and compare the two lines:

```:mounts View
Unknown example: mounts
```
```tsx Code
import { rundom, Show } from 'rundom'
import { Slot } from 'rune-hub'

const count = new Slot(() => 0)
const increase = () => count.set(count.value + 1)

const isBigRune = () => count.value > 2
const isBigSlot = new Slot(() => count.value > 2)

function MountedAt () {
  return <b>{count.raw}</b>
}

rundom(
  <>
    <button onclick={increase}>Add</button>
    <div>Count: {count}</div>
    <Show when={isBigRune}>
      <div>Function: <MountedAt /></div>
    </Show>
    <Show when={isBigSlot}>
      <div>Slot: <MountedAt /></div>
    </Show>
  </>
)
```

Passing a function is fine when every change of the values it reads also changes the result, or when mounting the content again costs nothing and it holds no state.

## Fallback
---

`fallback` takes the place of the children while the condition is falsy. When it is omitted, nothing is rendered:

```:fallback View
Unknown example: fallback
```
```tsx Code
import { rundom, Show } from 'rundom'
import { Slot } from 'rune-hub'

const isOnline = new Slot(() => true)

const toggleOnline = () => {
  isOnline.set(!isOnline.value)
}

rundom(
  <>
    <button onclick={toggleOnline}>
      Toggle connection
    </button>
    <div>
      You are <Show when={isOnline} children='online' fallback='offline' />
    </div>
  </>
)
```

## Children
---

The children are mounted when the condition becomes truthy and removed when it becomes falsy.
A component inside `<Show>` runs again on every mount, so its local state starts over.
Click the counter, then toggle it twice:

```:children View
Unknown example: children
```
```tsx Code
import { rundom, Show } from 'rundom'
import { Slot } from 'rune-hub'

const isOpen = new Slot(() => true)

const toggleOpen = () => {
  isOpen.set(!isOpen.value)
}

function Counter () {
  const count = new Slot(() => 0)
  const increase = () => count.set(count.value + 1)

  return <button onclick={increase}>Clicks: {count}</button>
}

rundom(
  <>
    <button onclick={toggleOpen}>
      Toggle counter
    </button>
    <Show when={isOpen}>
      <Counter />
    </Show>
  </>
)
```

To keep the state, declare the `Slot` outside the component that `<Show>` removes.

## Reactive content
---

Sometimes the content of `<Show>` depends on data that is not there yet, for example a profile of a user who has not signed in. The example below greets the user by name after sign in and shows **Guest** before that.

```:reactive View
Unknown example: reactive
```
```tsx Code
import { rundom, Show } from 'rundom'
import { Slot } from 'rune-hub'

interface User {
  name: string
}

const user = new Slot<User | undefined>(() => undefined)
const userName = new Slot(() => user.value?.name)
const isSignedIn = new Slot(() => Boolean(user.value))
const signIn = () => user.set({ name: 'Alex' })
const signOut = () => user.set(undefined)

rundom(
  <>
    <button onclick={signIn}>Sign in</button>
    <button onclick={signOut}>Sign out</button>
    <Show when={isSignedIn} fallback={<div>Guest</div>}>
      <div>Hello, {userName}!</div>
    </Show>
  </>
)
```

*The name is not written as `{user.value.name}`, because the children of `<Show>` are prepared even while they are hidden. With no user, this line would fail, and later changes would not update the text. The `userName` slot solves both problems.*

## What's Next?
---

- Use [\<Hide>](/hide) to hide content while a condition is truthy
- Render lists with the [\<For>](/for) component
- Switch content by URL with [\<Router>](/router)
- Learn how reactive values work in [State Management](/state-management)
