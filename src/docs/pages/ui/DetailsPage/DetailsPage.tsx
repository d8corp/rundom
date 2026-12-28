import type { HighlightExamples } from '@docs/ui'
import { Slot } from 'rune-hub'

import { Button, Details, Eyebrow, Flex, Link, Text, Toggle } from '../../../../ui'
import { MarkdownTemplate } from '../../../templates'
import description from './DetailsPage.md'

function OnToggleExample () {
  const opened = new Slot(() => false)
  const count = new Slot(() => 0)
  const disabled = new Slot(() => false)

  const handleToggle = (value: boolean) => {
    if (!disabled.raw) {
      opened.set(value)
      count.set(count.raw + 1)
    }
  }

  return (
    <Flex vertical gap={8}>
      <Details summary='Track changes' opened={() => opened.value} onToggle={handleToggle}>
        Click the summary to change the state.
      </Details>
      <Flex gap={8} align='center' wrap>
        <Text>Opened: {() => String(opened.value)}</Text>
        <Text>Toggle events: {() => String(count.value)}</Text>
        <Flex as='label' vertical align='center' gap={8}>
          <Toggle checked={disabled} />
          Disabled
        </Flex>
      </Flex>
    </Flex>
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
    onToggle: <OnToggleExample />,
  }

  return <MarkdownTemplate text={description} examples={examples} />
}
