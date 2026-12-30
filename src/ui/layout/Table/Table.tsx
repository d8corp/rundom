import { classes } from 'html-classes'

import type { TableCellProps } from '../TableCell'
import { TableCell } from '../TableCell'
import type { TableHeaderCellProps } from '../TableHeaderCell'
import { TableHeaderCell } from '../TableHeaderCell'
import type { TableRowProps } from '../TableRow'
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
import type { HTMLProps, Merge, ObservableProp, SMLSize } from '../../../types'
import { addUiCSS, inject, injectAll } from '../../../utils'

if (import.meta.env?.RD_THEME_TABLE) {
  addUiCSS(import.meta.env.RD_THEME_TABLE, 'table')
}

export const tableStyles = {
  root: import.meta.env?.RD_THEME_TABLE__ROOT,
  s: import.meta.env?.RD_THEME_TABLE__S,
  m: import.meta.env?.RD_THEME_TABLE__M,
  l: import.meta.env?.RD_THEME_TABLE__L,
}

export type TableColumn<R extends ForOf = ForOf> = ObservableProp<Iterable<keyof ForType<R>>> | ForOf

export interface TableRenderCellParams<
  R extends ForOf = ForOf,
  C extends TableColumn<R> = TableColumn<R>,
  RK extends ForKey<R> = ForKey<R>,
  CK extends ForKey<C> = ForKey<C>,
