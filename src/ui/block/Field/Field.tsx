import { classes } from 'html-classes'

import { useStyles } from '../../../hooks'
import type { Merge, ObservableProp, SMLSize } from '../../../types'
import { addUiCSS, inject, injectAll } from '../../../utils'
import type { BoxProps, BoxSize, BoxStyles, FlexElement } from '../../primitive'
import { Box } from '../../primitive'

if (import.meta.env?.RD_THEME_FIELD) {
  addUiCSS(import.meta.env.RD_THEME_FIELD, 'field')
}

export const fieldStyles = {
  root: import.meta.env?.RD_THEME_FIELD__ROOT,
  label: import.meta.env?.RD_THEME_FIELD__LABEL,
  content: import.meta.env?.RD_THEME_FIELD__CONTENT,
  filled: import.meta.env?.RD_THEME_FIELD__FILLED,
  m: import.meta.env?.RD_THEME_FIELD__M,
  s: import.meta.env?.RD_THEME_FIELD__S,
  l: import.meta.env?.RD_THEME_FIELD__L,
}

export const fieldSizeMap = {
  s: 'm',
  m: 'l',
  l: 'xl',
} as const satisfies Record<SMLSize, BoxSize>

export type FieldStyles = typeof fieldStyles & BoxStyles

/** Props for `<Field>`: box props plus label and side slots. */
export type FieldProps<T extends FlexElement = 'label', S extends FieldStyles = FieldStyles> = Merge<BoxProps<T, S>, {
  /** Field size; mapped to a larger box size internally. */
  size?: ObservableProp<SMLSize>
  /** Text label rendered inside the field after the content. */
  label?: ObservableProp<string>
  /** Content rendered before the main content, usually an icon. */
  before?: JSX.Element
  /** Content rendered after the main content, usually an icon or action. */
  after?: JSX.Element
  filled?: ObservableProp<boolean>
}>

/**
 * Label-like container for form controls, based on `<Box>`.
 * Composes optional `before`/`after` slots around the main content and a text label.
 */
export function FieldComponent<T extends keyof HTMLElementTagNameMap = 'label', S extends FieldStyles = FieldStyles> ({
  size = 'm',
  children,
  label,
  filled,
  after,
  before,
  ...props
}: FieldProps<T, S>) {
  const styles = useStyles(fieldStyles, props.class)

  const root = injectAll([
    styles.root,
    inject(filled, filled => filled && styles.filled),
  ], classes)

  return (
    <Box
      element='label'
      view='surface'
      {...(props as BoxProps<T, S>)}
      size={inject(size, size => fieldSizeMap[size])}
      class={{ ...styles, m: styles.s, l: styles.m, xl: styles.l, root }}
    >
      {before}
      <span class={styles.content}>
        {inject(label, label => label
          ? <span class={styles.label}>{label}</span>
          : null,
        )}
        {children}
      </span>
      {after}
    </Box>
  )
}

export const Field = import.meta.env?.RD_UI_FIELD
  ? import.meta.require?.(import.meta.env.RD_UI_FIELD).Field as typeof FieldComponent
  : FieldComponent
