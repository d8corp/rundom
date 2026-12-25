import { classes } from 'html-classes'
import { Slot } from 'rune-hub'

import type { DynamicType } from '../../../components'
import { Show } from '../../../components'
import type { Merge, ObservableProp } from '../../../types'
import { addUiCSS, inject, injectAll, RDSlot } from '../../../utils'
import type { BoxProps } from '../../primitive'
import { Box, Spin } from '../../primitive'

if (import.meta.env?.RD_THEME_BUTTON) {
  addUiCSS(import.meta.env.RD_THEME_BUTTON, 'button')
}

export const buttonStyles = {
  root: import.meta.env?.RD_THEME_BUTTON__ROOT,
  disabled: import.meta.env?.RD_THEME_BUTTON__DISABLED,
  loading: import.meta.env?.RD_THEME_BUTTON__LOADING,
  spin: import.meta.env?.RD_THEME_BUTTON__SPIN,
}

export type ButtonStyles = typeof buttonStyles

/** Props for `<Button>`: box props plus button-specific behavior. */
export type ButtonProps<T extends DynamicType = 'button'> = Merge<BoxProps<T>, {
  /** Shows a spinner and blocks interaction while set. */
  loading?: ObservableProp<boolean>
  /** Disables the button and applies the disabled style. */
  disabled?: ObservableProp<boolean>
  /** Click handler; returning a promise enables the loading state automatically. */
  onclick?: (e: MouseEvent) => void | Promise<void>
}>

/**
 * Action button based on `<Box>` and `<Spin>`.
 * Supports colors, sizes, shapes, a loading state and async click handlers.
 */
function ButtonComponent<T extends DynamicType = 'button'> ({
  loading = new RDSlot(() => false),
  onclick,
  children,
  disabled,
  interact = 'clickable',
  class: className,
  ...props
}: ButtonProps<T>) {
  const root = injectAll([
    buttonStyles.root,
    inject(loading, loading => loading && buttonStyles.loading),
    inject(disabled, disabled => disabled && buttonStyles.disabled),
    className,
  ], classes)

  function handleClick (e: MouseEvent) {
    const result = onclick?.(e)

    if (result && result instanceof Promise && loading instanceof Slot) {
      loading.set(true)

      result.finally(() => {
        loading.set(false)
      })
    }
  }

  return (
    <Box
      as='button'
      view='soft'
      color='primary'
      level='container'
      {...(props as BoxProps<T>)}
      interact={injectAll([interact, disabled], ([interact, disabled]) => disabled ? 'disabled' : interact)}
      class={root}
      onclick={handleClick}
    >
      {children}
      <Show when={loading}>
        <Spin class={buttonStyles.spin} />
      </Show>
    </Box>
  )
}

export const Button = import.meta.env?.RD_UI_BUTTON
  ? import.meta.require?.(import.meta.env.RD_UI_BUTTON).Button as typeof ButtonComponent
  : ButtonComponent
