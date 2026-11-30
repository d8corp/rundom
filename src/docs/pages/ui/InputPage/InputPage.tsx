import type { HighlightExamples } from '@docs/ui'
import { Slot } from 'rune-hub'

import { Flex, Input } from '../../../../ui'
import { MarkdownTemplate } from '../../../templates'
import description from './InputPage.md'

export default function InputPage () {
  const inputValue = new Slot(() => '')

  const examples: HighlightExamples = {
    basic: (
      <Input label='Label' />
    ),
    size: (
      <Flex vertical gap={8}>
        <Input size='s' label='Label s' />
        <Input size='m' label='Label m' />
        <Input size='l' label='Label l' />
      </Flex>
    ),
    value: (
      <Flex vertical gap={8}>
        <Input label='Input 1' value={inputValue} />
        <Input label='Input 2' value={inputValue} />
      </Flex>
    ),
  }

  return (
    <MarkdownTemplate text={description} examples={examples} />
  )
}
