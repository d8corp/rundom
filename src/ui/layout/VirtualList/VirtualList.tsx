import type { Slot } from 'rune-hub'

import type { ForKey, ForType, GetForKey } from '../../../components'
import { For } from '../../../components'
import { parentContext } from '../../../constants'
import type {
  HTMLStyleProps,
  VirtualListData,
  VirtualListList,
  VirtualListListBase,
  VirtualListParams,
} from '../../../hooks'
import { useStyles, useVirtualList } from '../../../hooks'
import { addUiCSS, getElement, Ref } from '../../../utils'

if (import.meta.env?.RD_THEME_VIRTUAL_LIST) {
  addUiCSS(import.meta.env.RD_THEME_VIRTUAL_LIST, 'virtual-list')
}

export const virtualListStyles = {
  root: import.meta.env?.RD_THEME_VIRTUAL_LIST__ROOT,
}

export type VirtualListStyles = typeof virtualListStyles

export interface VirtualListRenderParams<
  L extends VirtualListList = VirtualListListBase,
  K extends ForKey<L> = ForKey<L>,
> {
  value: ForKey<L> extends K ? ForType<L> : Slot<ForType<L>>
  index: Slot<number>
  key: GetForKey<ForType<L>, K>
  data: VirtualListData<L>
}

/** Renders every row of the visible window. */
export type VirtualListRender<
  L extends VirtualListList = VirtualListListBase,
  K extends ForKey<L> = ForKey<L>,
> = (params: VirtualListRenderParams<L, K>) => JSX.Element

export interface VirtualListProps<
  L extends VirtualListList = VirtualListListBase,
  K extends ForKey<L> = ForKey<L>,
  S extends VirtualListStyles = VirtualListStyles,
> extends Omit<HTMLStyleProps<'div', S>, 'children'>, VirtualListParams<L> {
  /** Field name or function that identifies each row. */
  key?: K
  /** Renders every visible row. */
  children: VirtualListRender<L, K>
}

/**
 * Virtualized list container: a `<div>` around `<For>`.
 * Uses `useVirtualList` to render only the rows that fit the scrollbar
 * and pads the container with the measured offsets.
 */
export function VirtualListComponent<
  L extends VirtualListList = VirtualListListBase,
  K extends ForKey<L> = ForKey<L>,
  S extends VirtualListStyles = VirtualListStyles,
> ({
  list,
  itemHeight,
  gap,
  key,
  children,
  style,
  overscan,
  scrollbar,
  ...props
}: VirtualListProps<L, K, S>) {
  if (!scrollbar) {
    const parent = getElement(parentContext.get())

    if (parent instanceof HTMLElement) {
      scrollbar = parent
    }
  }

  if (!(scrollbar instanceof HTMLElement) && !(scrollbar instanceof Ref)) {
    throw Error('VirtualListComponent MUST BE in HTMLElement')
  }

  const styles = useStyles(virtualListStyles, props.class)

  const data = useVirtualList({
    list,
    itemHeight,
    gap,
    scrollbar,
    overscan,
  })

  const { virtualList, offsetTop, offsetBottom } = data

  return (
    <div
      {...props}
      class={styles.root}
      style={{
        'padding-top': offsetTop,
        'padding-bottom': offsetBottom,
        ...style,
      }}
    >
      <For of={virtualList} key={key}>
        {(value, index, key) => children({
          value,
          index,
          key,
          data,
        })}
      </For>
    </div>
  )
}

export const VirtualList = import.meta.env?.RD_UI_VIRTUAL_LIST
  ? import.meta.require?.(import.meta.env.RD_UI_VIRTUAL_LIST).VirtualList as typeof VirtualListComponent
  : VirtualListComponent
