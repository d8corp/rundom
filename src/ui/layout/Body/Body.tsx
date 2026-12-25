import { classes } from 'html-classes'

import type { DynamicProps, DynamicType } from '../../../components'
import { Dynamic } from '../../../components'
import { addUiCSS, injectAll } from '../../../utils'

if (import.meta.env?.RD_THEME_BODY) {
  addUiCSS(import.meta.env.RD_THEME_BODY, 'body')
}

export const bodyStyles = {
  root: import.meta.env?.RD_THEME_BODY__ROOT,
}

export type BodyStyles = typeof bodyStyles

/** Props for `<Body>`: native props of the rendered element. */
export type BodyProps<T extends DynamicType = 'div'> = DynamicProps<T>

/** Padded content area of a `<Card>`. */
export function BodyComponent<T extends DynamicType = 'div'> ({
  class: className,
  ...props
}: BodyProps<T>) {
  const root = injectAll([bodyStyles.root, className], classes)

  return <Dynamic {...props as DynamicProps<T>} class={root} />
}

export const Body = import.meta.env?.RD_UI_BODY
  ? import.meta.require?.(import.meta.env.RD_UI_BODY).Body as typeof BodyComponent
  : BodyComponent
