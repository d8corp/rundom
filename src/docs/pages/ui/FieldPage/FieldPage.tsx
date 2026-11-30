import type { HighlightExamples } from '@docs/ui'
import { Slot } from 'rune-hub'

import {
  Button, CopyIcon, Field, Flex, SearchIcon,
} from '../../../../ui'
import { MarkdownTemplate } from '../../../templates'
import description from './FieldPage.md'

export default function FieldPage () {
  const filled = new Slot(() => false)
  const toggleFilled = () => filled.set(!filled.value)

  const examples: HighlightExamples = {
    basic: (
      <Field>Field content</Field>
    ),
    size: (
      <Flex vertical gap={8}>
        <Field size='s'>Small field</Field>
        <Field size='m'>Medium field</Field>
        <Field size='l'>Large field</Field>
      </Flex>
    ),
    label: (
      <Field label='Name' filled>Jane Doe</Field>
    ),
    filled: (
      <Flex vertical gap={8}>
        <Field label='Name' filled={filled}>Jane Doe</Field>
        <Button onclick={toggleFilled}>Toggle filled</Button>
      </Flex>
    ),
    beforeAfter: (
      <Flex vertical gap={8}>
        <Field before={<SearchIcon />} label='Search' filled>
          Components
        </Field>
        <Field after={<CopyIcon />} label='Copy' filled>
          rundom
        </Field>
      </Flex>
    ),
    inherited: (
      <Flex vertical gap={8}>
        <Field view='soft' color='primary' label='Primary' filled>
          Primary
        </Field>
        <Field view='soft' color='danger' label='Danger' filled>
          Danger
        </Field>
        <Field view='dashed' label='Dashed' filled>
          Dashed
        </Field>
      </Flex>
    ),
  }

  return (
    <MarkdownTemplate text={description} examples={examples} />
  )
}
