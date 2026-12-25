import { classes } from 'html-classes'

import type { HTMLProps, ObservableProp } from '../../../types'
import { addUiCSS, inject, injectAll } from '../../../utils'

if (import.meta.env?.RD_THEME_TYPOGRAPHY) {
  addUiCSS(import.meta.env.RD_THEME_TYPOGRAPHY, 'typography')
}

export const typographyStyles = {
  root: import.meta.env?.RD_THEME_TYPOGRAPHY__ROOT,
}

export type TypographyStyles = typeof typographyStyles

export interface TypographyProps extends HTMLProps<'article'> {
  /** Makes the typography block flexible; `true` behaves like `1`. */
  flex?: ObservableProp<number | boolean>
}

/**
 * Typographic wrapper rendered as an `<article>`.
 * Applies paragraph and heading rhythm to Markdown and plain text content.
 */
function TypographyComponent ({ flex, style, class: className, ...props }: TypographyProps) {
  const root = injectAll([typographyStyles.root, className], classes)

  return (
    <article
      {...props}
      style={{
        flex: inject(flex, flex => String(flex === true ? 1 : flex || '')),
        ...style,
      }}
      class={root}
    />
  )
}

export const Typography = import.meta.env?.RD_UI_TYPOGRAPHY
  ? import.meta.require?.(import.meta.env.RD_UI_TYPOGRAPHY).Typography as typeof TypographyComponent
  : TypographyComponent
