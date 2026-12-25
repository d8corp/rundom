import { classes } from 'html-classes'

import type { DynamicProps, DynamicType } from '../../../components'
import { Dynamic } from '../../../components'
import { addUiCSS, injectAll } from '../../../utils'

if (import.meta.env?.RD_THEME_HEADER) {
  addUiCSS(import.meta.env.RD_THEME_HEADER, 'header')
}

export const headerStyles = {
  root: import.meta.env?.RD_THEME_HEADER__ROOT,
}

export type HeaderStyles = typeof headerStyles

/** Props for `<Header>`: native props of the rendered element. */
export type HeaderProps<T extends DynamicType = 'header'> = DynamicProps<T>

/** Header rendered as a `<header>` by default. */
export function HeaderComponent<T extends DynamicType = 'header'> ({
  class: className,
  ...props
}: HeaderProps<T>) {
  const root = injectAll([headerStyles.root, className], classes)

  return <Dynamic as='header' {...props as DynamicProps<T>} class={root} />
}

export const Header = import.meta.env?.RD_UI_HEADER
  ? import.meta.require?.(import.meta.env.RD_UI_HEADER).Header as typeof HeaderComponent
  : HeaderComponent
