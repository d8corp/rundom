import { classes } from 'html-classes'

import type { ForKey, ForType, GetForKey } from '../../../components'
import { Show } from '../../../components'
import {
  useDebounceSlotEvent,
  useStyles,
} from '../../../hooks'
import type { Assign, JSXElement, ObservableProp } from '../../../types'
import { addUiCSS, getSlotEvent, inject, injectAll, RDSlot, Ref, use } from '../../../utils'
import type {
  OptionsSelected,
  OptionsValues,
} from '../../controls'
import { Arrow } from '../../feedback'
import { CloseIcon } from '../../icons'
import type { DropdownProps, DropdownStyles } from '../../popup'
import { Dropdown, popoverClickAdapter, popoverClickOpenAdapter } from '../../popup'
import type { BoxProps, BoxStyles } from '../../primitive'
import { Box } from '../../primitive'
import { Text } from '../../typography'

if (import.meta.env?.RD_THEME_SELECT) {
  addUiCSS(import.meta.env.RD_THEME_SELECT, 'select')
}

export const selectStyles = {
  root: import.meta.env?.RD_THEME_SELECT__ROOT,
  arrow: import.meta.env?.RD_THEME_SELECT__ARROW,
  opened: import.meta.env?.RD_THEME_SELECT__OPENED,
  popover: import.meta.env?.RD_THEME_SELECT__POPOVER,
  input: import.meta.env?.RD_THEME_SELECT__INPUT,
  clear: import.meta.env?.RD_THEME_SELECT__CLEAR,
}

export type SelectStyles = typeof selectStyles & BoxStyles & DropdownStyles

export type SelectOnSelect<
  V extends boolean = false,
  T extends OptionsValues<V> = OptionsValues<V>,
  M extends boolean = false,
  K extends ForKey<T> = ForKey<T>,
  E = undefined,
> = (selected: OptionsSelected<ForType<T>, M, K, E>) => void

export type SelectPropsDropdown<
  V extends boolean = false,
  T extends OptionsValues<V> = OptionsValues<V>,
  M extends boolean = false,
  K extends ForKey<T> = ForKey<T>,
  E = undefined,
> = Pick<DropdownProps<V, T, M, K, E>,
  | 'virtual'
  | 'values'
  | 'key'
  | 'selected'
  | 'multiple'
  | 'opened'
  | 'size'
  | 'emptyValue'
  | 'onChangeOpened'
>

/**
 * Props forwarded to the `<Dropdown>` inside `<Select>`.
 * The list data, selection, trigger and styling props are excluded because the select controls them.
 */
export type SelectDropdownProps<
  V extends boolean = false,
  T extends OptionsValues<V> = OptionsValues<V>,
  M extends boolean = false,
  K extends ForKey<T> = ForKey<T>,
  E = undefined,
> = Partial<DropdownProps<V, T, M, K, E>>

/** Props for `<Select>`: field props plus the options list and the search field. */
export type SelectProps<
  V extends boolean = false,
  T extends OptionsValues<V> = OptionsValues<V>,
  M extends boolean = false,
  K extends ForKey<T> = ForKey<T>,
  E = undefined,
  S extends SelectStyles = SelectStyles,
> = Assign<[BoxProps<'label', S>, SelectPropsDropdown<V, T, M, K, E>, {
  /** Shows a clear button while a value selected. */
  clearable?: ObservableProp<boolean>
  searchable?: ObservableProp<boolean>
  /** Debounces search updates; `true` uses the default delay. */
  debounce?: ObservableProp<boolean | number>
  /** Current query of the search field; a `Slot` makes it controllable. */
  search?: ObservableProp<string>
  /** Debounces the query and `onSearch`; `true` uses the default delay. */
  searchDebounce?: ObservableProp<boolean | number>
  /** Content shown in the field while nothing is selected. */
  placeholder?: ObservableProp<string>
  /** Renders the selected value inside the field. */
  children?: JSXElement
  /** Extra props forwarded to the inner dropdown. */
  dropdownProps?: SelectDropdownProps<V, T, M, K, E>
  /** Called with the search query after typing or debounce. */
  onSearch?: (query: string) => void
  onSelect?: SelectOnSelect<V, T, M, K, E>
  renderOption?: DropdownProps<V, T, M, K, E>['children']
}]>

/**
 * Select field built on `<Field>` and `<Dropdown>` with a search input inside the list.
 * The search itself is external: `<Select>` reports the query through `onSearch`
 * and renders the `values` it receives, so the list can be filtered locally or loaded from an API.
 * The query is cleared and `onSearch` receives an empty string every time the list opens.
 */
