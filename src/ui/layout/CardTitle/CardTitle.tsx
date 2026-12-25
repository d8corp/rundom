import { classes } from 'html-classes'

import type { DynamicProps, DynamicType } from '../../../components'
import { Dynamic } from '../../../components'
import { addUiCSS, injectAll } from '../../../utils'

if (import.meta.env?.RD_THEME_CARD_TITLE) {
  addUiCSS(import.meta.env.RD_THEME_CARD_TITLE, 'card-title')
}

export const cardTitleStyles = {
  root: import.meta.env?.RD_THEME_CARD_TITLE__ROOT,
}

export type CardTitleStyles = typeof cardTitleStyles

/** Props for `<CardTitle>`: native props of the rendered element. */
export type CardTitleProps<T extends DynamicType = 'div'> = DynamicProps<T>

/** Heading area of a `<Card>`. */
export function CardTitleComponent<T extends DynamicType = 'div'> ({
  class: className,
  ...props
}: CardTitleProps<T>) {
  const root = injectAll([cardTitleStyles.root, className], classes)

  return <Dynamic {...props as DynamicProps<T>} class={root} />
}

export const CardTitle = import.meta.env?.RD_UI_CARD_TITLE
  ? import.meta.require?.(import.meta.env.RD_UI_CARD_TITLE).CardTitle as typeof CardTitleComponent
  : CardTitleComponent
