import { classes } from 'html-classes'

import type { DynamicProps, DynamicType } from '../../../components'
import { Dynamic } from '../../../components'
import type { Merge, ObservableProp, SMLSize } from '../../../types'
import { addUiCSS, inject, injectAll } from '../../../utils'

export type BoxSize = SMLSize
export type BoxColor = 'primary' | 'accent' | 'neutral' | 'info' | 'success' | 'warning' | 'danger'
export type BoxView = 'filled' | 'soft' | 'surface' | 'dashed' | 'ghost'
export type BoxInteract = 'hoverable' | 'clickable' | 'disabled' | 'auto' | 'none'
export type BoxLevel = 'container' | 'block' | 'content' | 'inline' | 'dot'

if (import.meta.env?.RD_THEME_BOX) {
  addUiCSS(import.meta.env.RD_THEME_BOX, 'box')
}

export const boxStyles = {
  root: import.meta.env?.RD_THEME_BOX__ROOT,
  primary: import.meta.env?.RD_THEME_BOX__PRIMARY,
  accent: import.meta.env?.RD_THEME_BOX__ACCENT,
  neutral: import.meta.env?.RD_THEME_BOX__NEUTRAL,
  info: import.meta.env?.RD_THEME_BOX__INFO,
  success: import.meta.env?.RD_THEME_BOX__SUCCESS,
  warning: import.meta.env?.RD_THEME_BOX__WARNING,
  danger: import.meta.env?.RD_THEME_BOX__DANGER,
  disabled: import.meta.env?.RD_THEME_BOX__DISABLED,
  square: import.meta.env?.RD_THEME_BOX__SQUARE,
  squareLeft: import.meta.env?.RD_THEME_BOX__SQUARE_LEFT,
  squareRight: import.meta.env?.RD_THEME_BOX__SQUARE_RIGHT,
  circle: import.meta.env?.RD_THEME_BOX__CIRCLE,
  clickable: import.meta.env?.RD_THEME_BOX__CLICKABLE,
  hoverable: import.meta.env?.RD_THEME_BOX__HOVERABLE,
  container: import.meta.env?.RD_THEME_BOX__CONTAINER,
  block: import.meta.env?.RD_THEME_BOX__BLOCK,
  content: import.meta.env?.RD_THEME_BOX__CONTENT,
  inline: import.meta.env?.RD_THEME_BOX__INLINE,
  dot: import.meta.env?.RD_THEME_BOX__DOT,
  s: import.meta.env?.RD_THEME_BOX__S,
  m: import.meta.env?.RD_THEME_BOX__M,
  l: import.meta.env?.RD_THEME_BOX__L,
  filled: import.meta.env?.RD_THEME_BOX__FILLED,
  soft: import.meta.env?.RD_THEME_BOX__SOFT,
  surface: import.meta.env?.RD_THEME_BOX__SURFACE,
  ghost: import.meta.env?.RD_THEME_BOX__GHOST,
  dashed: import.meta.env?.RD_THEME_BOX__DASHED,
}

export type BoxStyles = typeof boxStyles

/** Props for `<Box>`: flex props plus surface styling props. */
export type BoxProps<T extends DynamicType = 'div'> = Merge<DynamicProps<T>, {
  /** Semantic color of the surface. */
  color?: ObservableProp<BoxColor>
  /** Size modifier that controls spacing and corner radius. */
  size?: ObservableProp<BoxSize>
  level?: ObservableProp<BoxLevel>
  /** Visual style of the surface. */
  view?: ObservableProp<BoxView>
  /** Square corners, or only the `left`/`right` side. */
  square?: ObservableProp<boolean | 'left' | 'right'>
  /** Fully rounded corners. */
  circle?: ObservableProp<boolean>
  /** Adds hover or pointer feedback, or disables the box. */
  interact?: ObservableProp<BoxInteract | undefined>
}>

/**
 * Basic surface primitive: a `<Flex>` with color, size, view, shape and interaction modifiers.
 * Serves as the base for buttons, fields and other framed components.
 */
export function BoxComponent<T extends DynamicType = 'div'> ({
  size = 'm',
  level = 'content',
  color = 'neutral',
  view = 'soft',
  square = false,
  circle = false,
  interact = 'auto',
  onclick,
  class: className,
  ...props
}: BoxProps<T>) {
  const root = injectAll([
    boxStyles.root,
    inject(color, color => boxStyles[color]),
    inject(view, view => boxStyles[view]),
    inject(level, level => boxStyles[level]),
    inject(size, size => boxStyles[size]),
    inject(interact, interact => {
      const cur = interact === 'auto' ? onclick ? 'clickable' : undefined : interact

      if (cur && cur !== 'none') {
        return boxStyles[cur]
      }
    }),
    inject(square, square => square === 'left' ? boxStyles.squareLeft : square === 'right' ? boxStyles.squareRight : square && boxStyles.square),
    inject(circle, circle => circle && boxStyles.circle),
    className,
  ], classes)

  return <Dynamic {...props as DynamicProps<T>} onclick={onclick} class={root} />
}

export const Box = import.meta.env?.RD_UI_BOX
  ? import.meta.require?.(import.meta.env.RD_UI_BOX).Box as typeof BoxComponent
  : BoxComponent
