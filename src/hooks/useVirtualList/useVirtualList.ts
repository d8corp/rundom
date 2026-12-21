import type { Slot } from 'rune-hub'

import { useEffect } from '../useEffect'

import type { ForType } from '../../components'
import type { ObservableProp } from '../../types'
import { RDSlot, Ref, use } from '../../utils'

export interface VirtualListParams<
  L extends ObservableProp<readonly any[]> = ObservableProp<readonly unknown[]>,
> {
  /** Height of a single row in pixels. */
  itemHeight: ObservableProp<number>
  /** Extra rows rendered above and below the viewport. */
  overscan?: ObservableProp<number>
  /** Full list of items to virtualize. */
  list: L
  /** Gap between rows in pixels. */
  gap?: ObservableProp<number>
  /** Scrollable element that acts as the viewport; defaults to `document.documentElement`. */
  scrollbar?: HTMLElement | Ref<HTMLElement>
}

export type VirtualListList = ObservableProp<readonly any[]>
export type VirtualListListBase = ObservableProp<readonly unknown[]>

export interface VirtualListData<
  L extends VirtualListList = VirtualListListBase,
> extends VirtualListParams<L> {
  scroll: Slot<number>
  height: Slot<number>
  heightCount: Slot<number>
  scrollIndex: Slot<number>
  end: Slot<number>
  offsetTop: Slot<string>
  offsetBottom: Slot<string>
  virtualList: Slot<readonly ForType<L>[]>
  itemSize: Slot<number>
}

/**
 * Computes a window of list items that fit the scrollbar viewport.
 * Returns reactive slots for the visible slice and spacer offsets,
 * plus the `ResizeObserver` used for height measurements.
 */
export function useVirtualList<
  L extends VirtualListList = VirtualListListBase,
> ({
  scrollbar = document.documentElement,
  itemHeight,
  gap = 0,
  overscan = 5,
  list,
}: VirtualListParams<L>): VirtualListData<L> {
  const virtualItemSize = () => use(itemHeight) + use(gap)
  const virtualScroll = () => 0
  const virtualHeight = () => 0
  const virtualHeightCount = () => Math.ceil(height.value / itemSize.value) + 1 + use(overscan) * 2
  const virtualScrollIndex = () => Math.max(0, Math.min(((scroll.value / itemSize.value) | 0) - use(overscan), use(list).length - heightCount.value))
  const virtualEnd = () => Math.min(use(list).length, scrollIndex.value + heightCount.value)
  const virtualOffsetTop = () => `${scrollIndex.value * itemSize.value}px`
  const virtualOffsetBottom = () => `${(use(list).length - end.value) * itemSize.value}px`

  const itemSize = new RDSlot(virtualItemSize)
  const scroll = new RDSlot(virtualScroll)
  const height = new RDSlot(virtualHeight)
  const heightCount = new RDSlot(virtualHeightCount)
  const scrollIndex = new RDSlot(virtualScrollIndex)
  const end = new RDSlot(virtualEnd)
  const offsetTop = new RDSlot(virtualOffsetTop)
  const offsetBottom = new RDSlot(virtualOffsetBottom)

  const virtualList = new RDSlot(function virtualList () {
    return use(list).slice(scrollIndex.value, end.value)
  })

  if (typeof window !== 'undefined' && 'ResizeObserver' in window) {
    useEffect(() => {
      const element = scrollbar instanceof Ref ? scrollbar.value : scrollbar

      if (!element) return

      const resizeObserver = new ResizeObserver(entries => {
        for (const entry of entries) {
          height.set(entry.target.clientHeight)
        }
      })

      resizeObserver.observe(element)

      return () => {
        resizeObserver.disconnect()
      }
    })
  } else {
    useEffect(() => {
      const element = scrollbar instanceof Ref ? scrollbar.value : scrollbar

      if (!element) return

      height.set(element.clientHeight)
    })
  }

  useEffect(() => {
    const element = scrollbar instanceof Ref ? scrollbar.value : scrollbar

    if (!element) return

    const listener = () => {
      scroll.set(element.scrollTop)
    }

    element.addEventListener('scroll', listener)
    listener()

    return () => {
      element.removeEventListener('scroll', listener)
    }
  })

  return {
    scroll,
    height,
    heightCount,
    scrollIndex,
    end,
    offsetTop,
    offsetBottom,
    virtualList,
    itemHeight,
    list,
    gap,
    scrollbar,
    itemSize,
  }
}
