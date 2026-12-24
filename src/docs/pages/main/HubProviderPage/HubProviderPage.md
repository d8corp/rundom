# HubProvider

`<HubProvider>` runs its children inside the reactive context of the provided hub.
Every slot and update created inside the children belongs to that hub, which makes it possible to isolate a widget from the rest of the application.

| Prop         | Type         | Description                                          |
|--------------|--------------|------------------------------------------------------|
| [**hub**](#hub) | `Hub`      | Hub instance that owns the reactive context of the children |
| [**children**](#children) | `JSXElement` | Content rendered inside the hub context      |

## Basic usage
---

Create a hub and pass it to the provider. Slots created while the children render belong to that hub:

```tsx
//! View
//> basic
//! Code
import { rundom, HubProvider, useAction } from 'rundom'
import { Hub, slot } from 'rune-hub'

const hub = new Hub()

const count = () => 0

const increment = () => {
  slot(count).value++
}

function Counter () {
  const inc = useAction(increment)

  return (
    <div>
      <div>Children Hub count: {slot(count)}</div>
      <button onclick={inc}>Increment</button>
    </div>
  )
}

rundom(
  <div>
    <div>Parent Hub count: {slot(count)}</div>
    <button onclick={increment}>Increment</button>
    <HubProvider hub={hub}>
      <Counter />
    </HubProvider>
  </div>
)
```

## Hub
---

`hub` is a `Hub` from `rune-hub`. Its context receives all effects and slots created during the render of the children, and cleanup happens when the provider is unmounted.

```tsx
import { rundom, HubProvider } from 'rundom'
import { Hub } from 'rune-hub'

const hub = new Hub()

function Test () {
  console.log(Hub.cur === hub)
}

rundom(
  <HubProvider hub={hub}>
    <Test />
  </HubProvider>
)
```

## Children
---

`children` is rendered synchronously inside the hub context, so hooks such as `useAction` pick up this hub instead of the root one.

```tsx
import { rundom, HubProvider, useAction } from 'rundom'
import { Hub, slot } from 'rune-hub'

const hub = new Hub()

const count = () => 0

const increment = () => {
  slot(count).value++
}

function Counter () {
  const inc = useAction(increment)

  return (
    <button onclick={inc}>
      Count: {slot(count)}
    </button>
  )
}

rundom(
  <HubProvider hub={hub}>
    <Counter />
  </HubProvider>
)
```

## What's Next?
---

- Learn about [Context](/context) for sharing values through the tree
- Read [State Management](/state-management) for slots and reactivity
- Explore [\<Devtools>](/ui/devtools) to inspect hubs and slots
