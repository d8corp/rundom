import type { HighlightExamples } from '@docs/ui'
import { Slot } from 'rune-hub'

import { Button, Details, Eyebrow, Flex, Link, Text } from '../../../../ui'
import { MarkdownTemplate } from '../../../templates'
import description from './DetailsPage.md'

export default function DetailsPage () {
  const controlledOpened = new Slot(() => false)
  const eventModel = new Slot(() => false)
  const eventCount = new Slot(() => 0)
  const eventOpened = () => eventModel.value

  const toggleControlled = () => controlledOpened.set(!controlledOpened.raw)

  const handleToggleOpened = (value: boolean) => {
    eventModel.set(value)
    eventCount.set(eventCount.raw + 1)
  }

  const examples: HighlightExamples = {
    basic: (
      <Details summary='What is rundom?'>
        <Flex vertical padding={[8, 0, 0, 0]}>
          A UI component library and reactive DOM runtime.
        </Flex>
      </Details>
    ),
    customSummary: (
      <Details
        summary={<Eyebrow color='text'>Layout</Eyebrow>}
        style={{ width: '180px' }}
      >
        <Flex vertical gap={4} padding={[8, 0, 0, 0]}>
          <Link href='/ui/details'>Details</Link>
          <Link href='/ui/card'>Card</Link>
          <Link href='/ui/flex'>Flex</Link>
        </Flex>
      </Details>
    ),
    controlled: (
      <Flex vertical gap={8}>
        <Details summary='Controlled details' opened={controlledOpened}>
          <Flex vertical padding={[8, 0, 0, 0]}>
            The parent keeps the open state.
          </Flex>
        </Details>
        <Flex gap={8} align='center'>
          <Button onclick={toggleControlled}>Toggle</Button>
          <Text>Opened: {() => String(controlledOpened.value)}</Text>
        </Flex>
      </Flex>
    ),
    readonly: (
      <Details summary='Opened by default' opened>
        <Flex vertical padding={[8, 0, 0, 0]}>
          This block is open and does not toggle on click.
        </Flex>
      </Details>
    ),
    onChangeOpened: (
      <Flex vertical gap={8}>
        <Details summary='Track changes' opened={eventOpened} onChangeOpened={handleToggleOpened}>
          <Flex vertical padding={[8, 0, 0, 0]}>
            Click the summary to change the state.
          </Flex>
        </Details>
        <Flex gap={8} align='center' wrap>
          <Text>Opened: {() => String(eventModel.value)}</Text>
          <Text>Toggle events: {() => String(eventCount.value)}</Text>
        </Flex>
      </Flex>
    ),
  }

  return <MarkdownTemplate text={description} examples={examples} />
}
