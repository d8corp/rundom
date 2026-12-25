import { classes } from 'html-classes'

import type { HTMLProps, ObservableProp, SMLSize } from '../../../types'
import { addUiCSS, inject, injectAll } from '../../../utils'

if (import.meta.env?.RD_THEME_DIVIDER) {
  addUiCSS(import.meta.env.RD_THEME_DIVIDER, 'divider')
}

export const dividerStyles = {
  root: import.meta.env?.RD_THEME_DIVIDER__ROOT,
  vertical: import.meta.env?.RD_THEME_DIVIDER__VERTICAL,
  flush: import.meta.env?.RD_THEME_DIVIDER__FLUSH,
  s: import.meta.env?.RD_THEME_DIVIDER__S,
  m: import.meta.env?.RD_THEME_DIVIDER__M,
  l: import.meta.env?.RD_THEME_DIVIDER__L,
}

export type DividerStyle = typeof dividerStyles

export interface DividerProps extends HTMLProps<'hr'> {
  /** Spacing size of the divider. */
  size?: ObservableProp<SMLSize>
  /** Renders a vertical separator instead of a horizontal one. */
  vertical?: ObservableProp<boolean>
  /** Removes the outer spacing around the divider. */
  flush?: ObservableProp<boolean>
}

/** Horizontal or vertical separator line. */
export function DividerComponent ({
  vertical,
  size = 'm',
  flush,
  class: className,
  ...props
}: DividerProps = {}) {
  const root = injectAll([
    dividerStyles.root,
    inject(size, size => size && dividerStyles[size]),
    inject(vertical, vertical => vertical && dividerStyles.vertical),
    inject(flush, flush => flush && dividerStyles.flush),
    className,
  ], classes)

  return <hr {...props} class={root} />
}

export const Divider = import.meta.env?.RD_UI_DIVIDER
  ? import.meta.require?.(import.meta.env.RD_UI_DIVIDER).Divider as typeof DividerComponent
  : DividerComponent
