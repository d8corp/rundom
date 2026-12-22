import { type HTMLStyleProps, useStyles } from '../../../hooks'
import { addUiCSS } from '../../../utils'
import type { FlexProps, FlexStyles } from '../../primitive'
import { Flex } from '../../primitive'

if (import.meta.env?.RD_THEME_FIELD) {
  addUiCSS(import.meta.env.RD_THEME_FIELD, 'field')
}

export const fieldStyles = {
  root: import.meta.env?.RD_THEME_FIELD__ROOT,
}

export type FieldStyles = typeof fieldStyles & FlexStyles

export type FieldProps<
  T extends keyof HTMLElementTagNameMap = 'div',
  S extends FieldStyles = FieldStyles,
> = HTMLStyleProps<T, S>

export function FieldComponent<T extends keyof HTMLElementTagNameMap = 'div', S extends FieldStyles = FieldStyles> (
  props: FieldProps<T, S>,
) {
  const styles = useStyles(fieldStyles, props.class)

  return (
    <Flex
      {...(props as FlexProps)}
      class={styles}
    />
  )
}

export const Field = import.meta.env?.RD_UI_FIELD
  ? import.meta.require?.(import.meta.env.RD_UI_FIELD).Field as typeof FieldComponent
  : FieldComponent
