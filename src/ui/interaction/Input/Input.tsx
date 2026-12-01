import SyncTimer from 'sync-timer'

import { Show } from '../../../components'
import { useClear, useDebounceSlotEvent, useEffect, useStyles } from '../../../hooks'
import type { BaseElementProps, HTMLRef, Merge, ObservableProp } from '../../../types'
import { addUiCSS, getSlotEvent, inject, injectBoolAttr, RDSlot, Ref, use } from '../../../utils'
import type { FieldProps, FieldStyles } from '../../block'
import { Field } from '../../block'
import { CloseIcon } from '../../icons'

const transform = import.meta.env?.RD_THEME__TRANSFORM__INPUT &&
  import.meta.require?.(import.meta.env.RD_THEME__TRANSFORM__INPUT).default

if (import.meta.env?.RD_THEME_INPUT) {
  addUiCSS(import.meta.env.RD_THEME_INPUT, 'input')
}

export const inputStyles = {
  root: import.meta.env?.RD_THEME_INPUT__ROOT,
  clear: import.meta.env?.RD_THEME_INPUT__CLEAR,
  input: import.meta.env?.RD_THEME_INPUT__INPUT,
}

export type InputStyles = typeof inputStyles & FieldStyles

/** Options for focusing the input after mount. */
export interface InputFocusOptions extends FocusOptions {
  /** Delay before focusing, in milliseconds. */
  timeout?: number
}

/** Props for `<Input>`: field props plus native input behavior. */
export type InputProps<T extends string = string, S extends InputStyles = InputStyles> = Merge<FieldProps<'label', S>, {
  /** Focuses the input after mount; a number or `timeout` delays focusing. */
  autofocus?: boolean | number | InputFocusOptions
  /** Shows a clear button while the input has a value. */
  clearable?: ObservableProp<boolean>
  /** Debounces value updates; `true` uses the default delay. */
  debounce?: ObservableProp<boolean | number>
  /** Disables the input and its field interactions; the value is not submitted with the form. */
  disabled?: ObservableProp<boolean>
  /** Reference to the underlying native input. */
  inputRef?: HTMLRef<'input'>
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
  /** Native input type, `'text'` by default; changes the browser keyboard, validation and UI. */
  type?: BaseElementProps<'input'>['type']
  /** Current input value. */
  value?: ObservableProp<T>
  /** Called with the new value after input or debounce. */
  onChange?: (newValue: string) => void
}>

/**
 * Text input built on `<Field>` with a clear button, autofocus, debounce, readonly and disabled states.
 * The native `<input>` receives user input; `value` keeps it in sync reactively.
 */
export function InputComponent<T extends string = '', S extends InputStyles = InputStyles> ({
  value = new RDSlot<T>(function inputNoValue () { return '' as T }),
  inputRef = new Ref<HTMLInputElement>(),
  name,
  placeholder,
  autofocus,
  clearable,
  readonly,
  disabled,
  required,
  debounce,
  maxLength,
  type,
  onChange,
  ...props
}: InputProps<T, S>) {
  if (typeof value === 'string') {
    const defaultValue = value

    value = new RDSlot(function inputDefaultValue () { return defaultValue })
  }

  const styles = useStyles(inputStyles, props.class)
  const setValue = getSlotEvent(value, onChange)
  const setDebouncedValue = useDebounceSlotEvent(value, setValue, debounce)

  const handleInput = (e: any) => {
    setDebouncedValue?.(e.target.value)
  }

  if (autofocus) {
    const timer = new SyncTimer(() => {
      inputRef!.value!.focus(typeof autofocus === 'object' ? autofocus : undefined)
    }, typeof autofocus === 'number' ? autofocus : typeof autofocus === 'object' ? autofocus.timeout ?? 0 : 0)

    useClear(() => timer.cancel())
  }

  useEffect(() => {
    new RDSlot(function inputValueEffect () {
      inputRef.value!.value = use(value)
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
      class={styles}
    >
      <input
        required={injectBoolAttr(required)}
        readonly={injectBoolAttr(readonly)}
        disabled={injectBoolAttr(disabled)}
        type={type}
        maxlength={maxLength}
        value={value}
        placeholder={placeholder}
        name={name}
        class={styles.input}
        ref={inputRef}
        oninput={handleInput}
      />
    </Field>
  )
}

export const Input = transform
  ? transform(InputComponent) as typeof InputComponent
  : InputComponent
