import { classes } from 'html-classes'
import { get, set, slot } from 'rune-hub'

import { message } from '../../../../helpers'
import type { FlexProps } from '../../../../ui'
import {
  Body,
  Box,
  Button,
  Card,
  CardTitle,
  CheckBox,
  CheckIcon,
  Code,
  CopyIcon,
  Description,
  Divider,
  Eyebrow,
  Flex,
  Header,
  Input, Link,
  MoonIcon,
  Preview,
  RadioBox,
  SearchIcon,
  SunIcon,
  TerminalIcon,
  Text,
  Title,
  TypeScriptIcon,
  Typography,
} from '../../../../ui'
import { Meta, Page } from '../../../ui'
import styles from './UIPage.scss'

type UIColor = 'primary' | 'accent' | 'neutral' | 'info' | 'success' | 'warning' | 'danger'
type UIView = 'filled' | 'soft' | 'surface' | 'dashed' | 'ghost'
type UISize = 's' | 'm' | 'l'

interface StatProps {
  link: string
  value: string
  label: string
}

const colorOptions: UIColor[] = ['primary', 'accent', 'neutral', 'info', 'success', 'warning', 'danger']
const viewOptions: UIView[] = ['filled', 'soft', 'surface', 'dashed', 'ghost']
const sizeOptions: UISize[] = ['s', 'm', 'l']

const color = (): UIColor => 'accent'
const view = (): UIView => 'filled'
const size = (): UISize => 'l'
const circle = () => false
const disabled = () => false
const kickerStyle = { 'margin-bottom': '10px' }

