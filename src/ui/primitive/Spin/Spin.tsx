import { classes } from 'html-classes'

import { addUiCSS, injectAll } from '../../../utils'
import type { IconProps } from '../../icons'
import { Icon } from '../../icons'

if (import.meta.env?.RD_THEME_SPIN) {
  addUiCSS(import.meta.env.RD_THEME_SPIN, 'spin')
}

export const spinStyles = {
  root: import.meta.env?.RD_THEME_SPIN__ROOT,
  dot: import.meta.env?.RD_THEME_SPIN__DOT,
}

const dotArray = [...new Array(Number(import.meta.env?.RD_THEME__SPIN_DOT_COUNT ?? 6))]
  .map(() => import.meta.env?.RD_THEME__SPIN_DOT || 'circle')

export type SpinStyles = typeof spinStyles

/** Props for `<Spin>`: icon props plus the component styles. */
export type SpinProps = IconProps

/** Spinning loading indicator built from the theme's dot icon. */
export function Spin ({ class: className, ...props }: SpinProps) {
  const root = injectAll([spinStyles.root, className], classes)

  return (
    <Icon viewBox={import.meta.env?.RD_THEME__SPIN_DOT_VIEW_BOX} {...props} class={root}>
      {dotArray.map((Dot) => <Dot class={spinStyles.dot} />)}
    </Icon>
  )
}
