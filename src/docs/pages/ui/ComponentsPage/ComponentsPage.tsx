import { Slot } from 'rune-hub'

import { For, Show } from '../../../../components'
import type { JSXElement } from '../../../../types'
import {
  Arrow,
  Body,
  Box,
  Button,
  Card,
  CardTitle,
  CheckBox,
  Code,
  Description,
  Details,
  Divider,
  Eyebrow,
  Field,
  Flex,
  Input,
  Link,
  Markdown,
  Option,
  Options,
  Preview,
  RadioBox,
  Scrollbar,
  Select,
  Spin,
  Table,
  TableCell,
  TableHeaderCell,
  TableRow,
  TerminalIcon,
  Text,
  Textarea,
  Title,
  Toggle,
  Typography,
} from '../../../../ui'
import { Page, StickySearch } from '../../../ui'
import styles from './ComponentsPage.scss'

interface ComponentItem {
  title: string
  href: string
  description: string
  keywords: string
  preview: JSXElement
}

interface ComponentGroup {
  title: string
  items: ComponentItem[]
}

export default function ComponentsPage () {
  const search = new Slot(() => '')

  const groups: ComponentGroup[] = [
    {
      title: 'Typography',
      items: [
        {
          title: 'Typography',
          href: '/ui/typography',
          description: 'Styles headings, paragraphs, lists and other content.',
          keywords: 'article text content heading paragraph style',
          preview: (
            <Typography class={styles.typographyPreview}>
              <h3>Heading</h3>
              <p>The quick brown fox jumps over the lazy dog.</p>
            </Typography>
          ),
        },
        {
          title: 'Markdown',
          href: '/ui/markdown',
          description: 'Renders Markdown as reactive HTML.',
          keywords: 'text markdown md rich content',
          preview: (
            <div class={styles.markdownPreview}>
              <Markdown text={'**Bold**\n\n_Italic_ and `code`'} />
            </div>
          ),
        },
        {
          title: 'Text',
          href: '/ui/text',
          description: 'Controls font size, weight, color and wrapping.',
          keywords: 'font size weight color wrap span inline',
          preview: (
            <Flex wrap gap={4} align='baseline'>
              <Text color='dim'>Dim</Text>
              <Text color='muted'>Muted</Text>
              <Text color='text'>Text</Text>
            </Flex>
          ),
        },
        {
          title: 'Eyebrow',
          href: '/ui/eyebrow',
          description: 'Adds a small uppercase label above a heading or section.',
          keywords: 'label kicker overline uppercase caption heading',
          preview: (
            <Flex vertical gap={2} align='center'>
              <Eyebrow>Eyebrow</Eyebrow>
            </Flex>
          ),
        },
        {
          title: 'Title',
          href: '/ui/title',
          description: 'Renders a heading and keeps the document title in sync.',
          keywords: 'heading h1 h2 h3 title document page',
          preview: (
            <Flex vertical gap={2}>
              <Title depth={2}>Heading</Title>
              <Title depth={6}>Subheading</Title>
            </Flex>
          ),
        },
        {
          title: 'Description',
          href: '/ui/description',
          description: 'Adds secondary text under a field, card or section.',
          keywords: 'caption hint helper muted text description',
          preview: (
            <Description>Supporting text for a field or section.</Description>
          ),
        },
      ],
    },
    {
      title: 'Layout',
      items: [
        {
          title: 'Flex',
          href: '/ui/flex',
          description: 'Arranges elements in a flexible row or column.',
          keywords: 'layout flexbox row column gap align justify',
          preview: (
            <Flex vertical gap={6} flex>
              <Flex gap={6} justify='stretch'>
                <Box as={Flex} view='dashed' flex />
                <Box as={Flex} view='dashed' flex />
              </Flex>
              <Flex gap={6} justify='stretch'>
                <Box as={Flex} view='dashed' flex />
                <Box as={Flex} view='dashed' flex />
                <Box as={Flex} view='dashed' flex />
              </Flex>
            </Flex>
          ),
        },
        {
          title: 'Box',
          href: '/ui/box',
          description: 'A flexible container with colors, views and sizes.',
          keywords: 'container block card color view size square circle',
          preview: (
            <Flex gap={6} align='center'>
              <Box view='filled' />
              <Box view='soft' />
              <Box view='dashed' />
            </Flex>
          ),
        },
        {
          title: 'Divider',
          href: '/ui/divider',
          description: 'Separates groups of content with a line.',
          keywords: 'separator line hr',
          preview: (
            <Flex vertical gap={10} flex>
              <Flex gap={10}>
                <Box as={Flex} view='dashed' flex />
                <Divider vertical />
                <Box as={Flex} view='dashed' flex />
              </Flex>
              <Divider />
              <Box as={Flex} view='dashed' size='s' flex />
            </Flex>
          ),
        },
        {
          title: 'Scrollbar',
          href: '/ui/scrollbar',
          description: 'Adds a styled scrollbar to overflowing areas.',
          keywords: 'scroll overflow list container',
          preview: (
            <Scrollbar as={Flex} vertical gap={4} style={{ height: '72px', width: '140px' }}>
              {['Apple', 'Banana', 'Cherry', 'Dragon fruit', 'Elderberry'].map(fruit => (
                <div class={styles.scrollItem}>{fruit}</div>
              ))}
            </Scrollbar>
          ),
        },
        {
          title: 'Card',
          href: '/ui/card',
          description: 'Groups content into a preview and a body.',
          keywords: 'card surface preview title description container',
          preview: (
            <Card size='s' width={130}>
              <Body as={Flex} vertical>
                <CardTitle>Card</CardTitle>
                <Description>Preview and body</Description>
              </Body>
            </Card>
          ),
        },
        {
          title: 'Details',
          href: '/ui/details',
          description: 'Shows and hides additional content on demand.',
          keywords: 'disclosure collapse expand summary toggle open',
          preview: (
            <Details summary='Details' opened style={{ width: '140px' }}>
              <Text size='s' color='muted'>Hidden content</Text>
            </Details>
          ),
        },
        {
          title: 'Table',
          href: '/ui/table',
          description: 'Displays tabular data with columns, rows and custom cell renderers.',
          keywords: 'table grid data rows columns cells header',
          preview: (
            <Table
              columns={['Name', 'Role']}
              rows={[{ Name: 'Alice', Role: 'Admin' }]}
              style={{ width: '150px' }}
            />
          ),
        },
        {
          title: 'TableRow',
          href: '/ui/table-row',
          description: 'Renders a row of a table on the native tr element.',
          keywords: 'table row tr cells layout',
          preview: (
            <table style={{ width: '150px' }}>
              <tbody>
                <TableRow>
                  <TableCell>Alice</TableCell>
                  <TableCell>Admin</TableCell>
                </TableRow>
              </tbody>
            </table>
          ),
        },
        {
          title: 'TableCell',
          href: '/ui/table-cell',
          description: 'Renders a body cell of a table on the native td element.',
          keywords: 'table cell td data body',
          preview: (
            <table style={{ width: '150px' }}>
              <thead>
                <TableRow>
                  <TableHeaderCell>Name</TableHeaderCell>
                  <TableHeaderCell>Role</TableHeaderCell>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                  <TableCell>Alice</TableCell>
                  <TableCell>Admin</TableCell>
                </TableRow>
              </tbody>
            </table>
          ),
        },
        {
          title: 'TableHeaderCell',
          href: '/ui/table-header-cell',
          description: 'Renders a header cell of a table on the native th element.',
          keywords: 'table header cell th title column',
          preview: (
            <table style={{ width: '150px' }}>
              <thead>
                <TableRow>
                  <TableHeaderCell>Name</TableHeaderCell>
                  <TableHeaderCell>Role</TableHeaderCell>
                </TableRow>
              </thead>
              <tbody>
                <TableRow>
                  <TableCell>Alice</TableCell>
                  <TableCell>Admin</TableCell>
                </TableRow>
              </tbody>
            </table>
          ),
        },
      ],
    },
    {
      title: 'Inline',
      items: [
        {
          title: 'Code',
          href: '/ui/code',
          description: 'Highlights a small piece of code in text.',
          keywords: 'code snippet inline monospace',
          preview: (
            <Flex gap={8} align='center'>
              <Code>rundom</Code>
              <Code>npm i</Code>
            </Flex>
          ),
        },
        {
          title: 'Link',
          href: '/ui/link',
          description: 'Navigates between pages of the application.',
          keywords: 'anchor href navigation route url',
          preview: (
            <Text color='primary' decoration='underline'>
              Open the page
            </Text>
          ),
        },
      ],
    },
    {
      title: 'Controls',
      items: [
        {
          title: 'Button',
          href: '/ui/button',
          description: 'Triggers an action, submits a form or follows a link.',
          keywords: 'action click submit form cta',
          preview: (
            <Flex gap={6} align='center' wrap>
              <Button size='s' view='filled' color='accent'>Save</Button>
              <Button size='s' view='soft'>Cancel</Button>
            </Flex>
          ),
        },
        {
          title: 'Field',
          href: '/ui/field',
          description: 'Wraps content with an optional label, icon and actions.',
          keywords: 'field input label form before after icon',
          preview: (
            <Field style={{ width: '150px' }}>
              Jane Doe
            </Field>
          ),
        },
        {
          title: 'Input',
          href: '/ui/input',
          description: 'Edits a text value with a clear button and debouncing.',
          keywords: 'input text form value placeholder clear search',
          preview: (
            <Input value='Search...' size='s' style={{ width: '150px' }} />
          ),
        },
        {
          title: 'Textarea',
          href: '/ui/textarea',
          description: 'Edits multiple lines of text with resizing and debouncing.',
          keywords: 'textarea multiline text form value placeholder resize clear',
          preview: (
            <Textarea
              value='Multiline text'
              size='s'
              style={{ width: '150px', height: '60px' }}
            />
          ),
        },
        {
          title: 'Select',
          href: '/ui/select',
          description: 'Picks an option from a searchable dropdown list.',
          keywords: 'select combobox search filter options dropdown picker form',
          preview: (
            <Select
              values={['Apple', 'Banana', 'Cherry']}
              selected='Apple'
              size='s'
              style={{ width: '150px' }}
            />
          ),
        },
        {
          title: 'CheckBox',
          href: '/ui/check-box',
          description: 'Selects one or several independent options.',
          keywords: 'checkbox boolean toggle multiple options form',
          preview: (
            <Flex gap={8} align='center'>
              <CheckBox />
              <CheckBox checked />
              <CheckBox checked={null} />
            </Flex>
          ),
        },
        {
          title: 'RadioBox',
          href: '/ui/radio-box',
          description: 'Selects a single option from a group.',
          keywords: 'radio single choice option form',
          preview: (
            <Flex gap={8} align='center'>
              <RadioBox />
              <RadioBox checked />
            </Flex>
          ),
        },
        {
          title: 'Toggle',
          href: '/ui/toggle',
          description: 'Turns a single option on or off.',
          keywords: 'toggle switch boolean on off setting',
          preview: (
            <Flex gap={8} align='center'>
              <Toggle />
              <Toggle checked />
            </Flex>
          ),
        },
        {
          title: 'Options',
          href: '/ui/options',
          description: 'Shows a virtualized list of selectable options with sticky groups.',
          keywords: 'select list option group menu multiple single dropdown',
          preview: (
            <Options
              values={['Apple', 'Banana', 'Cherry']}
              selected='Apple'
              size='s'
              style={{ height: '86px', width: '140px' }}
            />
          ),
        },
        {
          title: 'Option',
          href: '/ui/option',
          description: 'Renders a single selectable row for a list or menu.',
          keywords: 'option row select list menu choice',
          preview: (
            <Flex vertical gap={3} style={{ width: '150px' }}>
              <Option children='Apple' selected size='s' />
              <Option children='Banana' size='s' />
            </Flex>
          ),
        },
      ],
    },
    {
      title: 'Popups',
      items: [
        {
          title: 'Popover',
          href: '/ui/popover',
          description: 'Shows a card with extra content next to a target.',
          keywords: 'popover tooltip hint card overlay floating',
          preview: (
            <Flex vertical gap={4} align='center'>
              <Box view='soft' size='s'>
                <Text size='xs'>Popover</Text>
              </Box>
              <Box view='filled' color='primary' style={{ width: '28px', height: '4px' }} />
              <Box view='dashed' size='s'>
                <Text size='xs'>Target</Text>
              </Box>
            </Flex>
          ),
        },
        {
          title: 'Dropdown',
          href: '/ui/dropdown',
          description: 'Shows a selectable list of options next to a trigger.',
          keywords: 'dropdown select menu list choices options picker',
          preview: (
            <Card as={Flex} vertical size='s' padding={4} width={140}>
              <Options
                values={['Apple', 'Banana', 'Cherry']}
                selected='Apple'
                size='s'
              />
            </Card>
          ),
        },
        {
          title: 'Message',
          href: '/ui/message',
          description: 'Shows a temporary notification with a semantic color.',
          keywords: 'message notification toast alert success error warning',
          preview: (
            <Flex vertical gap={4} align='start'>
              <Box view='filled' color='success' style={{ padding: '2px 8px', 'border-radius': '999px' }}>
                <Text size='xs'>Saved</Text>
              </Box>
              <Box view='filled' color='danger' style={{ padding: '2px 8px', 'border-radius': '999px' }}>
                <Text size='xs'>Failed</Text>
              </Box>
            </Flex>
          ),
        },
      ],
    },
    {
      title: 'Feedback',
      items: [
        {
          title: 'Arrow',
          href: '/ui/arrow',
          description: 'Directional arrow drawn with CSS.',
          keywords: 'arrow direction chevron pointer',
          preview: (
            <Flex gap={8} align='center'>
              <Arrow />
              <Arrow direction='top' />
              <Arrow direction='right' />
              <Arrow direction='left' />
            </Flex>
          ),
        },
        {
          title: 'Spin',
          href: '/ui/spin',
          description: 'Shows that content is loading.',
          keywords: 'loading spinner progress wait indicator',
          preview: (
            <Flex gap={10} align='center'>
              <Spin />
              <Spin size={32} />
            </Flex>
          ),
        },
      ],
    },
    {
      title: 'Development',
      items: [
        {
          title: 'Devtools',
          href: '/ui/devtools',
          description: 'Inspects hubs, slots and their dependencies.',
          keywords: 'devtools debug inspect hub slot performance',
          preview: (
            <Flex align='center' justify='center' style={{ height: '100%' }}>
              <TerminalIcon size={32} />
            </Flex>
          ),
        },
      ],
    },
  ]

  const filteredGroups = new Slot(function filteredGroups () {
    const query = search.value.trim().toLowerCase()

    if (!query) return groups

    return groups.reduce<ComponentGroup[]>((result, group) => {
      const items = group.items.filter(item => {
        return `${item.title} ${item.description} ${item.keywords}`.toLowerCase().includes(query)
      })

      if (items.length) {
        result.push({ ...group, items })
      }

      return result
    }, [])
  })

  const isEmpty = new Slot(() => !filteredGroups.value.length)

  return (
    <Page>
      <Typography>
        <Title title='Rundom UI | Components'>Components</Title>
        <p>
          Explore the components of Rundom UI. Use the search to quickly find the building block you need.
        </p>
      </Typography>
      <Flex reverse vertical gap={16}>
        <Flex vertical gap={16}>
          <For of={filteredGroups} key='title'>
            {group => (
              <Flex vertical gap={8}>
                <Title depth={2}>
                  {() => group.value.title}
                </Title>
                <div class={styles.grid}>
                  <For of={() => group.value.items} key='href'>
                    {item => (
                      <Card
                        as={Link}
                        clickable
                        href={() => item.value.href}
                      >
                        <Preview height={140}>{() => item.value.preview}</Preview>
                        <Body as={Flex} vertical>
                          <CardTitle>{() => item.value.title}</CardTitle>
                          <Description>{() => item.value.description}</Description>
                        </Body>
                      </Card>
                    )}
                  </For>
                </div>
              </Flex>
            )}
          </For>
          <Show when={isEmpty}>
            <div class={styles.empty}>No components found</div>
          </Show>
        </Flex>
        <StickySearch size='l' value={search} placeholder='Search components' />
      </Flex>
    </Page>
  )
}
