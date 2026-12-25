import { classes } from 'html-classes'

import type { ControlBoxProps, ControlBoxStyles } from '../ControlBox'
import { ControlBox } from '../ControlBox'

import type { DynamicType } from '../../../components'
import { addUiCSS, injectAll } from '../../../utils'

if (import.meta.env?.RD_THEME_TOGGLE) {
  addUiCSS(import.meta.env.RD_THEME_TOGGLE, 'toggle')
}

export const toggleStyles = {
  root: import.meta.env?.RD_THEME_TOGGLE__ROOT,
}

export type ToggleStyles = typeof toggleStyles & ControlBoxStyles

/** Props for `<Toggle>`: box props plus native switch behavior. */
export type ToggleProps<T extends DynamicType = 'div'> = ControlBoxProps<T>

/**
 * A switch that toggles a single option on or off.
 * Renders a hidden native `<input type="checkbox">`, so keyboard, form and accessibility behavior stay intact.
 */
export function ToggleComponent<T extends DynamicType = 'div'> ({
  class: className,
  ...props
}: ToggleProps<T>) {
  const root = injectAll([toggleStyles.root, className], classes)

  return <ControlBox size='m' {...props as ControlBoxProps} inputProps={{ ...props.inputProps, role: 'switch' }} class={root} />
}

export const Toggle = import.meta.env?.RD_UI_TOGGLE
  ? import.meta.require?.(import.meta.env.RD_UI_TOGGLE).Toggle as typeof ToggleComponent
  : ToggleComponent
