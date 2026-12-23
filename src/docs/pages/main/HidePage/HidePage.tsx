import type { HighlightExamples } from '@docs/ui'
import { Slot } from 'rune-hub'

import { Hide } from '../../../../components'
import { MarkdownTemplate } from '../../../templates'
import description from './HidePage.md'

export default function HidePage () {
  const isClosed = new Slot(() => false)
  const close = () => isClosed.set(true)

  const isReadOnly = new Slot(() => false)

  const toggleReadOnly = () => {
    isReadOnly.set(!isReadOnly.value)
  }

  const count = new Slot(() => 0)
  const isFull = new Slot(() => count.value >= 3)
  const addItem = () => count.set(count.value + 1)
  const clearItems = () => count.set(0)

  const stock = new Slot(() => 3)
  const isSoldOut = new Slot(() => stock.value === 0)
  const buy = () => stock.set(stock.value - 1)
  const restock = () => stock.set(3)

  const isCollapsed = new Slot(() => false)

  const toggle = () => {
    isCollapsed.set(!isCollapsed.value)
  }

  const draft = new Slot(() => '')

  const changeDraft = (e: Event) => {
    draft.set((e.target as HTMLInputElement).value)
  }

  const examples: HighlightExamples = {
    basic: (
      <Hide when={isClosed}>
        <div>
          We use cookies.
          <button onclick={close}>OK</button>
        </div>
      </Hide>
    ),
    readonly: (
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
    ),
    when: (
      <>
        <div>Items in the cart: {count}</div>
        <Hide when={isFull}>
          <button onclick={addItem}>Add item</button>
        </Hide>
        <button onclick={clearItems}>Clear</button>
      </>
    ),
    fallback: (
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
    ),
    children: (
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
    ),
  }

  return (
    <MarkdownTemplate text={description} examples={examples} />
  )
}