export default function UIPage () {
  const copyInstall = () => {
    navigator.clipboard.writeText('npx init rundom my-app')
    message('Copied to clipboard')
  }

  const Stat = ({ link, value, label }: StatProps) => (
    <Flex as={Link} href={link} vertical align='center' gap={2} class={styles.stat}>
      <span class={styles.statValue}>{value}</span>
      <Eyebrow color='dim' size='xxs'>{label}</Eyebrow>
    </Flex>
  )

  return (
    <Page>
      <section class={styles.hero}>
        <div class={styles.heroInner}>
          <Flex vertical gap={12} class={styles.heroText}>
            <Typography>
              <Title title='Rundom UI'>
                Rundom UI
              </Title>
              <p class={styles.lead}>
                A component kit built into Rundom.
                Reactive props, surface is themeable, and updates touch only the DOM that changed.
              </p>
            </Typography>
            <Flex gap={12} wrap class={styles.heroButtons}>
              <Button as={Link} href='/ui/introduction' size='l' view='filled' color='accent'>
                Start building
              </Button>
              <Button as={Link} href='/ui/components' size='l' view='soft'>
                Browse components
              </Button>
            </Flex>
            <Flex gap={18} wrap class={styles.meta}>
              <Meta><CheckIcon />Signal-first</Meta>
              <Meta><SunIcon />Your theme tokens</Meta>
              <Meta><TypeScriptIcon />TypeScript</Meta>
            </Flex>
          </Flex>
          <div class={styles.stage}>
            <div class={styles.stageHalo} aria-hidden='true' />
            <div class={`${styles.floatChip} ${styles.floatChipTop}`}>
              <SunIcon size={14} />
              <span>Light and Dark</span>
            </div>
            <div class={`${styles.floatChip} ${styles.floatChipBottom}`}>
              <TerminalIcon size={14} />
              <span>0 VDOM</span>
            </div>
            <Card as={Flex} vertical class={styles.window}>
              <Header>
                <Flex gap={6} align='center'>
                  <Box color='danger' view='filled' circle level='dot' />
                  <Box color='warning' view='filled' circle level='dot' />
                  <Box color='success' view='filled' circle level='dot' />
                </Flex>
                <Flex flex justify='center'>ui-kit.tsx</Flex>
                <MoonIcon size={13} />
              </Header>
              <Body as={Flex} vertical gap={14}>
                <Flex justify='space-between' align='center' gap={12}>
                  <div>
                    <Eyebrow size='xxs' color='dim'>Playground</Eyebrow>
                    <div class={styles.windowTitle}>New project</div>
                  </div>
                  <Button size='s' view='filled' color='accent'>
                    Create
                  </Button>
                </Flex>
                <Input size='s' placeholder='Project name' before={<SearchIcon />} />
                <Flex gap={16} wrap>
                  <Flex as='label' align='center' gap={6}>
                    <CheckBox />
                    <Text size='xs'>Private</Text>
                  </Flex>
                  <Flex as='label' align='center' gap={6}>
                    <RadioBox name='visibility' value='workspace' />
                    <Text size='xs'>Workspace</Text>
                  </Flex>
                  <Flex as='label' align='center' gap={6}>
                    <RadioBox name='visibility' value='members' />
                    <Text size='xs'>Members only</Text>
                  </Flex>
                  <Flex as='label' align='center' gap={6}>
                    <RadioBox name='visibility' value='link' />
                    <Text size='xs'>By link</Text>
                  </Flex>
                </Flex>
                <Divider />
                <Flex justify='space-between' align='center'>
                  <Flex gap={6}>
                    <Button size='s' square view='soft' aria-label='Search'>
                      <SearchIcon size={13} />
                    </Button>
                    <Button size='s' square view='soft' aria-label='Light theme'>
                      <SunIcon size={13} />
                    </Button>
                    <Button size='s' square view='soft' aria-label='Dark theme'>
                      <MoonIcon size={13} />
                    </Button>
                  </Flex>
                  <Text size='xxs' weight='600' color='dim'>NO VDOM</Text>
                </Flex>
              </Body>
            </Card>
          </div>
        </div>
      </section>

      <section class={styles.stats}>
        <div class={styles.statsInner}>
          <Stat link='/ui/components' label='Components' value='20+' />
          <Stat link='/ui/icons' label='Icons' value='17' />
          <Stat link='/ui/widgets' label='Widget' value='1' />
          <Stat link='/ui/utils' label='Utils' value='1' />
        </div>
      </section>

      <section class={styles.section}>
        <div class={`${styles.sectionHead} ${styles.reveal}`}>
          <Eyebrow style={kickerStyle}>Component atlas</Eyebrow>
          <h2 class={styles.sectionTitle}>Small pieces. Serious range.</h2>
          <p class={styles.sectionLead}>
            Compose full interfaces from focused building blocks. Every component follows the same reactive model and shares the same design tokens.
          </p>
        </div>
        <Flex class={styles.atlas}>
          <Card
            as={(props: FlexProps<typeof Link>) => <Flex {...props} as={Link} />}
            href='/ui/button'
            size='l'
            vertical
            gap={6}
            class={`${styles.atlasCard} ${styles.atlasControls}`}
          >
            <Preview class={styles.atlasPreview}>
              <Flex vertical gap={10} class={styles.previewStack}>
                <Flex gap={6} wrap>
                  <Button size='s' view='filled' color='accent'>Create</Button>
                  <Button size='s' view='soft'>Cancel</Button>
                </Flex>
                <Flex gap={8} align='center'>
                  <Input style={{ flex: '1' }} size='s' placeholder='Search' before={<SearchIcon />} />
                  <CheckBox checked />
                  <RadioBox checked />
                </Flex>
              </Flex>
            </Preview>
            <Body as={Flex} vertical class={styles.atlasInfo}>
              <CardTitle as={Flex} class={styles.atlasTitle} justify='space-between' align='center'>
                Controls
              </CardTitle>
              <Description>
                Buttons, inputs, and choices that respond instantly to user intent.
              </Description>
              <Flex wrap gap={6} padding={[4, 0, 0, 0]}>
                <span class={styles.atlasTag}>Button</span>
                <span class={styles.atlasTag}>Input</span>
                <span class={styles.atlasTag}>CheckBox</span>
                <span class={styles.atlasTag}>RadioBox</span>
              </Flex>
            </Body>
          </Card>

          <Card
            as={(props: FlexProps<typeof Link>) => <Flex {...props} as={Link} />}
            href='/ui/flex'
            size='l'
            vertical
            class={`${styles.atlasCard} ${styles.atlasLayout}`}
          >
            <Preview class={styles.atlasPreview}>
              <Flex gap={8} class={styles.layoutPreview}>
                <Flex vertical gap={8} flex>
                  <div class={styles.layoutBar} />
                  <div class={styles.layoutBar} />
                  <div class={styles.layoutBar} />
                </Flex>
                <div class={styles.layoutPanel} />
              </Flex>
            </Preview>
            <Body as={Flex} vertical class={styles.atlasInfo}>
              <CardTitle as={Flex} class={styles.atlasTitle} justify='space-between' align='center'>
                Layout
              </CardTitle>
              <Description>
                Flexible primitives for arranging content without fighting the browser.
              </Description>
              <Flex wrap gap={6} padding={[4, 0, 0, 0]}>
                <span class={styles.atlasTag}>Flex</span>
                <span class={styles.atlasTag}>Box</span>
                <span class={styles.atlasTag}>Divider</span>
              </Flex>
            </Body>
          </Card>

          <Card
            as={(props: FlexProps<typeof Link>) => <Flex {...props} as={Link} />}
            href='/ui/typography'
            size='l'
            vertical
            class={`${styles.atlasCard} ${styles.atlasTypography}`}
          >
            <Preview class={styles.atlasPreview}>
              <Typography class={styles.typePreview}>
                <h3>Type that reads</h3>
                <p>A quiet rhythm for loud ideas.</p>
              </Typography>
            </Preview>
            <Body as={Flex} vertical class={styles.atlasInfo}>
              <CardTitle as={Flex} class={styles.atlasTitle} justify='space-between' align='center'>
                Typography
              </CardTitle>
              <Description>
                Headings, paragraphs, and rich content with consistent spacing.
              </Description>
              <Flex wrap gap={6} padding={[4, 0, 0, 0]}>
                <span class={styles.atlasTag}>Typography</span>
                <span class={styles.atlasTag}>Text</span>
                <span class={styles.atlasTag}>Markdown</span>
              </Flex>
            </Body>
          </Card>

          <Card
            as={(props: FlexProps<typeof Link>) => <Flex {...props} as={Link} />}
            href='/ui/icons'
            size='l'
            vertical
            class={`${styles.atlasCard} ${styles.atlasIcons}`}
          >
            <Preview class={styles.atlasPreview}>
              <Flex gap={10} wrap justify='center' class={styles.iconRow}>
                <span class={styles.iconTile}><SearchIcon size={20} /></span>
                <span class={styles.iconTile}><SunIcon size={20} /></span>
                <span class={styles.iconTile}><MoonIcon size={20} /></span>
                <span class={styles.iconTile}><CopyIcon size={20} /></span>
                <span class={styles.iconTile}><CheckIcon size={20} /></span>
                <span class={styles.iconTile}><TerminalIcon size={20} /></span>
              </Flex>
            </Preview>
            <Body as={Flex} vertical class={styles.atlasInfo}>
              <CardTitle as={Flex} class={styles.atlasTitle} justify='space-between' align='center'>
                Icons
              </CardTitle>
              <Description>
                A compact stroke set that inherits color and scales with your text.
              </Description>
              <Flex wrap gap={6} padding={[4, 0, 0, 0]}>
                <span class={styles.atlasTag}>17 icons</span>
                <span class={styles.atlasTag}>BaseIcon</span>
                <span class={styles.atlasTag}>Reactive size</span>
              </Flex>
            </Body>
          </Card>

          <Card
            as={(props: FlexProps<typeof Link>) => <Flex {...props} as={Link} />}
            href='/ui/box'
            size='l'
            vertical
            class={`${styles.atlasCard} ${styles.atlasSurfaces}`}
          >
            <Preview class={styles.atlasPreview}>
              <Flex gap={10} align='center'>
                <Box view='filled' color='accent' level='container' size='l' circle>
                  <SunIcon size={20} />
                </Box>
                <Box view='soft' color='primary' level='container' size='l' circle>
                  <MoonIcon size={20} />
                </Box>
                <Box view='dashed' color='success' level='container' size='l' circle>
                  <SearchIcon size={20} />
                </Box>
                <Box view='ghost' color='warning' level='container' size='l' circle>
                  <TerminalIcon size={20} />
                </Box>
              </Flex>
            </Preview>
            <Body as={Flex} vertical class={styles.atlasInfo}>
              <CardTitle as={Flex} class={styles.atlasTitle} justify='space-between' align='center'>
                Surfaces
              </CardTitle>
              <Description>
                Color, borders, and depth drawn from one set of theme tokens.
              </Description>
              <Flex wrap gap={6} padding={[4, 0, 0, 0]}>
                <span class={styles.atlasTag}>Box</span>
                <span class={styles.atlasTag}>Card</span>
                <span class={styles.atlasTag}>Theme</span>
              </Flex>
            </Body>
          </Card>

          <Card
            as={(props: FlexProps<typeof Link>) => <Flex {...props} as={Link} />}
            href='/ui/markdown'
            size='l'
            vertical
            class={`${styles.atlasCard} ${styles.atlasContent}`}
          >
            <Preview class={styles.atlasPreview}>
              <Flex vertical gap={10} align='flex-start' class={styles.contentPreview}>
                <Code>npm i rundom</Code>
                <Typography>
                  <p><strong>Reactive</strong> content with <em>Markdown</em>.</p>
                </Typography>
              </Flex>
            </Preview>
            <Body as={Flex} vertical class={styles.atlasInfo}>
              <CardTitle as={Flex} class={styles.atlasTitle} justify='space-between' align='center'>
                Content
              </CardTitle>
              <Description>
                Code, Markdown, and inline details for documentation-grade UI.
              </Description>
              <Flex wrap gap={6} padding={[4, 0, 0, 0]}>
                <span class={styles.atlasTag}>Code</span>
                <span class={styles.atlasTag}>Markdown</span>
                <span class={styles.atlasTag}>Link</span>
              </Flex>
            </Body>
          </Card>
        </Flex>
      </section>

      <section class={styles.liveSection}>
        <div class={styles.liveInner}>
          <div class={`${styles.liveCopy} ${styles.reveal}`}>
            <Eyebrow style={kickerStyle}>Live playground</Eyebrow>
            <h2 class={styles.sectionTitle}>Every prop is a signal.</h2>
            <p class={styles.sectionLead}>
              Change a control and watch the preview update at the source. No virtual DOM, no re-render pass — just the node that changed.
            </p>
            <Flex vertical gap={12} class={styles.checkList}>
              <span class={styles.checkItem}>
                <span class={styles.checkIcon}><CheckIcon size={11} /></span>
                Reactive props, zero wiring
              </span>
              <span class={styles.checkItem}>
                <span class={styles.checkIcon}><CheckIcon size={11} /></span>
                Themes switch with CSS variables
              </span>
              <span class={styles.checkItem}>
                <span class={styles.checkIcon}><CheckIcon size={11} /></span>
                Keyboard and focus states included
              </span>
            </Flex>
          </div>

          <Card as={Flex} vertical size='l' class={styles.playground}>
            <Header as={Flex} justify='space-between' align='center' class={styles.playgroundHead}>
              <Flex align='center' gap={8}>
                <Box color='success' level='dot' size='s' view='filled' circle data-live />
                <Text size='xxs' weight='700' color='dim'>LIVE PREVIEW</Text>
              </Flex>
              <Text size='xxs' weight='600' color='dim'>@rundom/ui</Text>
            </Header>

            <Flex align='center' justify='center' class={styles.previewCanvas}>
              <div class={styles.previewHalo} aria-hidden='true' />
              <div class={styles.previewButton}>
                <Button
                  color={slot(color)}
                  view={slot(view)}
                  size={slot(size)}
                  circle={slot(circle)}
                  disabled={slot(disabled)}
                  onclick={() => message('Hello from Rundom UI')}
                >
                  Build something
                </Button>
              </div>
            </Flex>

            <div class={styles.codeStrip}>
              <Code class={styles.configCode}>
                {() => `<Button color="${get(color)}" view="${get(view)}" size="${get(size)}"${get(circle) ? ' circle' : ''}${get(disabled) ? ' disabled' : ''} />`}
              </Code>
            </div>

            <Body as={Flex} vertical>
              <div class={styles.controlRow}>
                <Text size='xxs' weight='700' color='dim' class={styles.controlLabel}>COLOR</Text>
                <Flex gap={6} wrap flex>
                  {colorOptions.map(option => (
                    <Button
                      size='s'
                      color={option}
                      view={() => get(color) === option ? 'filled' : 'soft'}
                      onclick={() => set(color, option)}
                    >
                      {option}
                    </Button>
                  ))}
                </Flex>
              </div>
              <div class={styles.controlRow}>
                <Text size='xxs' weight='700' color='dim' class={styles.controlLabel}>VIEW</Text>
                <Flex gap={6} wrap flex>
                  {viewOptions.map(option => (
                    <Button
                      size='s'
                      color={() => get(view) === option ? 'primary' : 'neutral'}
                      view={() => get(view) === option ? 'filled' : 'soft'}
                      onclick={() => set(view, option)}
                    >
                      {option}
                    </Button>
                  ))}
                </Flex>
              </div>
              <div class={styles.controlRow}>
                <Text size='xxs' weight='700' color='dim' class={styles.controlLabel}>SIZE</Text>
                <Flex gap={6} wrap flex>
                  {sizeOptions.map(option => (
                    <Button
                      size='s'
                      color={() => get(size) === option ? 'primary' : 'neutral'}
                      view={() => get(size) === option ? 'filled' : 'soft'}
                      onclick={() => set(size, option)}
                    >
                      {option.toUpperCase()}
                    </Button>
                  ))}
                </Flex>
              </div>
              <Flex gap={18} wrap align='center' class={styles.toggles}>
                <Flex as='label' align='center' gap={6}>
                  <CheckBox checked={slot(circle)} />
                  <Text size='s'>Circle</Text>
                </Flex>
                <Flex as='label' align='center' gap={6}>
                  <CheckBox checked={slot(disabled)} />
                  <Text size='s'>Disabled</Text>
                </Flex>
              </Flex>
            </Body>
          </Card>
        </div>
      </section>

      <section class={styles.ctaSection}>
        <Card as={Flex} vertical size='l' class={classes([styles.cta, styles.reveal])}>
          <div class={styles.ctaGlow} aria-hidden='true' />
          <Eyebrow style={kickerStyle}>Ready when you are</Eyebrow>
          <h2 class={styles.ctaTitle}>Build the next screen with Rundom UI.</h2>
          <p class={styles.ctaText}>
            Start with the introduction, then jump into the component reference or copy the install command and go.
          </p>
          <Flex gap={12} wrap justify='center' class={styles.ctaActions}>
            <Button as={Link} href='/ui/introduction' size='l' view='filled' color='accent'>
              Get Started
            </Button>
            <Button as={Link} href='/ui/icons' size='l' view='soft'>
              Explore icons
            </Button>
          </Flex>
          <Flex align='center' gap={6} class={styles.install}>
            <Code class={styles.installCode}>npx init rundom my-app</Code>
            <Button
              size='s'
              square
              circle
              view='ghost'
              title='Copy install command'
              aria-label='Copy install command'
              onclick={copyInstall}
            >
              <CopyIcon size={14} />
            </Button>
          </Flex>
        </Card>
      </section>
    </Page>
  )
}
