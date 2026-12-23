import type { HighlightExamples } from '@docs/ui'
import { Slot } from 'rune-hub'

import { Show } from '../../../../components'
import { MarkdownTemplate } from '../../../templates'
import description from './ShowPage.md'

function Counter () {
  const count = new Slot(() => 0)
  const increase = () => count.set(count.value + 1)

  return <button onclick={increase}>Clicks: {count}</button>
}

interface User {
  name: string
}

export default function ShowPage () {
  const isVisible = new Slot(() => true)

  const toggleVisible = () => {
    isVisible.set(!isVisible.value)
  }

  const count = new Slot(() => 0)
  const isBig = new Slot(() => count.value > 2)
  const increase = () => count.set(count.value + 1)
  const reset = () => count.set(0)

  const total = new Slot(() => 0)
  const increaseTotal = () => total.set(total.value + 1)

  const isTotalBigRune = () => total.value > 2
  const isTotalBigSlot = new Slot(() => total.value > 2)

  function MountedAt () {
    return <b>{total.raw}</b>
  }

  const isOnline = new Slot(() => true)

  const toggleOnline = () => {
    isOnline.set(!isOnline.value)
  }

  const isOpen = new Slot(() => true)

  const toggleOpen = () => {
    isOpen.set(!isOpen.value)
  }

  const user = new Slot<User | undefined>(() => undefined)
  const userName = new Slot(() => user.value?.name)
  const isSignedIn = new Slot(() => Boolean(user.value))
  const signIn = () => user.set({ name: 'Alex' })
  const signOut = () => user.set(undefined)

  const examples: HighlightExamples = {
    basic: (
      <>
        <button onclick={toggleVisible}>Toggle</button>
        <Show when={isVisible}>
          <div>Now you see me</div>
        </Show>
      </>
    ),
    when: (
      <>
        <button onclick={increase}>Add</button>
        <button onclick={reset}>Reset</button>
        <div>Count: {count}</div>
        <Show when={isBig}>
          <div>The count is greater than 2</div>
        </Show>
      </>
    ),
    mounts: (
      <>
        <button onclick={increaseTotal}>Add</button>
        <div>Count: {total}</div>
        <Show when={isTotalBigRune}>
          <div>Function: <MountedAt /></div>
        </Show>
        <Show when={isTotalBigSlot}>
          <div>Slot: <MountedAt /></div>
        </Show>
      </>
    ),
    fallback: (
      <>
        <button onclick={toggleOnline}>
          Toggle connection
        </button>
        <div>
          You are <Show when={isOnline} children='online' fallback='offline' />
        </div>
      </>
    ),
    children: (
      <>
        <button onclick={toggleOpen}>
          Toggle counter
        </button>
        <Show when={isOpen}>
          <Counter />
        </Show>
      </>
    ),
    reactive: (
      <>
        <button onclick={signIn}>Sign in</button>
        <button onclick={signOut}>Sign out</button>
        <Show when={isSignedIn} fallback={<div>Guest</div>}>
          <div>Hello, {userName}!</div>
        </Show>
      </>
    ),
  }

  return (
    <MarkdownTemplate text={description} examples={examples} />
  )
}
