import { classes } from 'html-classes'

import type { HTMLProps } from '../../../types'
import { addUiCSS, injectAll } from '../../../utils'

if (import.meta.env?.RD_THEME_TABLE_ROW) {
  addUiCSS(import.meta.env.RD_THEME_TABLE_ROW, 'table-row')
}

export const tableRowStyles = {
  root: import.meta.env?.RD_THEME_TABLE_ROW__ROOT,
}

/** Props for `<TableRow>`: native props of `<tr>`. */
export type TableRowProps = HTMLProps<'tr'>

/** Row of a table built on the native `<tr>` element. */
export function TableRowComponent ({ class: className, ...props }: TableRowProps) {
  const root = injectAll([tableRowStyles.root, className], classes)

  return <tr {...props} class={root} />
}

export const TableRow = import.meta.env?.RD_UI_TABLE_ROW
  ? import.meta.require?.(import.meta.env.RD_UI_TABLE_ROW).TableRow as typeof TableRowComponent
  : TableRowComponent
