import { classes } from 'html-classes'
import type { Slot } from 'rune-hub'

import type { DynamicProps, DynamicType } from '../../../components'
import { Delay, Dynamic } from '../../../components'
import type { Merge } from '../../../types'
import { addUiCSS, injectAll, Ref } from '../../../utils'

export type MessageType = 'success' | 'error' | 'warning' | 'info'

if (import.meta.env?.RD_THEME_MESSAGE) {
  addUiCSS(import.meta.env.RD_THEME_MESSAGE, 'message')
}

export const messageStyles = {
  root: import.meta.env?.RD_THEME_MESSAGE__ROOT,
  success: import.meta.env?.RD_THEME_MESSAGE__SUCCESS,
  error: import.meta.env?.RD_THEME_MESSAGE__ERROR,
  warning: import.meta.env?.RD_THEME_MESSAGE__WARNING,
  info: import.meta.env?.RD_THEME_MESSAGE__INFO,
  timeout: import.meta.env?.RD_THEME_MESSAGE__TIMEOUT,
  hide: import.meta.env?.RD_THEME_MESSAGE__HIDE,
}

export type MessageStyles = typeof messageStyles

/** Props for `<Message>`: native props of the rendered element plus message semantics. */
export type MessageProps<T extends DynamicType = 'div'> = Merge<DynamicProps<T>, {
  /** Semantic type that selects the color scheme; defaults to `'info'`. */
  type?: MessageType
  /** Timeout in seconds used to render the auto-hide indicator. */
  timeout?: number
}>

/** Notification surface used by the `message()` helper. */
export function MessageComponent<T extends DynamicType = 'div'> ({
  type = 'info',
  timeout,
  class: className,
  style,
  ...props
}: MessageProps<T>) {
  const hideRef = new Ref<Slot<boolean>>()

  const root = injectAll([
    messageStyles.root,
    type && messageStyles[type],
    timeout && messageStyles.timeout,
    () => hideRef.value?.value && messageStyles.hide,
    className,
  ], classes)

  return (
    <Delay ref={hideRef} hide={Number(import.meta.env?.RD_UI_MESSAGE__HIDE_DELAY ?? 200)}>
      <Dynamic
        {...props as DynamicProps<T>}
        class={root}
        style={{
          ...(style as any),
          '--rd-message-timeout': timeout ? `${timeout}s` : undefined,
        }}
      />
    </Delay>
  )
}

export const Message = import.meta.env?.RD_UI_MESSAGE
  ? import.meta.require?.(import.meta.env.RD_UI_MESSAGE).Message as typeof MessageComponent
  : MessageComponent
