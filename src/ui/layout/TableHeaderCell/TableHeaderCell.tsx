import { classes } from 'html-classes'

import type { HTMLProps } from '../../../types'
import { addUiCSS, injectAll } from '../../../utils'

if (import.meta.env?.RD_THEME_TABLE_HEADER_CELL) {
  addUiCSS(import.meta.env.RD_THEME_TABLE_HEADER_CELL, 'table-header-cell')
}

export const tableHeaderCellStyles = {
  root: import.meta.env?.RD_THEME_TABLE_HEADER_CELL__ROOT,
}

/** Props for `<TableHeaderCell>`: native props of `<th>`. */
export type TableHeaderCellProps = HTMLProps<'th'>

/** Header cell of a table built on the native `<th>` element. */
export function TableHeaderCellComponent ({ class: className, ...props }: TableHeaderCellProps) {
  const root = injectAll([tableHeaderCellStyles.root, className], classes)

  return <th {...props} class={root} />
}

export const TableHeaderCell = import.meta.env?.RD_UI_TABLE_HEADER_CELL
  ? import.meta.require?.(import.meta.env.RD_UI_TABLE_HEADER_CELL).TableHeaderCell as typeof TableHeaderCellComponent
  : TableHeaderCellComponent
