import { classes } from 'html-classes'

import { addUiCSS, injectAll } from '../../../utils'
import type { FlexElement, FlexProps } from '../../primitive'
import { Flex } from '../../primitive'

if (import.meta.env?.RD_THEME_FIELD) {
  addUiCSS(import.meta.env.RD_THEME_FIELD, 'field')
}

export const fieldStyles = {
  root: import.meta.env?.RD_THEME_FIELD__ROOT,
}

export type FieldStyles = typeof fieldStyles

/** Props for `<Field>`: flex props of the rendered container. */
export type FieldProps<T extends FlexElement = 'div'> = FlexProps<T>

/** Container for form controls: a `<Flex>` that places its content in a grid. */
export function FieldComponent<T extends FlexElement = 'div'> ({
  class: className,
  ...props
}: FieldProps<T>) {
  const root = injectAll([fieldStyles.root, className], classes)

  return (
    <Flex
      {...(props as FlexProps)}
      class={root}
    />
  )
}

export const Field = import.meta.env?.RD_UI_FIELD
  ? import.meta.require?.(import.meta.env.RD_UI_FIELD).Field as typeof FieldComponent
  : FieldComponent
