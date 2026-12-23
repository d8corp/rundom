import type { HighlightExamples } from '@docs/ui'
import { Slot } from 'rune-hub'

import { Dynamic } from '../../../../components'
import { MarkdownTemplate } from '../../../templates'
import description from './DynamicPage.md'

interface PriceProps {
  value: string
  isOld?: boolean
}

function Price ({ value, isOld }: PriceProps) {
  return <Dynamic element={isOld ? 's' : 'b'}>{value}</Dynamic>
}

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

export default function DynamicPage () {
  const list = new Slot<'ul' | 'ol'>(() => 'ul')

  const toggleList = () => {
    list.set(list.value === 'ul' ? 'ol' : 'ul')
  }

  const layout = new Slot(() => Plain)

  const toggleLayout = () => {
    layout.set(layout.value === Plain ? Framed : Plain)
  }

  const wrapper = new Slot<'div' | 'fieldset'>(() => 'div')

  const toggleWrapper = () => {
    wrapper.set(wrapper.value === 'div' ? 'fieldset' : 'div')
  }

  const examples: HighlightExamples = {
    basic: (
      <>
        <Price value='$8' isOld />{' '}
        <Price value='$5' />
      </>
    ),
    props: (
      <Dynamic element='progress' value={70} max={100} />
    ),
    slot: (
      <>
        <button onclick={toggleList}>Toggle numbers</button>
        <Dynamic element={list}>
          <li>Bread</li>
          <li>Milk</li>
        </Dynamic>
      </>
    ),
    component: (
      <>
        <button onclick={toggleLayout}>Toggle layout</button>
        <Dynamic element={layout}>
          <input placeholder='Address' />
        </Dynamic>
      </>
    ),
    children: (
      <>
        <button onclick={toggleWrapper}>Toggle frame</button>
        <Dynamic element={wrapper}>
          <input placeholder='Type something' />
        </Dynamic>
      </>
    ),
  }

  return (
    <MarkdownTemplate text={description} examples={examples} />
  )
}
