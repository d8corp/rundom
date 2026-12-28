import { classes } from 'html-classes'

import type { HTMLProps } from '../../../types'
import { addUiCSS, injectAll } from '../../../utils'

if (import.meta.env?.RD_THEME_TABLE_CELL) {
  addUiCSS(import.meta.env.RD_THEME_TABLE_CELL, 'table-cell')
}

export const tableCellStyles = {
  root: import.meta.env?.RD_THEME_TABLE_CELL__ROOT,
}

/** Props for `<TableCell>`: native props of `<td>`. */
export type TableCellProps = HTMLProps<'td'>

/** Body cell of a table built on the native `<td>` element. */
export function TableCellComponent ({ class: className, ...props }: TableCellProps) {
  const root = injectAll([tableCellStyles.root, className], classes)

  return <td {...props} class={root} />
}

export const TableCell = import.meta.env?.RD_UI_TABLE_CELL
  ? import.meta.require?.(import.meta.env.RD_UI_TABLE_CELL).TableCell as typeof TableCellComponent
  : TableCellComponent
