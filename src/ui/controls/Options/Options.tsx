import { classes } from 'html-classes'
import { Slot } from 'rune-hub'

import type { OptionProps } from '../Option'
import { Option } from '../Option'

import type { DynamicProps, ForIndex, ForKey, ForOf, ForType, ForValue, GetForKey } from '../../../components'
import { For } from '../../../components'
import type {
  VirtualListData,
  VirtualListList,
} from '../../../hooks'
import type { Merge, ObservableProp, SMLSize } from '../../../types'
import { addUiCSS, getSlotEvent, inject, injectAll, Ref, use } from '../../../utils'
import type { ScrollbarProps } from '../../layout'
import { Scrollbar, VirtualList } from '../../layout'

export type OptionsValues<V extends boolean = false> = V extends true ? VirtualListList : ForOf

export type OptionsValue<
  V extends boolean = false,
  T extends OptionsValues<V> = OptionsValues<V>,
  K extends ForKey<T> = ForKey<T>,
> = V extends true ? Slot<ForType<T>> : ForValue<T, K>

export type OptionsIndex<
  V extends boolean = false,
  T extends OptionsValues<V> = OptionsValues<V>,
> = V extends true ? Slot<number> : ForIndex<T>

export type OptionsVirtualData<
  V extends boolean = false,
  T extends OptionsValues<V> = OptionsValues<V>,
> = V extends true ? T extends VirtualListList ? VirtualListData<T> : undefined : undefined

export interface OptionsRenderParams<
  V extends boolean = false,
  T extends OptionsValues<V> = OptionsValues<V>,
  K extends ForKey<T> = ForKey<T>,
> {
  props: OptionProps,
  value: OptionsValue<V, T, K>,
  index: OptionsIndex<V, T>,
  key: GetForKey<ForType<T>, K>,
  data: OptionsVirtualData<V, T>,
}

export type RenderOption<
  V extends boolean = false,
  T extends OptionsValues<V> = OptionsValues<V>,
  K extends ForKey<T> = ForKey<T>,
> = (params: OptionsRenderParams<V, T, K>) => JSX.Element

export type OptionsOnSelect<
  V extends boolean = false,
  T extends OptionsValues<V> = OptionsValues<V>,
  M extends boolean = false,
  K extends ForKey<T> = ForKey<T>,
> = (selected: OptionsSelected<ForType<T>, M, K, never>) => void

export type OptionsSelected<
  T,
  M extends boolean,
  K extends ForKey<T[]>,
  E = undefined,
> = M extends true ? GetForKey<T, K>[] : GetForKey<T, K> | NoInfer<E>

if (import.meta.env?.RD_THEME_OPTIONS) {
  addUiCSS(import.meta.env.RD_THEME_OPTIONS, 'options')
}

export const optionsStyles = {
  root: import.meta.env?.RD_THEME_OPTIONS__ROOT,
  options: import.meta.env?.RD_THEME_OPTIONS__OPTIONS,
  m: import.meta.env?.RD_THEME_OPTIONS__M,
  s: import.meta.env?.RD_THEME_OPTIONS__S,
  l: import.meta.env?.RD_THEME_OPTIONS__L,
}

export type OptionsStyles = typeof optionsStyles

export const optionSizeMap = {
  s: Number(import.meta.env?.RD_UI_OPTIONS__S ?? 34),
  m: Number(import.meta.env?.RD_UI_OPTIONS__M ?? 34),
  l: Number(import.meta.env?.RD_UI_OPTIONS__L ?? 34),
}

export const optionGapMap = {
  s: Number(import.meta.env?.RD_UI_OPTIONS__GAP_S ?? 4),
  m: Number(import.meta.env?.RD_UI_OPTIONS__GAP_M ?? 4),
  l: Number(import.meta.env?.RD_UI_OPTIONS__GAP_L ?? 4),
}

export const baseRenderOption = ({ props }: OptionsRenderParams) => <Option {...props} />

export type OptionsProps<
  V extends boolean = false,
  T extends OptionsValues<V> = OptionsValues<V>,
  M extends boolean = false,
  K extends ForKey<T> = ForKey<T>,
  E = undefined,
