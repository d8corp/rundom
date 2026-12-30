import type { DynamicProps, DynamicType } from '../../../components'
import { Dynamic } from '../../../components'
import type { Merge, ObservableProp } from '../../../types'
import { inject, injectAll, injectAsIs } from '../../../utils'
import type { FlexAlign } from '../../primitive/Flex/Flex'

/** A grid line: a number is a line number, a string is used as is (`span 2`, `1 / span 2`). */
export type GridLine = number | string

/** A grid placement: a single line or a `[start, end]` tuple. */
export type GridPlacement = GridLine | [GridLine, GridLine]

/** Alignment of a grid item inside its cell along the block axis (`align-self`). */
export type GridAlignSelf = FlexAlign | 'auto'

/** Alignment of a grid item inside its cell along the inline axis (`justify-self`). */
export type GridJustifySelf = GridAlignSelf | 'left' | 'right'

export interface BaseGridItemProps {
  /** Block-axis alignment of the item inside its cell (`align-self`). */
  alignSelf?: ObservableProp<GridAlignSelf | undefined>
  /** Named area (`grid-area`). */
  area?: ObservableProp<string | undefined>
  /** Column placement (`grid-column`): a line number, CSS as is, or a `[start, end]` tuple. */
  column?: ObservableProp<GridPlacement | undefined>
  /** Number of columns to span; applies when `column` is a number or not set. */
  columnSpan?: ObservableProp<number | undefined>
  /** Inline-axis alignment of the item inside its cell (`justify-self`). */
  justifySelf?: ObservableProp<GridJustifySelf | undefined>
  /** Order of the item inside the grid (`order`). */
  order?: ObservableProp<number | undefined>
  /** Row placement (`grid-row`): a line number, CSS as is, or a `[start, end]` tuple. */
  row?: ObservableProp<GridPlacement | undefined>
  /** Number of rows to span; applies when `row` is a number or not set. */
  rowSpan?: ObservableProp<number | undefined>
}

/**
 * Props for `<GridItem>`: native props of the rendered element plus grid placement props.
 * @experimental
 */
export type GridItemProps<T extends DynamicType = 'div'> = Merge<DynamicProps<T>, BaseGridItemProps>

const toPlacement = (placement: GridPlacement | undefined, span: number | undefined) => {
  if (placement === undefined) {
    return span === undefined ? undefined : `span ${span}`
  }

  if (Array.isArray(placement)) {
    return `${placement[0]} / ${placement[1]}`
  }

  if (typeof placement === 'number' && span !== undefined) {
    return `${placement} / span ${span}`
  }

  return String(placement)
}

/**
 * Element of a `<Grid>` that places itself in cells with inline styles.
 * Accepts any HTML/SVG tag or component through `as`.
 * @experimental
 */
export function GridItemComponent<T extends DynamicType = 'div'> ({
  alignSelf,
  area,
  column,
  columnSpan,
  justifySelf,
  order,
  row,
  rowSpan,
  style,
  class: className,
  ...props
}: GridItemProps<T>) {
  return (
    <Dynamic<T>
      {...props as DynamicProps<T>}
      class={className}
      style={{
        'align-self': injectAsIs(alignSelf),
        'grid-area': injectAsIs(area),
        'grid-column': injectAll([column, columnSpan], ([column, columnSpan]) => toPlacement(column, columnSpan)),
        'grid-row': injectAll([row, rowSpan], ([row, rowSpan]) => toPlacement(row, rowSpan)),
        'justify-self': injectAsIs(justifySelf),
        order: inject(order, order => order === undefined ? undefined : String(order)),
        ...style,
      }}
    />
  )
}

export const GridItem = import.meta.env?.RD_UI_GRID_ITEM
  ? import.meta.require?.(import.meta.env.RD_UI_GRID_ITEM).GridItem as typeof GridItemComponent
  : GridItemComponent
