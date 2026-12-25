import type { HighlightExamples } from '@docs/ui'

import { CopyIcon, Field, Flex, SearchIcon } from '../../../../ui'
import { MarkdownTemplate } from '../../../templates'
import description from './FieldPage.md'

export default function FieldPage () {
  const examples: HighlightExamples = {
    basic: (
      <Field>Field content</Field>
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
    flexProps: (
      <Flex vertical gap={8}>
        <Field as={Flex} gap={8} padding={8}>
          <SearchIcon />
          <Flex flex>Spaced content</Flex>
          <CopyIcon />
        </Field>
        <Field as={Flex} gap={8} padding={8}>
          <span>Label-like field</span>
        </Field>
      </Flex>
    ),
  }

  return (
    <MarkdownTemplate text={description} examples={examples} />
  )
}
