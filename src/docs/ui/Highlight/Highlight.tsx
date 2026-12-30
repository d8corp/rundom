import { classes } from 'html-classes'
import Prism from 'prismjs'
import { Slot } from 'rune-hub'

import type { DynamicType } from '../../../components'
import { Show } from '../../../components'
import { message } from '../../../helpers'
import { useEffect } from '../../../hooks'
import type { JSXElement, ObservableProp } from '../../../types'
import type { FlexProps, IconProps } from '../../../ui'
import { Button, CheckIcon, CopyIcon, Flex, HtmlIcon, JsonIcon, Markdown, TerminalIcon, TypeScriptIcon, Typography } from '../../../ui'
import { injectAll, Ref, use, viewTransition } from '../../../utils'
import $styles from './Highlight.module.scss'

export type HighlightExamples = Record<string, JSXElement>

const icons: Record<string, (props: IconProps) => JSXElement> = {
  ts: TypeScriptIcon,
  tsx: TypeScriptIcon,
  shell: TerminalIcon,
  bash: TerminalIcon,
  html: HtmlIcon,
  json: JsonIcon,
}

export interface HighlightBlock {
  code: string
  lang: string
  title?: string
}

const getExampleKey = (lang: string) => lang.startsWith(':') ? lang.slice(1) : ''

export type HighlightProps<T extends DynamicType = 'div'> = FlexProps<T> & {
  blocks: HighlightBlock[]
  examples?: HighlightExamples
}

export function Highlight<T extends DynamicType = 'div'> ({
  blocks,
  examples,
  class: className,
  ...props
}: HighlightProps<T>) {
  const ref = new Ref<HTMLPreElement>()
  const copied = new Slot(function copied () { return false })
  const example = new Slot(function example () { return '' })
  const tab = new Slot(function highlightTab () { return 0 })
  const code = new Slot(function highlightCode () { return blocks[tab.value].code.trim() })
  let copyTimer: any

  const root = injectAll([$styles.root, className], classes)
  const hasTabs = blocks.length > 1

  const copy = (codeText: ObservableProp<string>) => () => {
    navigator.clipboard.writeText(use(codeText))

    viewTransition(() => {
      copied.value = true
      message('Copied to clipboard')
    })

    clearTimeout(copyTimer)

    copyTimer = setTimeout(() => {
      copied.value = false
    }, 1000)
  }

  const IconCopy = (props: IconProps) => () => {
    return copied.value ? <CheckIcon {...props} /> : <CopyIcon {...props} />
  }

  const Icon = ({ lang }: { lang: string }) => {
    const LangIcon = getExampleKey(lang) ? undefined : icons[lang]

    return LangIcon && <LangIcon />
  }

  const Content = () => {
    useEffect(() => {
      return new Slot(function renderPrisma () {
        if (!ref.value) return

        const text = code.value
        const { lang } = blocks[tab.value]
        const key = getExampleKey(lang)

        if (key) {
          const found = Boolean(examples?.[key])

          example.set(found ? key : '')
          ref.value.textContent = found ? '' : text || `Unknown example: ${key}`

          return
        }

        example.set('')

        if (lang in Prism.languages) {
          ref.value.innerHTML = Prism.highlight(text, Prism.languages[lang], lang)
        } else {
          ref.value.textContent = text
        }
      }).on()
    })

    return (
      <>
        <Flex vertical class={$styles.header}>
          <Flex padding={[12, 16]} class={$styles.title} gap={hasTabs ? 12 : 8} align='center'>
            {hasTabs
              ? (
                <Flex flex class={$styles.tabs}>
                  {blocks.map(({ title, lang }, index) => (
                    <span
                      class={() => classes([$styles.tab, index === tab.value && $styles.selected])}
                      onclick={() => tab.set(index)}
                    >
                      <Icon lang={lang} />
                      <span class={$styles.tabText}>{title || (getExampleKey(lang) ? 'View' : lang)}</span>
                    </span>
                  ))}
                </Flex>
                )
              : (
                <>
                  <Icon lang={blocks[0].lang} />
                  <Typography class={$styles.titleText} flex>
                    <Markdown text={blocks[0].title} />
                  </Typography>
                </>
                )}
            <Show when={() => !getExampleKey(blocks[tab.value].lang)}>
              <Button square view='ghost' size='s' onclick={copy(code)}>
                <IconCopy size={12} />
              </Button>
            </Show>
          </Flex>
        </Flex>
        <div class={$styles.code}>
          {() => examples?.[example.value]}
          <pre class={() => `language-${blocks[tab.value].lang}`} ref={ref} />
        </div>
      </>
    )
  }

  return (
    <Flex<T> vertical {...(props as any)} class={root}>
      <Content />
    </Flex>
  )
}
