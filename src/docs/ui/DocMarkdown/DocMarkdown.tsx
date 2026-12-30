import { getAsideTimeline } from '@docs/state'
import { Title } from '@docs/ui'
import { slugify } from '@docs/utils'
import type { TxtCodeBlockNode, TxtHeaderNode, TxtNode } from '@textlint/ast-node-types'

import type { HighlightBlock, HighlightExamples } from '../Highlight/Highlight'
import { Highlight } from '../Highlight/Highlight'

import { JSXNode } from '../../../types'
import type { MarkdownProps } from '../../../ui'
import { Code, Divider, Markdown } from '../../../ui'

export interface DocMarkdownProps extends MarkdownProps {
  examples?: HighlightExamples
}

const toBlock = ({ value, lang, meta }: TxtCodeBlockNode): HighlightBlock => ({
  code: value,
  lang: lang || 'text',
  title: meta?.trim() || undefined,
})

const groupCodeBlocks = (nodes: TxtNode[]) => nodes.reduce<(TxtNode | TxtCodeBlockNode[])[]>((result, node) => {
  if (node.type !== 'CodeBlock') {
    result.push(node)

    return result
  }

  const last = result[result.length - 1]

  if (Array.isArray(last)) {
    last.push(node as TxtCodeBlockNode)
  } else {
    result.push([node as TxtCodeBlockNode])
  }

  return result
}, [])

export function DocMarkdown ({ text, map, ...props }: DocMarkdownProps) {
  if (!text) return

  return (
    <Markdown
      {...props}
      text={text}
      map={{
        Document: ({ children }, render) => {
          if (!children) return []

          const sections: any[] = []
          let currentSectionChildren: TxtNode[] = []
          let currentSectionId: string | undefined

          const renderNodes = (nodes: TxtNode[]) => groupCodeBlocks(nodes).map(node => (
            Array.isArray(node)
              ? new JSXNode(Highlight, { blocks: node.map(toBlock), examples: props.examples })
              : render(node as any, render)
          ))

          const pushCurrentSection = () => {
            if (currentSectionChildren.length > 0) {
              if (currentSectionId) {
                const timelineName = getAsideTimeline(currentSectionId)

                sections.push(
                  new JSXNode('section', {
                    style: { 'view-timeline': `${timelineName} block` },
                    children: renderNodes(currentSectionChildren),
                  }),
                )
              } else {
                sections.push(...renderNodes(currentSectionChildren))
              }
            }
          }

          children.forEach((node) => {
            if (node.type === 'Header' && (node as TxtHeaderNode).depth === 2) {
              pushCurrentSection()

              const headerText = (node as TxtHeaderNode).children
                ?.map((c: any) => c.value || '')
                .join('') || ''

              currentSectionId = slugify(headerText)
              currentSectionChildren = [node]
            } else {
              currentSectionChildren.push(node)
            }
          })

          pushCurrentSection()

          return sections
        },
        HorizontalRule: () => new JSXNode(Divider, {}),
        Header: ({ children, depth }, render) => {
          const jsxChildren = children?.map(child => render(child, render))
          const text = jsxChildren?.length === 1 && typeof jsxChildren[0] === 'string' ? jsxChildren[0] : undefined

          return new JSXNode(Title, { h: depth, title: text, children: text ? undefined : jsxChildren, link: depth < 3 })
        },
        Code: ({ value }) => new JSXNode(Code, {
          children: value,
        }),
        CodeBlock: (node) => new JSXNode(Highlight, {
          blocks: [toBlock(node)],
          examples: props.examples,
        }),
        ...map,
      }}
    />
  )
}
