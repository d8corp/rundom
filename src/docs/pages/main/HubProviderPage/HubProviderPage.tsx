import type { HighlightExamples } from '@docs/ui'
import { Hub, slot } from 'rune-hub'

import { HubProvider } from '../../../../components'
import { useAction } from '../../../../hooks'
import { MarkdownTemplate } from '../../../templates'
import description from './HubProviderPage.md'

export default function HubProviderPage () {
  const hub = new Hub()

  const count = () => 0

  const increment = () => {
    slot(count).value++
  }

  function Counter () {
    const handleInc = useAction(increment)

    return (
      <div>
        <div>Children Hub count: {slot(count)}</div>
        <button onclick={handleInc}>Increment</button>
      </div>
    )
  }

  const examples: HighlightExamples = {
    basic: (
      <div>
        <div>Parent Hub count: {slot(count)}</div>
        <button onclick={increment}>Increment</button>
        <HubProvider hub={hub}>
          <Counter />
        </HubProvider>
      </div>
    ),
  }

  return (
    <MarkdownTemplate text={description} examples={examples} />
  )
}
