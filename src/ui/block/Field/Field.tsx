import { useStyles } from '../../../hooks'
import type { Merge, ObservableProp, SMLSize } from '../../../types'
import { addUiCSS } from '../../../utils'
import type { BoxProps, BoxStyles, FlexElement } from '../../primitive'
import { Box } from '../../primitive'

if (import.meta.env?.RD_THEME_FIELD) {
  addUiCSS(import.meta.env.RD_THEME_FIELD, 'field')
}

export const fieldStyles = {
  root: import.meta.env?.RD_THEME_FIELD__ROOT,
}

export type FieldStyles = typeof fieldStyles & BoxStyles

/** Props for `<Field>`: box props plus label and side slots. */
export type FieldProps<T extends FlexElement = 'label', S extends FieldStyles = FieldStyles> = Merge<BoxProps<T, S>, {
  /** Field size; mapped to a larger box size internally. */
  size?: ObservableProp<SMLSize>
}>

/**
 * Label-like container for form controls, based on `<Box>`.
 * Composes optional `before`/`after` slots around the main content and a text label.
 */
export function FieldComponent<T extends keyof HTMLElementTagNameMap = 'label', S extends FieldStyles = FieldStyles> ({
  children,
  ...props
}: FieldProps<T, S>) {
  const styles = useStyles(fieldStyles, props.class)

  return (
    <Box
      element='label'
      view='surface'
      level='block'
      {...(props as BoxProps<T, S>)}
      class={styles}
    >
      {children}
    </Box>
  )
}

export const Field = import.meta.env?.RD_UI_FIELD
  ? import.meta.require?.(import.meta.env.RD_UI_FIELD).Field as typeof FieldComponent
  : FieldComponent
