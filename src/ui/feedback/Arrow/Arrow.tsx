import { classes } from 'html-classes'

import type { HTMLStyleProps } from '../../../hooks'
import { useStyles } from '../../../hooks'
import type { ObservableProp } from '../../../types'
import type { InjectPxValue } from '../../../utils'
import { addUiCSS, inject, injectAll, injectPx } from '../../../utils'

if (import.meta.env?.RD_THEME_ARROW) {
  addUiCSS(import.meta.env.RD_THEME_ARROW, 'arrow')
}

export const arrowStyles = {
  root: import.meta.env?.RD_THEME_ARROW__ROOT,
  top: import.meta.env?.RD_THEME_ARROW__TOP,
  left: import.meta.env?.RD_THEME_ARROW__LEFT,
  right: import.meta.env?.RD_THEME_ARROW__RIGHT,
}

export type ArrowStyle = typeof arrowStyles

export type ArrowDirection = 'down' | 'top' | 'left' | 'right'

export interface ArrowProps extends HTMLStyleProps<'span', ArrowStyle> {
  /** Direction the arrow points to; defaults to `'down'`. */
  direction?: ObservableProp<ArrowDirection>
  /** Arrow color; defaults to the current text color. */
  color?: ObservableProp<string>
  /** Arrow size; numbers are converted to pixels; defaults to `1em`. */
  size?: ObservableProp<InjectPxValue>
}

/** Arrow icon drawn with CSS, supporting direction, color and size. */
export function ArrowComponent ({
  direction = 'down',
  size,
  style,
  color,
  ...props
}: ArrowProps = {}) {
  const styles = useStyles(arrowStyles, props.class)

  const root = injectAll([
    styles.root,
    inject(direction, direction => direction === 'down' ? undefined : styles[direction]),
  ], classes)

  return (
    <span
      {...props}
      style={{
        '--rd-arrow-color': inject(color, color => color || undefined),
        '--rd-arrow-size': injectPx(size),
        ...style,
      }}
      class={root}
    />
  )
}

export const Arrow = import.meta.env?.RD_UI_ARROW
  ? import.meta.require?.(import.meta.env.RD_UI_ARROW).Arrow as typeof ArrowComponent
  : ArrowComponent
