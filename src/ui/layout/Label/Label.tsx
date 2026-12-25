import { classes } from 'html-classes'

import type { HTMLProps } from '../../../types'
import { addUiCSS, injectAll } from '../../../utils'

if (import.meta.env?.RD_THEME_LABEL) {
  addUiCSS(import.meta.env.RD_THEME_LABEL, 'label')
}

export const labelStyles = {
  root: import.meta.env?.RD_THEME_LABEL__ROOT,
}

export type LabelStyles = typeof labelStyles

export type LabelProps = HTMLProps<'span'>

export function LabelComponent ({ class: className, ...props }: LabelProps) {
  const root = injectAll([labelStyles.root, className], classes)

  return <span {...props} class={root} />
}

export const Label = import.meta.env?.RD_UI_LABEL
  ? import.meta.require?.(import.meta.env.RD_UI_LABEL).Label as typeof LabelComponent
  : LabelComponent
