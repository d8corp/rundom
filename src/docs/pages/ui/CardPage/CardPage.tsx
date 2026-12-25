import type { HighlightExamples } from '@docs/ui'

import { message } from '../../../../helpers'
import {
  Body,
  Card,
  CardTitle,
  CopyIcon,
  Description,
  Flex,
  Header,
  Link,
  Preview,
  SearchIcon,
  SunIcon,
} from '../../../../ui'
import { MarkdownTemplate } from '../../../templates'
import description from './CardPage.md'

export default function CardPage () {
  const examples: HighlightExamples = {
    basic: (
      <Card>
        Card content goes here.
      </Card>
    ),
    body: (
      <Card>
        <Body>
          Card content goes here.
        </Body>
      </Card>
    ),
    preview: (
      <Card width={220}>
        <Preview>
          <SearchIcon size={24} />
        </Preview>
        <Body as={Flex} vertical>
          <CardTitle>Search</CardTitle>
          <Description>Find anything in the documentation.</Description>
        </Body>
      </Card>
    ),
    header: (
      <Card width={260}>
        <Header>
          Card header
        </Header>
        <Body as={Flex} vertical>
          <Description>Card content goes here.</Description>
        </Body>
      </Card>
    ),
    size: (
      <Flex gap={16} align='center' wrap>
        <Card size='s' width={180}>
          <Preview>
            <SunIcon size={20} />
          </Preview>
          <Body>
            <CardTitle>Small</CardTitle>
          </Body>
        </Card>
        <Card size='m' width={220}>
          <Preview>
            <CopyIcon size={24} />
          </Preview>
          <Body>
            <CardTitle>Medium</CardTitle>
          </Body>
        </Card>
        <Card size='l' width={260}>
          <Preview>
            <SearchIcon size={28} />
          </Preview>
          <Body>
            <CardTitle>Large</CardTitle>
          </Body>
        </Card>
      </Flex>
    ),
    width: (
      <Card width={120} height={120}>
        <Body>
          Card content goes here.
        </Body>
      </Card>
    ),
    link: (
      <Card as={Link} href='/ui/components' width={220} clickable>
        <Preview>
          <SearchIcon size={24} />
        </Preview>
        <Body as={Flex} vertical>
          <CardTitle>Components</CardTitle>
          <Description>Browse all components from a single page.</Description>
        </Body>
      </Card>
    ),
    clickable: (
      <Card width={220} clickable onclick={() => message('Card clicked')}>
        <Body as={Flex} vertical>
          <CardTitle>Clickable card</CardTitle>
          <Description>Card with the clickable style.</Description>
        </Body>
      </Card>
    ),
  }

  return <MarkdownTemplate text={description} examples={examples} />
}
