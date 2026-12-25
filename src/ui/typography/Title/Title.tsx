import { classes } from 'html-classes'

import type { HTMLProps } from '../../../types'
import { addUiCSS, injectAll } from '../../../utils'

export type TitleDepth = 1 | 2 | 3 | 4 | 5 | 6

if (import.meta.env?.RD_THEME_TITLE) {
  addUiCSS(import.meta.env.RD_THEME_TITLE, 'title')
}

export const titleStyles = {
  root: import.meta.env?.RD_THEME_TITLE__ROOT,
}

export type TitleStyles = typeof titleStyles

export interface TitleProps extends HTMLProps<'h1'> {
  /** Heading level from `1` to `6`; defaults to `1`. */
  depth?: TitleDepth
  /** Text of the heading. When provided, it is also set as `document.title`. */
  title?: string
}

/**
 * Heading element from `<h1>` to `<h6>`.
 * When `title` is set, it also updates `document.title`.
 */
export function TitleComponent ({ depth = 1, title, class: className, ...props }: TitleProps) {
  if (title !== undefined) {
    document.title = title
  }

  const Component = `h${depth}`
  const root = injectAll([titleStyles.root, className], classes)

  return <Component children={title} {...props} class={root} />
}

export const Title = import.meta.env?.RD_UI_TITLE
  ? import.meta.require?.(import.meta.env.RD_UI_TITLE).Title as typeof TitleComponent
  : TitleComponent
