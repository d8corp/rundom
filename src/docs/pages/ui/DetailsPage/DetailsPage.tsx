import type { HighlightExamples } from '@docs/ui'
import { Slot } from 'rune-hub'

import { Button, Details, Eyebrow, Flex, Link, Text, Toggle } from '../../../../ui'
import { MarkdownTemplate } from '../../../templates'
import description from './DetailsPage.md'

export default function DetailsPage () {
  const opened = new Slot(() => false)
  const eventModel = new Slot(() => false)
  const eventCount = new Slot(() => 0)
  const disabled = new Slot(() => false)

  const toggleOpened = () => opened.set(!opened.raw)

  const handleToggle = (value: boolean) => {
    if (!disabled.raw) {
      eventModel.set(value)
      eventCount.set(eventCount.raw + 1)
    }
  }

  const examples: HighlightExamples = {
    basic: (
      <Details summary='What is rundom?'>
        A UI component library and reactive DOM runtime.
      </Details>
    ),
    customSummary: (
      <Details summary={<Eyebrow color='text'>Layout</Eyebrow>}>
        <Flex vertical gap={4} padding={[8, 0, 0, 0]}>
          <Link href='/ui/details'>Details</Link>
          <Link href='/ui/card'>Card</Link>
          <Link href='/ui/flex'>Flex</Link>
        </Flex>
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
    onToggle: (
      <Flex vertical gap={8}>
        <Details summary='Track changes' opened={() => eventModel.value} onToggle={handleToggle}>
          Click the summary to change the state.
        </Details>
        <Flex gap={8} align='center' wrap>
          <Text>Opened: {() => String(eventModel.value)}</Text>
          <Text>Toggle events: {() => String(eventCount.value)}</Text>
          <Flex as='label' gap={8}>
            <Toggle checked={disabled} />
            Disabled
          </Flex>
        </Flex>
      </Flex>
    ),
  }

  return <MarkdownTemplate text={description} examples={examples} />
}
