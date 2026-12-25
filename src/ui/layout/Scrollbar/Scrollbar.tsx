import { classes } from 'html-classes'

import type { DynamicProps, DynamicType } from '../../../components'
import { Dynamic } from '../../../components'
import type { GlobalCSSValue, HTMLStyleProp, Merge, ObservableProp } from '../../../types'
import { addUiCSS, inject, injectAll } from '../../../utils'

if (import.meta.env?.RD_THEME_SCROLLBAR) {
  addUiCSS(import.meta.env.RD_THEME_SCROLLBAR, 'scrollbar')
}

export const scrollbarStyles = {
  root: import.meta.env?.RD_THEME_SCROLLBAR__ROOT,
  stable: import.meta.env?.RD_THEME_SCROLLBAR__STABLE,
}

export type ScrollbarStyles = typeof scrollbarStyles

export type ScrollbarOverflowBase = 'auto' | 'hidden' | 'scroll' | 'visible' | 'clip' | GlobalCSSValue
export type ScrollbarOverflow = ScrollbarOverflowBase | `${ScrollbarOverflowBase} ${ScrollbarOverflowBase}`

/** Props for `<Scrollbar>`: native props of the rendered element plus overflow behavior. */
export type ScrollbarProps<T extends DynamicType = 'div'> = Merge<DynamicProps<T>, {
  /** Reserves the scrollbar gutter when the content does not overflow. */
  stable?: ObservableProp<boolean>
  /** CSS `overflow` value; defaults to `'auto'`. */
  overflow?: ObservableProp<ScrollbarOverflow>
}>

/**
 * Scrollable container with an optional stable gutter.
 * Used as the viewport for virtualized lists such as `<Options>`.
 */
export function ScrollbarComponent<T extends DynamicType = 'div'> ({
  stable,
  overflow = 'auto',
  style,
  class: className,
  ...props
}: ScrollbarProps<T>) {
  const root = injectAll([
    scrollbarStyles.root,
    inject(stable, stable => stable && scrollbarStyles.stable),
    className,
  ], classes)

  return (
    <Dynamic
      {...props as DynamicProps<T>}
      style={{
        ...(style as HTMLStyleProp),
        overflow,
      }}
      class={root}
    />
  )
}

export const Scrollbar = import.meta.env?.RD_UI_SCROLLBAR
  ? import.meta.require?.(import.meta.env.RD_UI_SCROLLBAR).Scrollbar as typeof ScrollbarComponent
  : ScrollbarComponent
