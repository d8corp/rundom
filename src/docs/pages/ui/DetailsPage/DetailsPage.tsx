import type { HighlightExamples } from '@docs/ui'
import { Slot } from 'rune-hub'

import { message } from '../../../../helpers'
import { Button, Details, Eyebrow, Flex } from '../../../../ui'
import { MarkdownTemplate } from '../../../templates'
import description from './DetailsPage.md'

function OnToggleExample () {
  const handleToggle = (value: boolean) => {
    if (value) {
      message('Opened!')
    }
  }

  return (
    <Details summary='Track changes' onToggle={handleToggle}>
      Click the summary to change the state.
    </Details>
  )
}

export default function DetailsPage () {
  const opened = new Slot(() => false)

  const toggleOpened = () => opened.set(!opened.raw)

  const examples: HighlightExamples = {
    basic: (
      <Details summary='What is rundom?'>
        A UI component library and reactive DOM runtime.
      </Details>
    ),
    customSummary: (
      <Details summary={<Eyebrow color='text'>What is rundom?</Eyebrow>}>
        A UI component library and reactive DOM runtime.
      </Details>
    ),
    controlled: (
      <Flex vertical gap={8}>
        <Details summary='Controlled details' opened={opened}>
          The parent keeps the open state.
        </Details>
        <Flex gap={8} align='center'>
          <Button onclick={toggleOpened}>Toggle</Button>
          Opened: {() => String(opened.value)}
        </Flex>
      </Flex>
    ),
    readonly: (
      <Details summary='Opened by default' opened>
        This block is open and does not toggle on click.
      </Details>
    ),
    onToggle: <OnToggleExample />,
  }

  return <MarkdownTemplate text={description} examples={examples} />
}
