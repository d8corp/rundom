import type { PopoverProps, PopoverStyles } from '../Popover'
import { Popover } from '../Popover'

import type { ForKey, ForType } from '../../../components'
import {
  useStyles,
} from '../../../hooks'
import type { Assign, JSXElement } from '../../../types'
import { addUiCSS, getSlotEvent, inject, RDSlot, use } from '../../../utils'
import type { OptionsOnSelect, OptionsProps, OptionsSelected, OptionsValues } from '../../controls'
import { Options } from '../../controls'

if (import.meta.env?.RD_THEME_DROPDOWN) {
  addUiCSS(import.meta.env.RD_THEME_DROPDOWN, 'dropdown')
}

export const dropdownStyles = {
  root: import.meta.env?.RD_THEME_DROPDOWN__ROOT,
}

export type DropdownStyles = typeof dropdownStyles & PopoverStyles

export type DropdownPropsOptions<
  V extends boolean = false,
  T extends OptionsValues<V> = OptionsValues<V>,
  M extends boolean = false,
  K extends ForKey<T> = ForKey<T>,
  E = undefined,
> = Pick<OptionsProps<V, T, M, K, E>,
  | 'virtual'
  | 'values'
  | 'key'
  | 'emptyValue'
  | 'selected'
  | 'multiple'
  | 'onSelect'
  | 'children'
  | 'size'
>

/**
 * Props forwarded to the `<Options>` list inside `<Dropdown>`.
 * The selection props are excluded because the dropdown controls them.
 */
export type DropdownOptionsProps<
  V extends boolean = false,
  T extends OptionsValues<V> = OptionsValues<V>,
  M extends boolean = false,
  K extends ForKey<T> = ForKey<T>,
> = Partial<OptionsProps<V, T, M, K>>

/**
 * Props for `<Dropdown>`: popover props plus the options list props.
 */
export type DropdownProps<
  V extends boolean = false,
  T extends OptionsValues<V> = OptionsValues<V>,
  M extends boolean = false,
  K extends ForKey<T> = ForKey<T>,
  E = undefined,
  S extends DropdownStyles = DropdownStyles,
> = Assign<[PopoverProps<S>, DropdownPropsOptions<V, T, M, K, E>, {
  /** Content rendered before the list, inside the popover. */
  before?: JSXElement
  /** Content rendered after the list, inside the popover. */
  after?: JSXElement
  /** Extra props forwarded to the inner `<Options>` list. */
  optionsProps?: DropdownOptionsProps<V, T, M, K>
}]>

/**
 * Popover that contains an `<Options>` list.
 * Inherits the positioning, triggers and open state of `<Popover>`
 * and the selection behavior of `<Options>`.
 */
export function DropdownComponent<
  V extends boolean = false,
  T extends OptionsValues<V> = OptionsValues<V>,
  M extends boolean = false,
  K extends ForKey<T> = ForKey<T>,
  E = undefined,
  S extends DropdownStyles = DropdownStyles,
> ({
  values,
  virtual,
  key,
  multiple,
  selected = new RDSlot(() => (use(multiple) ? [] : undefined) as OptionsSelected<ForType<T>, M, K, E>),
  size,
  onSelect,
  children,
  before,
  after,
  height,
  style,
  emptyValue,
  optionsProps,
  opened = new RDSlot(() => false),
  onChangeOpened,
  ...props
}: DropdownProps<V, T, M, K, E, S>) {
  const styles = useStyles(dropdownStyles, props.class)
  const setOpened = getSlotEvent(opened, onChangeOpened)

  const handleSelect: OptionsOnSelect<V, T, M, K> = selected => {
    onSelect?.(selected)

    if (!use(multiple)) {
      setOpened?.(false)
    }
  }

  return (
    <Popover
      vertical
      {...props}
      style={{
        'max-height': inject(height, height => typeof height === 'number' ? `${height}px` : height),
        ...style,
      }}
      opened={opened}
      onChangeOpened={onChangeOpened}
      class={styles}
    >
      {before}
      <Options
        values={values}
        key={key}
        virtual={virtual}
        selected={selected}
        size={size}
        multiple={multiple}
        onSelect={handleSelect}
        children={children}
        emptyValue={emptyValue}
        {...optionsProps}
      />
      {after}
    </Popover>
  )
}

export const Dropdown = import.meta.env?.RD_UI_DROPDOWN
  ? import.meta.require?.(import.meta.env.RD_UI_DROPDOWN).Dropdown as typeof DropdownComponent
  : DropdownComponent
