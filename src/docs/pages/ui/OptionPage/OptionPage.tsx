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
        <Option>Default</Option>
        <Option selected>Selected</Option>
        <Option disabled>Disabled</Option>
        <Option selected disabled>Selected and disabled</Option>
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
            {`${icons[value] ?? '•'} ${value}`}
          </Option>
        )}
        style={{ height: '180px', width: '220px' }}
      />
    ),
    colors: (
      <Flex vertical gap={4} style={{ width: '220px' }}>
        <Option selected color='primary'>Primary</Option>
        <Option selected color='accent'>Accent</Option>
        <Option selected color='success'>Success</Option>
        <Option selected color='warning'>Warning</Option>
        <Option selected color='danger'>Danger</Option>
      </Flex>
    ),
  }

  return (
    <MarkdownTemplate text={description} examples={examples} />
  )
}
