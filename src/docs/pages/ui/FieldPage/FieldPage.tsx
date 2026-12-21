import type { HighlightExamples } from '@docs/ui'

import { CopyIcon, Field, Flex, SearchIcon } from '../../../../ui'
import { MarkdownTemplate } from '../../../templates'
import description from './FieldPage.md'

export default function FieldPage () {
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
    beforeAfter: (
      <Flex vertical gap={8}>
        <Field>
          <SearchIcon />
          Components
        </Field>
        <Field>
          rundom
          <Flex flex />
          <CopyIcon />
        </Field>
      </Flex>
    ),
    inherited: (
      <Flex vertical gap={8}>
        <Field view='soft' color='primary'>
          Primary
        </Field>
        <Field view='soft' color='danger'>
          Danger
        </Field>
        <Field view='dashed'>
          Dashed
        </Field>
      </Flex>
    ),
  }

  return (
    <MarkdownTemplate text={description} examples={examples} />
  )
}
