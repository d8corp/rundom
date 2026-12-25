import { classes } from 'html-classes'

import type { ControlBoxProps, ControlBoxStyles } from '../ControlBox'
import { ControlBox } from '../ControlBox'

import type { DynamicType } from '../../../components'
import { addUiCSS, injectAll } from '../../../utils'

if (import.meta.env?.RD_THEME_RADIO_BOX) {
  addUiCSS(import.meta.env.RD_THEME_RADIO_BOX, 'radio-box')
}

export const radioBoxStyles = {
  root: import.meta.env?.RD_THEME_RADIO_BOX__ROOT,
}

export type RadioBoxStyles = typeof radioBoxStyles & ControlBoxStyles

/** Props for `<RadioBox>`: box props plus native radio behavior. */
export type RadioBoxProps<T extends DynamicType = 'div'> = ControlBoxProps<T>

/**
 * Radio button with a hidden native `<input type="radio">` for forms and accessibility.
 * Group radios with the same `name`.
 */
function RadioBoxComponent<T extends DynamicType = 'div'> ({
  class: className,
  ...props
}: RadioBoxProps<T>) {
  const root = injectAll([radioBoxStyles.root, className], classes)

  return <ControlBox {...props as ControlBoxProps} inputProps={{ ...props.inputProps, type: 'radio' }} class={root} />
}

export const RadioBox = import.meta.env?.RD_UI_RADIO_BOX
  ? import.meta.require?.(import.meta.env.RD_UI_RADIO_BOX).RadioBox as typeof RadioBoxComponent
  : RadioBoxComponent
