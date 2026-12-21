import { useStyles } from '../../../hooks'
import type { Merge, ObservableProp, SMLSize } from '../../../types'
import type { InjectPxValue } from '../../../utils'
import { addUiCSS, injectPx } from '../../../utils'
import type { BoxProps, BoxStyles, FlexElement } from '../../primitive'
import { Box } from '../../primitive'

if (import.meta.env?.RD_THEME_CARD) {
  addUiCSS(import.meta.env.RD_THEME_CARD, 'card')
}

export const cardStyles = {
  root: import.meta.env?.RD_THEME_CARD__ROOT,
}

export type CardStyles = typeof cardStyles & BoxStyles

/** Props for `<Card>`: flex props plus surface and sizing props. */
export type CardProps<T extends FlexElement = 'div', S extends CardStyles = CardStyles> = Merge<BoxProps<T, S>, {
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
export function CardComponent<T extends FlexElement = 'div', S extends CardStyles = CardStyles> ({
  width,
  height,
  style,
  ...props
}: CardProps<T, S>) {
  const styles = useStyles(cardStyles, props.class)

  return (
    <Box
      view='surface'
      level='container'
      {...props as BoxProps<T, S>}
      class={styles}
      style={{
        width: injectPx(width),
        height: injectPx(height),
        ...style,
      }}
    />
  )
}

export const Card = import.meta.env?.RD_UI_CARD
  ? import.meta.require?.(import.meta.env.RD_UI_CARD).Card as typeof CardComponent
  : CardComponent
