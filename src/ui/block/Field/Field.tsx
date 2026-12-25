import { classes } from 'html-classes'

import type { DynamicProps, DynamicType } from '../../../components'
import { Dynamic } from '../../../components'
import { addUiCSS, injectAll } from '../../../utils'

if (import.meta.env?.RD_THEME_FIELD) {
  addUiCSS(import.meta.env.RD_THEME_FIELD, 'field')
}

export const fieldStyles = {
  root: import.meta.env?.RD_THEME_FIELD__ROOT,
}

export type FieldStyles = typeof fieldStyles

/** Props for `<Field>`: native props of the rendered element. */
export type FieldProps<T extends DynamicType = 'div'> = DynamicProps<T>

/** Container for form controls; the theme places its content in a grid. */
export function FieldComponent<T extends DynamicType = 'div'> ({
  class: className,
  ...props
}: FieldProps<T>) {
  const root = injectAll([fieldStyles.root, className], classes)

  return <Dynamic {...props as DynamicProps<T>} class={root} />
}

export const Field = import.meta.env?.RD_UI_FIELD
  ? import.meta.require?.(import.meta.env.RD_UI_FIELD).Field as typeof FieldComponent
  : FieldComponent
