import { classes } from 'html-classes'

import type { DynamicProps, DynamicType } from '../../../components'
import { Dynamic } from '../../../components'
import { addUiCSS, injectAll } from '../../../utils'

if (import.meta.env?.RD_THEME_LABEL) {
  addUiCSS(import.meta.env.RD_THEME_LABEL, 'label')
}

export const labelStyles = {
  root: import.meta.env?.RD_THEME_LABEL__ROOT,
}

export type LabelProps<T extends DynamicType = 'span'> = DynamicProps<T>

export function LabelComponent<T extends DynamicType = 'span'> ({ class: className, ...props }: LabelProps<T>) {
  const root = injectAll([labelStyles.root, className], classes)

  return <Dynamic as='span' {...(props as DynamicProps<T>)} class={root} />
}

export const Label = import.meta.env?.RD_UI_LABEL
  ? import.meta.require?.(import.meta.env.RD_UI_LABEL).Label as typeof LabelComponent
  : LabelComponent