> {
  /** Props ready to spread into `<TableCell>`. */
  props: TableCellProps
  /** Row item. */
  row: ForValue<R, RK>
  /** Row index. */
  rowIndex: ForIndex<R>
  /** Row identity produced by `rowsKey`. */
  rowKey: GetForKey<ForType<R>, RK>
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

export interface TableRenderRowParams<
  R extends ForOf = ForOf,
  RK extends ForKey<R> = ForKey<R>,
> {
  /** Props ready to spread into `<TableRow>`. */
  props: TableRowProps
  /** Row item. */
  row: ForValue<R, RK>
  /** Row index. */
  rowIndex: ForIndex<R>
  /** Row identity produced by `rowsKey`. */
  rowKey: GetForKey<ForType<R>, RK>
}

/** Cell renderer invoked for every column of every row. */
export type RenderTableCell<
  R extends ForOf = ForOf,
  C extends TableColumn<R> = TableColumn<R>,
  RK extends ForKey<R> = ForKey<R>,
  CK extends ForKey<C> = ForKey<C>,
> = (params: TableRenderCellParams<R, C, RK, CK>) => JSX.Element

/** Header cell renderer invoked for every column. */
export type RenderTableHeaderCell<
  C extends ForOf = ForOf,
  CK extends ForKey<C> = ForKey<C>,
> = (params: TableRenderHeaderCellParams<C, CK>) => JSX.Element

/** Row renderer invoked for every row. */
export type RenderTableRow<
  R extends ForOf = ForOf,
  RK extends ForKey<R> = ForKey<R>,
> = (params: TableRenderRowParams<R, RK>) => JSX.Element

export type TablePropsBase<
  R extends ForOf = ForOf,
  C extends TableColumn<R> = TableColumn<R>,
  RK extends ForKey<R> = ForKey<R>,
  CK extends ForKey<C> = ForKey<C>,
> = Merge<Omit<HTMLProps<'table'>, 'children'>, {
  /** Column items. Accepts any iterable and is reactive. */
  columns: C
  /** Field name or function that identifies each column. */
  columnsKey?: CK
  /** Replaces the default row renderer. */
  renderRow?: RenderTableRow<R, RK>
  /** Row items. Accepts any iterable and is reactive. */
  rows: R
  /** Field name or function that identifies each row. */
  rowsKey?: RK
  /** Table size; changes typography and cell spacing. */
  size?: ObservableProp<SMLSize>
  /** Extra props forwarded to the internal `<thead>`. */
  headerProps?: Omit<HTMLProps<'thead'>, 'children'>
  /** Extra props forwarded to the internal `<tbody>`. */
  bodyProps?: Omit<HTMLProps<'tbody'>, 'children'>
  /** Extra props forwarded to the internal header `<TableRow>`. */
  headerRowProps?: TableRowProps
}>

export type TableProps<
  R extends ForOf = ForOf,
  C extends TableColumn<R> = TableColumn<R>,
  RK extends ForKey<R> = ForKey<R>,
  CK extends ForKey<C> = ForKey<C>,
> = TablePropsBase<R, C, RK, CK> & (GetForKey<ForType<C>, CK> extends keyof ForType<R> & string ? {
  /** Replaces the default cell renderer. */
  renderCell?: RenderTableCell<R, C, RK, CK>
} : {
  /** Replaces the default cell renderer. */
  renderCell: RenderTableCell<R, C, RK, CK>
}) & (GetForKey<ForType<C>, CK> extends string | number ? {
  /** Replaces the default header cell renderer. */
  renderHeaderCell?: RenderTableHeaderCell<C, CK>
} : {
  /** Replaces the default header cell renderer. */
  renderHeaderCell: RenderTableHeaderCell<C, CK>
})

export const baseRenderTableCell = ({ props }: TableRenderCellParams) => <TableCell {...props} />

export const baseRenderTableHeaderCell = ({ props }: TableRenderHeaderCellParams) => (
  <TableHeaderCell {...props} />
)

export const baseRenderTableRow = ({ props }: TableRenderRowParams) => <TableRow {...props} />

/**
 * Data-driven table built on native table elements.
 * Renders headers from `columns` and rows from `rows` with `<For>`,
 * so both accept any static or reactive iterable.
 */
export function TableComponent<
  R extends ForOf = ForOf,
  C extends TableColumn<R> = TableColumn<R>,
  RK extends ForKey<R> = ForKey<R>,
  CK extends ForKey<C> = ForKey<C>,
> ({
  renderCell = baseRenderTableCell as unknown as RenderTableCell<R, C, RK, CK>,
  renderRow = baseRenderTableRow as unknown as RenderTableRow<R, RK>,
  columns,
  columnsKey,
  rows,
  rowsKey,
  size = 'm',
  renderHeaderCell = baseRenderTableHeaderCell as unknown as RenderTableHeaderCell<C, CK>,
  headerProps,
  headerRowProps,
  bodyProps,
  class: className,
  ...props
}: TableProps<R, C, RK, CK>) {
  const root = injectAll([
    tableStyles.root,
    inject(size, size => tableStyles[size]),
    className,
  ], classes)

  return (
    <table {...props} class={root}>
      <thead {...headerProps}>
        <TableRow {...headerRowProps}>
          <For of={columns} key={columnsKey}>
            {(column, columnIndex, columnKey) => renderHeaderCell({
              props: {
                children: String(columnKey),
              },
              column,
              columnIndex,
              columnKey,
            })}
          </For>
        </TableRow>
      </thead>
      <tbody {...bodyProps}>
        <For of={rows} key={rowsKey}>
          {(row, rowIndex, rowKey) => renderRow({
            props: {
              children: (
                <For of={columns} key={columnsKey}>
                  {(column, columnIndex, columnKey) => renderCell({
                    props: {
                      children: typeof columnKey === 'string'
                        ? inject(row, row => typeof row === 'object' &&
                      row !== null &&
                      columnKey in row
                          ? String(row[columnKey as keyof typeof row] ?? '')
                          : undefined)
                        : undefined,
                    },
                    row,
                    rowIndex,
                    rowKey,
                    column,
                    columnIndex,
                    columnKey,
                  })}
                </For>
              ),
            },
            row,
            rowIndex,
            rowKey,
          })}
        </For>
      </tbody>
    </table>
  )
}

export const Table = import.meta.env?.RD_UI_TABLE
  ? import.meta.require?.(import.meta.env.RD_UI_TABLE).Table as typeof TableComponent
  : TableComponent
