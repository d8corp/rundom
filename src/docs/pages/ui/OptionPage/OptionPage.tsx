import type { HighlightExamples } from '@docs/ui'
import { Slot } from 'rune-hub'

import { Flex, Option, Options, Text } from '../../../../ui'
import { MarkdownTemplate } from '../../../templates'
import description from './OptionPage.md'

export default function OptionPage () {
  const manualSelected = new Slot<string | null>(() => null)
  const selectApple = () => manualSelected.set('Apple')
  const selectBanana = () => manualSelected.set('Banana')
  const optionsSelected = new Slot<string>(() => 'Apple')

  const values = [
    'Apple',
    'Banana',
    'Cherry',
  ]

  const icons: Record<string, string> = {
    Apple: '🍎',
    Banana: '🍌',
    Cherry: '🍒',
  }

  const examples: HighlightExamples = {
    states: (
      <Flex vertical gap={4} style={{ width: '220px' }}>
        <Option children='Default' />
        <Option children='Selected' selected />
        <Option children='Disabled' disabled />
        <Option children='Selected and disabled' selected disabled />
      </Flex>
    ),
    manual: (
      <Flex vertical gap={4} style={{ width: '220px' }}>
        <Option
          selected={() => manualSelected.value === 'Apple'}
          onclick={selectApple}
        >
          Apple
        </Option>
        <Option
          selected={() => manualSelected.value === 'Banana'}
          onclick={selectBanana}
        >
          Banana
        </Option>
        <Text>Selected: {() => manualSelected.value ?? 'none'}</Text>
      </Flex>
    ),
    insideOptions: (
      <Options
        values={values}
        selected={optionsSelected}
        children={({ props, value }) => (
          <Option {...props}>
            {() => `${icons[value] ?? '•'} ${value}`}
          </Option>
        )}
        style={{ height: '180px', width: '220px' }}
      />
    ),
    colors: (
      <Flex vertical gap={4} style={{ width: '220px' }}>
        <Option children='Primary' selected color='primary' />
        <Option children='Accent' selected color='accent' />
        <Option children='Success' selected color='success' />
        <Option children='Warning' selected color='warning' />
        <Option children='Danger' selected color='danger' />
      </Flex>
    ),
  }

  return (
    <MarkdownTemplate text={description} examples={examples} />
  )
}
