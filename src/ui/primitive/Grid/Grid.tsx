import { classes } from 'html-classes'

import type { FlexAlign, FlexGap, FlexJustify, FlexPadding } from '../Flex/Flex'

import type { DynamicProps, DynamicType } from '../../../components'
import { Dynamic } from '../../../components'
import type {
  GlobalCSSValue,
  Merge,
  ObservableProp,
} from '../../../types'
import { addUiCSS, inject, injectAll, injectAsIs } from '../../../utils'

if (import.meta.env?.RD_THEME_GRID) {
  addUiCSS(import.meta.env.RD_THEME_GRID, 'grid')
}

const gridStyles = {
  root: import.meta.env?.RD_THEME_GRID__ROOT,
  columnFlow: import.meta.env?.RD_THEME_GRID__COLUMN_FLOW,
  dense: import.meta.env?.RD_THEME_GRID__DENSE,
  inline: import.meta.env?.RD_THEME_GRID__INLINE,
}

/** A number is in pixels, a string is used as is (`1fr`, `auto`, `minmax(...)`). */
export type GridTrack = number | string
export type GridFlow = 'column' | 'row'

/** A number is a count of equal tracks, an array is a list of track sizes. */
export type GridTemplate = number | GridTrack[] | 'none' | 'subgrid' | GlobalCSSValue | (string & {})

export type GridJustifyItems = FlexAlign | 'left' | 'right'

export interface BaseGridProps {
  /** Block-axis alignment of items (`align-items`). */
  alignItems?: ObservableProp<FlexAlign | undefined>
  /** Distribution of rows (`align-content`). */
  alignContent?: ObservableProp<FlexJustify | undefined>
  /** Named areas, one string per row (`grid-template-areas`). */
  areas?: ObservableProp<string[] | undefined>
  /** Size of implicit columns (`grid-auto-columns`). */
  autoColumns?: ObservableProp<GridTrack | undefined>
  /** Size of implicit rows (`grid-auto-rows`). */
  autoRows?: ObservableProp<GridTrack | undefined>
  /** Explicit columns (`grid-template-columns`). */
  columns?: ObservableProp<GridTemplate | undefined>
  /** Fills holes with smaller items (`grid-auto-flow: dense`). */
  dense?: ObservableProp<boolean | undefined>
  /** Flex grow value when the grid is a flex item; `true` behaves like `1`. */
  flex?: ObservableProp<number | boolean | undefined>
  /** Gap between cells: a number or a `[row, column]` tuple in pixels. */
  gap?: ObservableProp<FlexGap | undefined>
  /** Renders `display: inline-grid` instead of `display: grid`. */
  inline?: ObservableProp<boolean | undefined>
  /** Distribution of columns (`justify-content`). */
  justifyContent?: ObservableProp<FlexJustify | undefined>
  /** Inline-axis alignment of items (`justify-items`). */
  justifyItems?: ObservableProp<GridJustifyItems | undefined>
  /** Padding in pixels: a number or CSS-like array of 1–4 values. */
  padding?: ObservableProp<FlexPadding | undefined>
  /** Explicit rows (`grid-template-rows`). */
  rows?: ObservableProp<GridTemplate | undefined>
  flow?: ObservableProp<GridFlow>
}

/**
 * Props for `<Grid>`: native props of the rendered element plus grid layout props.
 * @experimental
 * */
export type GridProps<T extends DynamicType = 'div'> = Merge<DynamicProps<T>, BaseGridProps>

const toSize = (value: GridTrack | undefined) =>
  typeof value === 'number' ? `${value}px` : value

const toTemplate = (value: GridTemplate | undefined) => {
  if (typeof value === 'number') return `repeat(${value}, minmax(0, 1fr))`
  if (Array.isArray(value)) return value.map(toSize).join(' ')

  return value
}

/**
 * Layout primitive that renders a grid container.
 * Accepts any HTML/SVG tag or component through `as` and applies layout props as inline styles.
 * Pass `as={Link}` to render a link and accept link props.
 * @experimental
 */
export function GridComponent<T extends DynamicType = 'div'> ({
  alignItems,
  alignContent,
  areas,
  autoColumns,
  autoRows,
  columns,
  dense,
  flex,
  gap,
  inline,
  justifyContent,
  justifyItems,
  padding,
  rows,
  flow = 'row',
  style,
  class: className,
  ...props
}: GridProps<T>) {
  const root = injectAll([
    gridStyles.root,
    inject(flow, flow => flow === 'column' ? gridStyles.columnFlow : undefined),
    inject(dense, dense => dense && gridStyles.dense),
    inject(inline, inline => inline && gridStyles.inline),
    className,
  ], classes)

  return (
    <Dynamic<T>
      {...props as DynamicProps<T>}
      class={root}
      style={{
        'grid-template-columns': inject(columns, toTemplate),
        'grid-template-rows': inject(rows, toTemplate),
        'grid-template-areas': inject(areas, areas => areas?.map(row => `"${row}"`).join(' ')),
        'grid-auto-columns': inject(autoColumns, toSize),
        'grid-auto-rows': inject(autoRows, toSize),
        'align-items': injectAsIs(alignItems),
        'justify-content': injectAsIs(justifyContent),
        'align-content': injectAsIs(alignContent),
        'justify-items': injectAsIs(justifyItems),
        flex: inject(flex, flex => flex === undefined || flex === false ? undefined : String(Number(flex))),
        padding: inject(padding, padding => padding === undefined ? undefined : Array.isArray(padding) ? `${padding.join('px ')}px` : `${padding}px`),
        gap: inject(gap, gap => gap === undefined ? undefined : Array.isArray(gap) ? `${gap[0]}px ${gap[1]}px` : `${gap}px`),
        ...style,
      }}
    />
  )
}

export const Grid = import.meta.env?.RD_UI_GRID
  ? import.meta.require?.(import.meta.env.RD_UI_GRID).Grid as typeof GridComponent
  : GridComponent
