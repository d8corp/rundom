# Table

The `<Table>` component renders tabular data from `columns` and `rows` using native table elements.
It provides only the base table view: sorting, filtering, pagination, and row selection stay outside the component. Empty `rows` render the header row without body rows.

| Prop | Type | Description |
|------|------|-------------|
| [**columns**](#columns) | `C extends TableColumn<R>` | Column items; accepts any static or reactive iterable |
| [**columnsKey**](#columns-key) | `CK extends ForKey<C>` | Column identity for the internal `<For>`: a field name or a function |
| [**renderCell**](#render-cell) | `RenderTableCell<R, C, RK, CK>` | Replaces the default cell renderer |
| [**renderHeaderCell**](#render-header-cell) | `RenderTableHeaderCell<C, CK>` | Replaces the default header cell renderer |
| [**renderRow**](#render-row) | `RenderTableRow<R, RK>` | Replaces the default row renderer |
| [**rows**](#rows) | `R extends ForOf` | Row items; accepts any static or reactive iterable |
| [**rowsKey**](#rows-key) | `RK extends ForKey<R>` | Row identity for the internal `<For>`: a field name or a function |
| [**size**](#size) | `ObservableProp<SMLSize>` | Table size: `'s'`, `'m'` (default), or `'l'` |
| [**bodyProps**](#body-props) | `Omit<HTMLProps<'tbody'>, 'children'>` | Extra props forwarded to the internal `<tbody>` |
| [**headerProps**](#header-props) | `Omit<HTMLProps<'thead'>, 'children'>` | Extra props forwarded to the internal `<thead>` |
| [**headerRowProps**](#header-row-props) | `TableRowProps` | Extra props forwarded to the internal header `<TableRow>` |

In addition to the props listed above, `<Table>` accepts native `<table>` attributes such as `class`, `style`, `id`, and event handlers.
It renders native `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, and `<td>` elements without wrapper elements.
[\<TableRow>](/ui/table-row), [\<TableCell>](/ui/table-cell), and [\<TableHeaderCell>](/ui/table-header-cell) are standalone wrappers around `<tr>`, `<td>`, and `<th>`; they accept the native attributes of those elements.

Keep row and column items as plain data and put functions and renderers in the component props (`columnsKey`, `rowsKey`, `renderCell`, `renderHeaderCell`, `renderRow`).

## Columns
---

`columns` is any iterable of column items, static or reactive. Columns have no required structure: a column can be a property name, an object, or any other value. By default:

- a header cell renders the column key as text;
- a body cell renders the row field named by the column key.

The default body cell supports string keys only. The cell is empty when the key is not a string, the row has no such field, or the value is `null` or `undefined`. Use [Render cell](#render-cell) for such data:

```tsx
//! Code
import { rundom, Table } from 'rundom'

rundom(
  <Table
    columns={['name', 'role']}
    rows={[
      { name: 'Alice', role: 'Admin' },
      { name: 'Bob', role: 'Editor' },
    ]}
  />
)
//! View
//> columns
```

Use [Columns key](#columns-key) when columns are objects, and [Render header cell](#render-header-cell), [Render cell](#render-cell), or [Render row](#render-row) for custom content.
`columns` is an `ObservableProp`, so a plain iterable, a getter, or a `Slot` works; updates are reconciled by the internal [\<For>](/for).

## Rows
---

`rows` is any iterable of rows, static or reactive. Every row renders a [\<TableRow>](/ui/table-row) with one cell per column. Just like `columns`, it accepts a plain iterable, a getter, or a `Slot`, and updates patch only the affected rows:

```tsx
//! View
//> rows
//! Code
import { rundom, Button, Flex, Table } from 'rundom'
import { Slot } from 'rune-hub'

const rows = new Slot(() => [
  { id: '1', name: 'Alice', role: 'Admin' },
  { id: '2', name: 'Bob', role: 'Editor' },
])

const addRow = () => rows.set([
  ...rows.raw,
  {
    id: String(rows.raw.length + 1),
    name: `User ${rows.raw.length + 1}`,
    role: 'Viewer',
  },
])

rundom(
  <Flex vertical gap={8} align='start'>
    <Table
      columns={['name', 'role']}
      rows={rows}
      rowsKey='id'
    />
    <Button size='s' onclick={addRow}>
      Add row
    </Button>
  </Flex>
)
```

## Rows key
---

`rowsKey` tells the internal [\<For>](/for) how to identify each row. Pass a field name such as `'id'` or a function that receives the row item. With object rows, this keeps rows stable when the iterable is replaced by new instances that carry the same key:

```tsx
//! View
//> rowsKey
//! Code
import { rundom, Table } from 'rundom'

rundom(
  <Table
    columns={['name', 'role']}
    rows={[
      { id: '1', name: 'Alice', role: 'Admin' },
      { id: '2', name: 'Bob', role: 'Editor' },
    ]}
    rowsKey='id'
  />
)
```

Without `rowsKey`, rows are compared by reference, so pass `rowsKey` when rows come from external updates. Keys must be unique.

## Columns key
---

`columnsKey` tells the internal [\<For>](/for) how to identify each column. Pass a field name such as `'id'` or a function that receives the column item. The resulting key is also what the default cells use: the header renders it, and the body reads the row field with that name. Keys must be unique.

Object columns keep their DOM when the iterable is replaced by new instances that carry the same key. Here `reverseColumns` replaces the columns, and the cells move with them:

```tsx
//! View
//> columnsKey
//! Code
import { rundom, Button, Flex, Table } from 'rundom'
import { Slot } from 'rune-hub'

type Column = { id: 'name' | 'role' }

const columns = new Slot((): Column[] => [
  { id: 'name' },
  { id: 'role' },
])

const reverseColumns = () => columns.set(
  columns.raw.map(({ id }) => ({ id })).reverse(),
)

rundom(
  <Flex vertical gap={8} align='start'>
    <Table
      columns={columns}
      columnsKey='id'
      rows={[
        { name: 'Alice', role: 'Admin' },
        { name: 'Bob', role: 'Editor' },
      ]}
    />
    <Button size='s' onclick={reverseColumns}>
      Reverse columns
    </Button>
  </Flex>
)
```

## Render header cell
---

Pass `renderHeaderCell` to replace the default header cell renderer. It receives `{ props, column, columnIndex, columnKey }`; spread `props` into [\<TableHeaderCell>](/ui/table-header-cell) and render the column title or any custom content:

```tsx
//! View
//> renderHeaderCell
//! Code
import {
  rundom,
  Table,
  TableHeaderCell,
} from 'rundom'

rundom(
  <Table
    rows={[
      { name: 'Alice', role: 'Admin' },
      { name: 'Bob', role: 'Editor' },
    ]}
    columns={[
      { id: 'name', title: 'Name' },
      { id: 'role', title: 'Role' },
    ] as const}
    columnsKey='id'
    renderHeaderCell={({ props, column }) => (
      <TableHeaderCell {...props}>
        {column.title}
      </TableHeaderCell>
    )}
  />
)
```

Like the cell renderer, this callback is reactive: update the columns iterable and the header cells update in place.
`column` is a reactive slot when `columns` is reactive and `columnsKey` is set, and a plain value otherwise, so read it with `use` to support both. See [Typing](#typing) for when TypeScript requires `renderHeaderCell`.

## Render cell
---

Pass `renderCell` to replace the default cell renderer. Spread `props` into [\<TableCell>](/ui/table-cell) to keep the default cell props and add your content:

```tsx
//! View
//> renderCell
//! Code
import { rundom, Table, TableCell } from 'rundom'

rundom(
  <Table
    columns={['name', 'role']}
    rows={[
      { name: 'Alice', role: 'Admin' },
      { name: 'Bob', role: 'Editor' },
    ]}
    renderCell={({ props, row, column }) => (
      <TableCell {...props}>
        {row[column].toUpperCase()}
      </TableCell>
    )}
  />
)
```

The renderer params are `{ props, row, rowIndex, rowKey, column, columnIndex, columnKey }`.
`props` contains the default content and is ready for [\<TableCell>](/ui/table-cell).
`row` is a reactive slot when `rows` is reactive and `rowsKey` is set, and a plain value otherwise; `column` follows the same rule with `columns` and `columnsKey`. Read them with `use` to support both.
The renderer is reactive: updating `rows` or `columns` updates the cells in place. See [Typing](#typing) for when TypeScript requires `renderCell`.

## Render row
---

Pass `renderRow` to replace the default row renderer. It receives `{ props, row, rowIndex, rowKey }`; `props` is ready to spread into [\<TableRow>](/ui/table-row) and already contains the default cells as children:

```tsx
//! View
//> renderRow
//! Code
import { rundom, Table, TableRow } from 'rundom'

rundom(
  <Table
    columns={['name', 'role']}
    rows={[
      { id: '1', name: 'Alice', role: 'Admin' },
      { id: '2', name: 'Bob', role: 'Editor' },
    ]}
    rowsKey='id'
    renderRow={({ props, row }) => (
      <TableRow
        {...props}
        style={{
          'font-weight': row.role === 'Admin'
            ? 'bold'
            : undefined,
        }}
      />
    )}
  />
)
```

Spread `props` into [\<TableRow>](/ui/table-row) to keep the default cells and add attributes or handlers for the row. `row` follows the same rule as in [Render cell](#render-cell), and `rowIndex` is a reactive slot when `rows` is reactive.

## Size
---

The `size` prop changes the table typography and cell spacing. It accepts `'s'`, `'m'` (default), and `'l'`:

```tsx
//! View
//> size
//! Code
import { rundom, Flex, Table } from 'rundom'

const rows = [
  { name: 'Alice', role: 'Admin' },
  { name: 'Bob', role: 'Editor' },
]

rundom(
  <Flex vertical gap={12}>
    {(['s', 'm', 'l'] as const).map(size => (
      <Table
        columns={['name', 'role']}
        rows={rows}
        size={size}
      />
    ))}
  </Flex>
)
```

## Header props
---

`headerProps` forwards native `<thead>` attributes such as `class`, `style`, and event handlers to the internal header element. `children` is omitted because the header row is generated from `columns`. Use [Header row props](#header-row-props) to customize the [\<TableRow>](/ui/table-row) inside the header:

```tsx
//! View
//> headerProps
//! Code
import { rundom, Table } from 'rundom'

rundom(
  <Table
    columns={['name', 'role']}
    rows={[
      { name: 'Alice', role: 'Admin' },
      { name: 'Bob', role: 'Editor' },
    ]}
    headerProps={{
      style: { height: '50px' },
    }}
  />
)
```

## Body props
---

`bodyProps` forwards native `<tbody>` attributes such as `class`, `style`, and event handlers to the internal body element. `children` is omitted because the body rows are generated from `rows`:

```tsx
//! View
//> bodyProps
//! Code
import { rundom, Table } from 'rundom'

rundom(
  <Table
    columns={['name', 'role']}
    rows={[
      { name: 'Alice', role: 'Admin' },
      { name: 'Bob', role: 'Editor' },
    ]}
    bodyProps={{
      class: 'users-body',
      style: { 'font-weight': '800' },
    }}
  />
)
```

## Header row props
---

`headerRowProps` forwards props to the internal [\<TableRow>](/ui/table-row) rendered inside `<thead>`, such as `class`, `style`, and event handlers. The row keeps the header cells generated from `columns`:

```tsx
//! View
//> headerRowProps
//! Code
import { rundom, Table } from 'rundom'

rundom(
  <Table
    columns={['name', 'role']}
    rows={[
      { name: 'Alice', role: 'Admin' },
      { name: 'Bob', role: 'Editor' },
    ]}
    headerRowProps={{
      class: 'users-header-row',
      style: { 'font-style': 'italic' },
    }}
  />
)
```

## Typing
---

`<Table>` infers row and column types from `columns`, `rows`, `columnsKey`, and `rowsKey` to catch mismatches at compile time.

- `renderCell` is optional while every column key is a string that names a required field of every row. Otherwise TypeScript requires `renderCell`: the field is missing or optional, the key is a number (for example, with array rows), or the row is not an object. For example, when rows change from `name` to `userName` but `columns` still contains `'name'`, map `'name'` to `row.userName` explicitly.
- `renderHeaderCell` is optional while column keys can be displayed as text (`string | number`). With object columns or another non-text key type, TypeScript requires `renderHeaderCell`.
- `columnsKey` and `rowsKey` determine the key types too: a field name yields the field value type, and a function yields its return type.

```tsx
//! View
//> typing
//! Code
import { rundom, Table, TableCell } from 'rundom'

const columns = ['name', 'role'] as const

rundom(
  <Table
    columns={columns}
    rows={[
      { userName: 'Alice', role: 'Admin' },
      { userName: 'Bob', role: 'Editor' },
    ]}
    renderCell={({ props, row, columnKey }) => (
      <TableCell {...props}>
        {columnKey === 'name'
          ? row.userName
          : row.role}
      </TableCell>
    )}
  />
)
```

## Table parts
---

[\<TableRow>](/ui/table-row), [\<TableCell>](/ui/table-cell), and [\<TableHeaderCell>](/ui/table-header-cell) are full components with their own pages, theme styles, and replacement hooks.
They render native `<tr>`, `<td>`, and `<th>` elements and can be used directly inside a native `<table>` or inside the `renderCell`, `renderRow`, and `renderHeaderCell` renderers:

```tsx
//! View
//> parts
//! Code
import {
  rundom,
  TableCell,
  TableHeaderCell,
  TableRow,
} from 'rundom'

rundom(
  <table>
    <thead>
      <TableRow>
        <TableHeaderCell>Name</TableHeaderCell>
        <TableHeaderCell>Role</TableHeaderCell>
      </TableRow>
    </thead>
    <tbody>
      <TableRow>
        <TableCell>Alice</TableCell>
        <TableCell>Admin</TableCell>
      </TableRow>
    </tbody>
  </table>
)
```

Each part accepts the native attributes of its element, such as `colspan`, `rowspan`, and `headers`.

## Theme
---

The default styles of `<Table>` and its parts come from the theme and are configured with environment variables. Every variable is optional — set only the ones you need.

| Variable | Description |
|----------|-------------|
| `RD_THEME_TABLE` | CSS of the table that is added to the page |
| `RD_THEME_TABLE__ROOT` | Class name(s) of the table, always applied |
| `RD_THEME_TABLE__S` | Class name(s) applied when `size` is `'s'` |
| `RD_THEME_TABLE__M` | Class name(s) applied when `size` is `'m'` |
| `RD_THEME_TABLE__L` | Class name(s) applied when `size` is `'l'` |
| `RD_THEME_TABLE_ROW` | CSS of the table row that is added to the page |
| `RD_THEME_TABLE_ROW__ROOT` | Class name(s) of the table row, always applied |
| `RD_THEME_TABLE_CELL` | CSS of the table cell that is added to the page |
| `RD_THEME_TABLE_CELL__ROOT` | Class name(s) of the table cell, always applied |
| `RD_THEME_TABLE_HEADER_CELL` | CSS of the table header cell that is added to the page |
| `RD_THEME_TABLE_HEADER_CELL__ROOT` | Class name(s) of the table header cell, always applied |

### Replacing the component

Each part can be replaced through its own environment variable: `RD_UI_TABLE`, `RD_UI_TABLE_ROW`, `RD_UI_TABLE_CELL`, and `RD_UI_TABLE_HEADER_CELL`. The replacement module exports the component with the same name:

```tsx
//! .env
RD_UI_TABLE='@theme/table'
//! theme/table.tsx
import { TableComponent, TableProps } from 'rundom'

export function Table (props: TableProps) {
  return <TableComponent {...props} data-testid='table' />
}
```

## What's Next?
---

- Learn about [\<For>](/for) to understand row and column reconciliation
- Explore [\<Options>](/ui/options) for a similar data-driven renderer with `children`
- Use [\<Flex>](/ui/flex) around tables or inside cells for layout
