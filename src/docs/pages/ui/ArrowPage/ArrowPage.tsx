import type { HighlightExamples } from '@docs/ui'
import { Slot } from 'rune-hub'

import type { ArrowDirection } from '../../../../ui'
import { Arrow, Flex, RadioBox } from '../../../../ui'
import { MarkdownTemplate } from '../../../templates'
import description from './ArrowPage.md'

export default function ArrowPage () {
  const directions: ArrowDirection[] = ['down', 'top', 'right', 'left']
  const dir = new Slot<ArrowDirection>(() => 'down')
  const setDir = (value: ArrowDirection) => (checked: boolean) => checked && dir.set(value)

  const examples: HighlightExamples = {
    basic: (
      <Flex gap={12} align='center'>
        <Arrow />
        <Arrow direction='top' />
        <Arrow direction='right' />
        <Arrow direction='left' />
      </Flex>
    ),
    direction: (
      <Flex vertical gap={12}>
        <Flex gap={12} align='center'>
          <Arrow direction={dir} />
        </Flex>
        <Flex gap={16}>
          {directions.map(direction => (
            <Flex element='label' gap={8} align='center'>
              <RadioBox name='dir' checked={() => dir.value === direction} onChange={setDir(direction)} />
              {direction}
            </Flex>
          ))}
        </Flex>
      </Flex>
    ),
    size: (
      <Flex gap={12} align='center'>
        <Arrow size={12} />
        <Arrow size={18} />
        <Arrow size={24} />
        <Arrow size={32} />
      </Flex>
    ),
    color: (
      <Flex gap={12} align='center'>
        <Arrow color='#f06' />
        <Arrow color='#06f' />
        <Arrow color='#0a6' />
        <Arrow color='#f90' />
      </Flex>
    ),
  }

  return (
    <MarkdownTemplate text={description} examples={examples} />
  )
}
