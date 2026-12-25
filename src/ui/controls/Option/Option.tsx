import { classes } from 'html-classes'

import type { DynamicType } from '../../../components'
import type { Merge, ObservableProp } from '../../../types'
import { addUiCSS, inject, injectAll } from '../../../utils'
import type { BoxProps } from '../../primitive'
import { Box } from '../../primitive'

if (import.meta.env?.RD_THEME_OPTION) {
  addUiCSS(import.meta.env.RD_THEME_OPTION, 'option')
}

export const optionStyles = {
  root: import.meta.env?.RD_THEME_OPTION__ROOT,
}

export type OptionStyles = typeof optionStyles

export type OptionProps<T extends DynamicType = 'div'> = Merge<BoxProps<T>, {
  /** Highlights the option as selected. */
  selected?: ObservableProp<boolean>
  /** Disables the option and applies the disabled style. */
  disabled?: ObservableProp<boolean>
}>

/**
 * Single selectable row. Renders `children` or the stringified `value`
 * and switches between filled and ghost views based on `selected`.
 */
export function OptionComponent<T extends DynamicType = 'div'> ({
  selected,
  disabled,
  color = 'neutral',
  class: className,
  ...props
}: OptionProps<T>) {
  const root = injectAll([optionStyles.root, className], classes)

  return (
    <Box
      interact={inject(disabled, disabled => disabled ? 'disabled' : 'clickable')}
      view={inject(selected, selected => selected ? 'filled' : 'ghost')}
      color={color}
      {...props as BoxProps<T>}
      class={root}
    />
  )
}

export const Option = import.meta.env?.RD_UI_OPTION
  ? import.meta.require?.(import.meta.env.RD_UI_OPTION).Option as typeof OptionComponent
  : OptionComponent
