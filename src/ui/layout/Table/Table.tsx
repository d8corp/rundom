import { classes } from 'html-classes'

import type { TableCellProps } from '../TableCell'
import { TableCell } from '../TableCell'
import type { TableHeaderCellProps } from '../TableHeaderCell'
import { TableHeaderCell } from '../TableHeaderCell'
import { TableRow } from '../TableRow'

import type {
  ForIndex,
  ForKey,
  ForOf,
  ForType,
  ForValue,
  GetForKey,
} from '../../../components'
import { For } from '../../../components'
import type { HTMLProps, JSXElement, Merge, ObservableProp } from '../../../types'
import { addUiCSS, injectAll, use } from '../../../utils'

if (import.meta.env?.RD_THEME_TABLE) {
  addUiCSS(import.meta.env.RD_THEME_TABLE, 'table')
}

export const tableStyles = {
  root: import.meta.env?.RD_THEME_TABLE__ROOT,
}

export interface TableRenderCellParams<
  C extends ForOf = ForOf,
  D extends ForOf = ForOf,
  CK extends ForKey<C> = ForKey<C>,
  DK extends ForKey<D> = ForKey<D>,
> {
  /** Props ready to spread into `<TableCell>`. */
  props: TableCellProps
  /** Row item. */
  row: ForValue<D, DK>
  /** Row index. */
  rowIndex: ForIndex<D>
  /** Row identity produced by `key`. */
  rowKey: GetForKey<ForType<D>, DK>
  /** Column item. */
  column: ForValue<C, CK>
  /** Column index. */
  columnIndex: ForIndex<C>
  /** Column identity produced by `columnsKey`. */
  columnKey: GetForKey<ForType<C>, CK>
}

export interface TableRenderHeaderCellParams<
  C extends ForOf = ForOf,
  CK extends ForKey<C> = ForKey<C>,
> {
  /** Props ready to spread into `<TableHeaderCell>`. */
  props: TableHeaderCellProps
  /** Column item. */
  column: ForValue<C, CK>
  /** Column index. */
  columnIndex: ForIndex<C>
  /** Column identity produced by `columnsKey`. */
  columnKey: GetForKey<ForType<C>, CK>
}

/** Cell renderer invoked for every column of every row. */
export type RenderTableCell<
  C extends ForOf = ForOf,
  D extends ForOf = ForOf,
  CK extends ForKey<C> = ForKey<C>,
  DK extends ForKey<D> = ForKey<D>,
> = (params: TableRenderCellParams<C, D, CK, DK>) => JSX.Element

/** Header cell renderer invoked for every column. */
export type RenderTableHeaderCell<
  C extends ForOf = ForOf,
  CK extends ForKey<C> = ForKey<C>,
> = (params: TableRenderHeaderCellParams<C, CK>) => JSX.Element

export type TableProps<
  C extends ForOf = ForOf,
  D extends ForOf = ForOf,
  CK extends ForKey<C> = ForKey<C>,
  DK extends ForKey<D> = ForKey<D>,
> = Merge<Omit<HTMLProps<'table'>, 'children'>, {
  /** Replaces the default cell renderer. */
  children?: RenderTableCell<C, D, CK, DK>
  /** Column items. Accepts any iterable and is reactive. */
  columns: C
  /** Field name or function that identifies each column. */
  columnsKey?: CK
  /** Row items. Accepts any iterable and is reactive. */
  data: D
  /** Field name or function that identifies each row. */
  key?: DK
  /** Replaces the default header cell renderer. */
  renderHeaderCell?: RenderTableHeaderCell<C, CK>
}>

const isPropertyKey = (value: unknown): value is PropertyKey => {
  return typeof value === 'string' || typeof value === 'number' || typeof value === 'symbol'
}

const getTableCellProps = (row: unknown, column: unknown): TableCellProps => {
  const rowValue = use(row as ObservableProp<unknown>)
  const columnValue = use(column as ObservableProp<unknown>)

  return {
    children: rowValue !== null && rowValue !== undefined && isPropertyKey(columnValue)
      ? (rowValue as Record<PropertyKey, JSXElement>)[columnValue]
      : undefined,
  }
}

const getTableHeaderCellProps = (column: unknown): TableHeaderCellProps => {
  return {
    children: use(column as ObservableProp<unknown>) as JSXElement,
  }
}

export const baseRenderTableCell = ({ props }: TableRenderCellParams) => <TableCell {...props} />

export const baseRenderTableHeaderCell = ({ props }: TableRenderHeaderCellParams) => (
  <TableHeaderCell {...props} />
)

/**
 * Data-driven table built on native table elements.
 * Renders headers from `columns` and rows from `data` with `<For>`,
 * so both accept any static or reactive iterable.
 */
export function TableComponent<
  C extends ForOf = ForOf,
  D extends ForOf = ForOf,
  CK extends ForKey<C> = ForKey<C>,
  DK extends ForKey<D> = ForKey<D>,
> ({
  children = baseRenderTableCell as unknown as RenderTableCell<C, D, CK, DK>,
  columns,
  columnsKey,
  data,
  key,
  renderHeaderCell = baseRenderTableHeaderCell as unknown as RenderTableHeaderCell<C, CK>,
  class: className,
  ...props
}: TableProps<C, D, CK, DK>) {
  const root = injectAll([tableStyles.root, className], classes)

  return (
    <table {...props} class={root}>
      <thead>
        <TableRow>
          <For of={columns} key={columnsKey}>
            {(column, columnIndex, columnKey) => renderHeaderCell({
              props: getTableHeaderCellProps(column),
              column,
              columnIndex,
              columnKey,
            })}
          </For>
        </TableRow>
      </thead>
      <tbody>
        <For of={data} key={key}>
          {(row, rowIndex, rowKey) => (
            <TableRow>
              <For of={columns} key={columnsKey}>
                {(column, columnIndex, columnKey) => children({
                  props: getTableCellProps(row, column),
                  row,
                  rowIndex,
                  rowKey,
                  column,
                  columnIndex,
                  columnKey,
                })}
              </For>
            </TableRow>
          )}
        </For>
      </tbody>
    </table>
  )
}

export const Table = import.meta.env?.RD_UI_TABLE
  ? import.meta.require?.(import.meta.env.RD_UI_TABLE).Table as typeof TableComponent
  : TableComponent