export function SelectComponent<
  V extends boolean = false,
  T extends OptionsValues<V> = OptionsValues<V>,
  M extends boolean = false,
  K extends ForKey<T> = ForKey<T>,
  E = undefined,
  S extends SelectStyles = SelectStyles,
> ({
  values,
  key,
  multiple,
  selected = new RDSlot(() => (use(multiple) ? [] : undefined)) as ObservableProp<OptionsSelected<ForType<T>, M, K, E>>,
  size = 'm',
  placeholder,
  search = '',
  renderOption,
  onSearch,
  debounce,
  clearable,
  searchable = Boolean(search || onSearch),
  onSelect,
  emptyValue,
  children = injectAll([selected, multiple], ([selected, multiple]) => multiple ? (selected as any[]).map(String).join(', ') : selected === emptyValue ? undefined : String(selected)),
  opened = new RDSlot(() => false),
  onkeyup,
  onChangeOpened,
  dropdownProps,
  ref = new Ref<HTMLLabelElement>(),
  ...props
}: SelectProps<V, T, M, K, E, S>) {
  const styles = useStyles(selectStyles, props.class)
  const setSearch = getSlotEvent(search, onSearch)
  const setSelected = getSlotEvent(selected, onSelect)
  const setDebounceSearch = search ? useDebounceSlotEvent(search, setSearch, debounce) : undefined
  const setOpened = getSlotEvent(opened, onChangeOpened)

  const filled = new RDSlot(function selectFilled () {
    if (use(multiple)) {
      return Boolean((use(selected) as GetForKey<ForType<T>, K>[]).length)
    }

    return use(selected) !== undefined
  })

  const handleChangeOpened = (opened: boolean) => {
    setOpened?.(opened)

    if (opened) {
      setSearch?.('')
    }
  }

  const renderPlaceholder = () => {
    if (filled.value) return

    const currentPlaceholder = use(placeholder)

    return currentPlaceholder ? <Text>{currentPlaceholder}</Text> : undefined
  }

  const handleKeyPress = (e: KeyboardEvent) => {
    onkeyup?.(e)

    if (e.key === 'Enter' && !use(opened)) {
      ref.value?.click()
    }

    if (e.key === 'Escape' && use(opened)) {
      setOpened?.(false)
      ref.value?.focus()
    }
  }

  const content = searchable
    ? (
      <Show when={opened} fallback={renderPlaceholder}>
        <input
          ref:value={search}
          class={styles.input}
          placeholder={placeholder}
          oninput={(e: any) => setDebounceSearch?.(e.target.value)}
        />
      </Show>
      )
    : renderPlaceholder

  const clearContent = inject(clearable, clearable => clearable
    ? (
      <Show when={filled}>
        <CloseIcon
          onmousedown={(e: Event) => {
            e.preventDefault()

            if (use(search)) {
              setSearch?.('')
            } else {
              setSelected?.((use(multiple) ? [] : emptyValue) as any)
            }
          }}
          class={styles.clear}
        />
      </Show>
      )
    : null,
  )

  return (
    <Box
      element='label'
      view='surface'
      level='block'
      tabindex={0}
      interact='clickable'
      {...props}
      onkeyup={handleKeyPress}
      ref={ref}
      size={size}
      class={{ ...styles, root: injectAll([styles.root, inject(opened, opened => opened && styles.opened)], classes) }}
    >
      {children}
      {content}
      {clearContent}
      <Arrow
        direction={inject(opened, opened => opened ? 'top' : 'down')}
        class={styles.arrow}
        onmousedown={(e: Event) => {
          e.preventDefault()

          setOpened?.(!use(opened))
        }}
      />
      <Dropdown
        placement='vertical-auto'
        values={values}
        key={key}
        selected={selected}
        size={size}
        multiple={multiple}
        onSelect={setSelected}
        opened={opened}
        onChangeOpened={handleChangeOpened}
        children={renderOption}
        class={styles.popover}
        emptyValue={emptyValue}
        adapter={searchable ? popoverClickOpenAdapter : popoverClickAdapter}
        {...dropdownProps}
      />
    </Box>
  )
}

export const Select = import.meta.env?.RD_UI_SELECT
  ? import.meta.require?.(import.meta.env.RD_UI_SELECT).Select as typeof SelectComponent
  : SelectComponent
