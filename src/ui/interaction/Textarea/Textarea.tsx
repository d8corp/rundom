import { classes } from 'html-classes'
import SyncTimer from 'sync-timer'

import { Show } from '../../../components'
import { useClear, useDebounceSlotEvent, useEffect, useStyles } from '../../../hooks'
import type { HTMLRef, Merge, ObservableProp } from '../../../types'
import type { InjectPxValue } from '../../../utils'
import {
  addUiCSS,
  getSlotEvent,
  inject,
  injectAll,
  injectBoolAttr,
  injectPx,
  RDSlot,
  Ref,
  use,
} from '../../../utils'
import type { FieldProps, FieldStyles } from '../../block'
import { Field } from '../../block'
import { CloseIcon } from '../../icons'

if (import.meta.env?.RD_THEME_TEXTAREA) {
  addUiCSS(import.meta.env.RD_THEME_TEXTAREA, 'textarea')
}

export const textareaStyles = {
  root: import.meta.env?.RD_THEME_TEXTAREA__ROOT,
  clear: import.meta.env?.RD_THEME_TEXTAREA__CLEAR,
  textarea: import.meta.env?.RD_THEME_TEXTAREA__TEXTAREA,
  bothResize: import.meta.env?.RD_THEME_TEXTAREA__RESIZE_BOTH,
  horizontalResize: import.meta.env?.RD_THEME_TEXTAREA__RESIZE_HORIZONTAL,
  verticalResize: import.meta.env?.RD_THEME_TEXTAREA__RESIZE_VERTICAL,
}

export type TextareaStyles = typeof textareaStyles & FieldStyles

/** Options for focusing the input after mount. */
export interface TextareaFocusOptions extends FocusOptions {
  /** Delay before focusing, in milliseconds. */
  timeout?: number
}

export type TextareaResize = 'none' | 'both' | 'horizontal' | 'vertical'

/** Props for `<Input>`: field props plus native input behavior. */
export type TextareaProps<T extends string = string, S extends TextareaStyles = TextareaStyles> = Merge<FieldProps<'label', S>, {
  /** Focuses the input after mount; a number or `timeout` delays focusing. */
  autofocus?: boolean | number | TextareaFocusOptions
  /** Shows a clear button while the input has a value. */
  clearable?: ObservableProp<boolean>
  /** Controls user resizing: `'none'`, `'both'`, `'horizontal'` or `'vertical'`. */
  resize?: ObservableProp<TextareaResize>
  /** Width of the textarea; numbers are converted to pixels. */
  width?: ObservableProp<InjectPxValue>
  /** Minimum width of the textarea; numbers are converted to pixels. */
  minWidth?: ObservableProp<InjectPxValue>
  /** Maximum width of the textarea; numbers are converted to pixels. */
  maxWidth?: ObservableProp<InjectPxValue>
  /** Height of the textarea; numbers are converted to pixels. */
  height?: ObservableProp<InjectPxValue>
  /** Minimum height of the textarea; numbers are converted to pixels. */
  minHeight?: ObservableProp<InjectPxValue>
  /** Maximum height of the textarea; numbers are converted to pixels. */
  maxHeight?: ObservableProp<InjectPxValue>
  /** Debounces value updates; `true` uses the default delay. */
  debounce?: ObservableProp<boolean | number>
  /** Disables the input and its field interactions; the value is not submitted with the form. */
  disabled?: ObservableProp<boolean>
  /** Reference to the underlying native input. */
  textareaRef?: HTMLRef<'textarea'>
  /** Maximum number of characters the user can enter; forwarded as the native `maxlength` attribute. */
  maxLength?: ObservableProp<string | number>
  /** Native input name used by forms. */
  name?: ObservableProp<string>
  /** Placeholder text of the native input. */
  placeholder?: ObservableProp<string>
  /** Prevents editing while keeping the input focusable and its value selectable and submitted with the form. */
  readonly?: ObservableProp<boolean>
  /** Marks the input as required, so native form validation blocks submission while it is empty. */
  required?: ObservableProp<boolean>
  /** Current input value. */
  value?: ObservableProp<T>
  /** Called with the new value after input or debounce. */
  onChange?: (newValue: string) => void
}>

/**
 * Text input built on `<Field>` with a clear button, autofocus, debounce, readonly and disabled states.
 * The native `<input>` receives user input; `value` keeps it in sync reactively.
 */
export function TextareaComponent<T extends string = '', S extends TextareaStyles = TextareaStyles> ({
  value = new RDSlot<T>(function inputNoValue () { return '' as T }),
  textareaRef = new Ref<HTMLTextAreaElement>(),
  name,
  placeholder,
  autofocus,
  clearable,
  readonly,
  resize = 'none',
  disabled,
  required,
  debounce,
  maxLength,
  width,
  height,
  minWidth,
  maxWidth,
  minHeight,
  maxHeight,
  style,
  onChange,
  ...props
}: TextareaProps<T, S>) {
  if (typeof value === 'string') {
    const defaultValue = value

    value = new RDSlot(function inputDefaultValue () { return defaultValue })
  }

  const styles = useStyles(textareaStyles, props.class)
  const setValue = getSlotEvent(value, onChange)
  const setDebouncedValue = useDebounceSlotEvent(value, setValue, debounce)

  const root = injectAll([
    styles.root,
    inject(resize, resize => resize === 'none' ? undefined : styles[`${resize}Resize`]),
  ], classes)

  const handleInput = (e: any) => {
    setDebouncedValue?.(e.target.value)
  }

  if (autofocus) {
    const timer = new SyncTimer(() => {
      textareaRef!.value!.focus(typeof autofocus === 'object' ? autofocus : undefined)
    }, typeof autofocus === 'number' ? autofocus : typeof autofocus === 'object' ? autofocus.timeout ?? 0 : 0)

    useClear(() => timer.cancel())
  }

  useEffect(() => {
    new RDSlot(function inputValueEffect () {
      textareaRef.value!.value = use(value)
    }).on()
  })

  const clearContent = inject(clearable, clearable => clearable
    ? (
      <Show when={new RDSlot(function inputCloseIcon () { return Boolean(use(value)) })}>
        <CloseIcon
          onmousedown={(e: Event) => {
            e.preventDefault()
            setValue?.('' as T)
          }}
          class={styles.clear}
        />
      </Show>
      )
    : null,
  )

  return (
    <Field
      element='label'
      interact={inject(disabled, disabled => disabled ? 'disabled' : 'hoverable')}
      filled={() => Boolean(use(value))}
      {...props}
      after={[clearContent, props.after]}
      class={{ ...styles, root }}
      style={{
        width: injectPx(width),
        height: injectPx(height),
        'min-height': injectPx(minHeight),
        'max-height': injectPx(maxHeight),
        'min-width': injectPx(minWidth),
        'max-width': injectPx(maxWidth),
        ...style,
      }}
    >
      <textarea
        required={injectBoolAttr(required)}
        readonly={injectBoolAttr(readonly)}
        disabled={injectBoolAttr(disabled)}
        maxlength={maxLength}
        children={value}
        placeholder={placeholder}
        name={name}
        class={styles.textarea}
        ref={textareaRef}
        oninput={handleInput}
      />
    </Field>
  )
}

export const Textarea = import.meta.env?.RD_UI_TEXTAREA
  ? import.meta.require?.(import.meta.env.RD_UI_TEXTAREA).Textarea as typeof TextareaComponent
  : TextareaComponent