> = Merge<DynamicProps<'div'>, {
  /** Values rendered as selectable rows. */
  values: T
  /** Field name or function that identifies each row. */
  key?: K
  emptyValue?: E
  /** Selected value, or an array of values when `multiple` is set. */
  selected?: ObservableProp<OptionsSelected<ForType<T>, M, K, E>>
  /** Row size. */
  size?: ObservableProp<SMLSize>
  /** Allows selecting several rows at once. */
  multiple?: ObservableProp<M>
  /** Called after the selection changes. */
  onSelect?: OptionsOnSelect<V, T, M, K>
  /** Replaces the default row renderer. */
  children?: RenderOption<V, T, K>
  virtual?: V
  /** Extra rows rendered above and below the viewport. */
  overscan?: ObservableProp<number>
  /** Extra props forwarded to the inner `<Scrollbar>`. */
  scrollbarProps?: Partial<Omit<ScrollbarProps, 'children'>>
}>

/**
 * Virtualized list of `<Option>` rows inside a `<Scrollbar>`.
 * Supports single and multiple selection and a custom row renderer.
 */
export function OptionsComponent<
  V extends boolean = false,
  T extends OptionsValues<V> = OptionsValues<V>,
  M extends boolean = false,
  K extends ForKey<T> = ForKey<T>,
  E = undefined,
> ({
  values,
  ref = new Ref<HTMLDivElement>(),
  size = 'm',
  key,
  children = baseRenderOption as unknown as RenderOption<V, T, K>,
  multiple,
  emptyValue,
  selected = new Slot(() => (use(multiple) ? [] : emptyValue) as OptionsSelected<ForType<T>, M, K, E>),
  onSelect,
  virtual,
  overscan,
  scrollbarProps,
  class: className,
  ...props
}: OptionsProps<V, T, M, K, E>) {
  const root = injectAll([
    optionsStyles.root,
    inject(size, size => optionsStyles[size]),
    className,
  ], classes)

  const setSelected = getSlotEvent(selected, onSelect)

  const getOptionProps = (key: GetForKey<ForType<T>, K>): OptionProps => {
    return {
      selected: () => {
        return use(multiple) ? Boolean((use(selected) as OptionsSelected<ForType<T>, true, K, E>)?.includes(key)) : key === use(selected)
      },
      size,
      children: String(key),
      onclick: () => {
        if (use(multiple)) {
          const currentSelected = use(selected) as OptionsSelected<ForType<T>, true, K, E>

          if (currentSelected.includes(key)) {
            setSelected?.(currentSelected.filter(v => v !== key) as any)
          } else {
            setSelected?.([...currentSelected, key] as any)
          }
        } else {
          setSelected?.(key as any)
        }
      },
    }
  }

  const content = virtual
    ? (
      <VirtualList
        list={values as VirtualListList}
        scrollbar={ref}
        itemHeight={inject(size, size => optionSizeMap[size])}
        gap={inject(size, size => optionGapMap[size])}
        key={key}
        class={optionsStyles.options}
        overscan={overscan}
      >
        {({ data, value, index, key }) => children({
          props: getOptionProps(key),
          value: value as OptionsValue<V, T, K>,
          index: index as OptionsIndex<V, T>,
          key,
          data: data as OptionsVirtualData<V, T>,
        })}
      </VirtualList>
      )
    : (
      <For of={values} key={key}>
        {(value, index, optionKey) => children({
          props: getOptionProps(optionKey),
          value,
          index: index as OptionsIndex<V, T>,
          key: optionKey,
          data: undefined as OptionsVirtualData<V, T>,
        })}
      </For>
      )

  return (
    <Scrollbar
      {...props}
      ref={ref}
      class={root}
      {...scrollbarProps}
    >
      {content}
    </Scrollbar>
  )
}

export const Options = import.meta.env?.RD_UI_OPTIONS
  ? import.meta.require?.(import.meta.env.RD_UI_OPTIONS).Options as typeof OptionsComponent
  : OptionsComponent
