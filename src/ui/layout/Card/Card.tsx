import { classes } from 'html-classes'

import type { DynamicProps, DynamicType } from '../../../components'
import { Dynamic } from '../../../components'
import type { Merge, ObservableProp, SMLSize } from '../../../types'
import type { InjectPxValue } from '../../../utils'
import { addUiCSS, inject, injectAll, injectPx } from '../../../utils'

if (import.meta.env?.RD_THEME_CARD) {
  addUiCSS(import.meta.env.RD_THEME_CARD, 'card')
}

export const cardStyles = {
  root: import.meta.env?.RD_THEME_CARD__ROOT,
  s: import.meta.env?.RD_THEME_CARD__S,
  m: import.meta.env?.RD_THEME_CARD__M,
  l: import.meta.env?.RD_THEME_CARD__L,
}

export type CardType = DynamicType

export type CardStyles = typeof cardStyles

/** Props for `<Card>`: flex props plus surface and sizing props. */
export type CardProps<T extends CardType = 'div'> = Merge<DynamicProps<T>, {
  /** Card size; changes corner radius and content spacing. */
  size?: ObservableProp<SMLSize>
  /** Card width; numbers are converted to pixels. */
  width?: ObservableProp<InjectPxValue>
  /** Card height; numbers are converted to pixels. */
  height?: ObservableProp<InjectPxValue>
}>

/**
 * Surface for grouping content. Provides border, background, radius and
 * clickable/hoverable states; compose it with `Header`, `Preview`,
 * `Content` and `CardTitle`.
 */
export function CardComponent<T extends CardType = 'div'> ({
  width,
  height,
  size = 'm',
  style,
  class: className,
  ...props
}: CardProps<T>) {
  const root = injectAll([
    cardStyles.root,
    inject(size, size => cardStyles[size]),
    className,
  ], classes)

  return (
    <Dynamic
      {...props as DynamicProps<T>}
      style={{
        width: injectPx(width),
        height: injectPx(height),
        ...style,
      }}
      class={root}
    />
  )
}

export const Card = import.meta.env?.RD_UI_CARD
  ? import.meta.require?.(import.meta.env.RD_UI_CARD).Card as typeof CardComponent
  : CardComponent
