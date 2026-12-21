import { useStyles } from '../../../hooks'
import type { Merge, ObservableProp } from '../../../types'
import { addUiCSS, inject } from '../../../utils'
import type { BoxProps, BoxStyles, FlexElement } from '../../primitive'
import { Box } from '../../primitive'

if (import.meta.env?.RD_THEME_OPTION) {
  addUiCSS(import.meta.env.RD_THEME_OPTION, 'option')
}

export const optionStyles = {
  root: import.meta.env?.RD_THEME_OPTION__ROOT,
}

export type OptionStyles = typeof optionStyles & BoxStyles

export type OptionProps<T extends FlexElement = 'div', S extends OptionStyles = OptionStyles> = Merge<BoxProps<T, S>, {
  /** Highlights the option as selected. */
  selected?: ObservableProp<boolean>
  /** Disables the option and applies the disabled style. */
  disabled?: ObservableProp<boolean>
}>

/**
 * Single selectable row. Renders `children` or the stringified `value`
 * and switches between filled and ghost views based on `selected`.
 */
export function OptionComponent<T extends FlexElement = 'div', S extends OptionStyles = OptionStyles> ({
  selected,
  disabled,
  color = 'neutral',
  ...props
}: OptionProps<T, S>) {
  const styles = useStyles(optionStyles, props.class)

  return (
    <Box
      interact={inject(disabled, disabled => disabled ? 'disabled' : 'clickable')}
      view={inject(selected, selected => selected ? 'filled' : 'ghost')}
      color={color}
      {...props as BoxProps<T, S>}
      class={styles}
    />
  )
}

export const Option = import.meta.env?.RD_UI_OPTION
  ? import.meta.require?.(import.meta.env.RD_UI_OPTION).Option as typeof OptionComponent
  : OptionComponent
