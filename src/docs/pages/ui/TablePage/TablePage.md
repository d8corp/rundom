# Table

The `<Table>` component renders tabular data from `columns` and `data` using native table elements.
It provides only the base table view: sorting, filtering, pagination, and row selection stay outside the component. An empty `data` renders the header row without body rows.

| Prop | Type | Description |
|------|------|-------------|
| [**children**](#children) | `RenderTableCell<C, D, CK, DK>` | Replaces the default cell renderer |
| [**columnsKey**](#columns-key) | `CK extends ForKey<C>` | Column identity for the internal `<For>`: a field name or a function |
| [**data**](#data) | `D extends ForOf` | Row items; accepts any static or reactive iterable |
| [**key**](#key) | `DK extends ForKey<D>` | Row identity for the internal `<For>`: a field name or a function |
| [**renderCell**](#render-cell) | `C extends ForOf` | Column items; accepts any static or reactive iterable |
| [**renderHeaderCell**](#render-header-cell) | `RenderTableHeaderCell<C, CK>` | Replaces the default header cell renderer |

In addition to the props listed above, `<Table>` accepts native `<table>` attributes such as `class`, `style`, `id`, and event handlers.
It renders native `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, and `<td>` elements without wrapper elements.
`<TableRow>`, `<TableCell>`, and `<TableHeaderCell>` are standalone wrappers around `<tr>`, `<td>`, and `<th>`; they accept the native attributes of those elements.

Keep row and column items as plain data and put functions and renderers in the component props (`children`, `renderHeaderCell`, `key`, and `columnsKey`).

## Columns
---

`columns` is any iterable of column items, static or reactive. Columns have no required structure: a column can be a property name, an object, or any other value. By default a header cell renders the column item as is, and a body cell reads `row[column]` when the column is a property key:

```tsx
//! View
//> columns
//! Code
import { rundom, Table } from 'rundom'

rundom(
  <Table
    columns={['name', 'role']}
    data={[
      { name: 'Alice', role: 'Admin' },
      { name: 'Bob', role: 'Editor' },
    ]}
  />
)
```

Use [Render header cell](#render-header-cell) and [Children](#children) when columns are objects or cells need custom content.
`columns` is an `ObservableProp`, so a plain iterable, a getter, or a `Slot` works; updates are reconciled by the internal [\<For>](/for).

## Data
---

`data` is any iterable of rows, static or reactive. Every row renders a `<TableRow>` with one cell per column. Just like `columns`, it accepts a plain iterable, a getter, or a `Slot`, and updates patch only the affected rows:

```tsx
//! View
//> data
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
      data={rows}
      key='id'
    />
    <Button size='s' onclick={addRow}>
      Add row
    </Button>
  </Flex>
)
```

## Columns key
---

`columnsKey` tells the internal [\<For>](/for) how to identify each column. Pass a field name such as `'id'` or a function that receives the column item. With object columns, this keeps columns stable when the iterable is replaced by new instances that carry the same key:

```tsx
//! View
//> columnsKey
//! Code
import { rundom, Table, TableCell, TableHeaderCell, use } from 'rundom'

const columns = [
  { id: 'name', title: 'Name' },
  { id: 'role', title: 'Role' },
]
const data = [
  { id: '1', name: 'Alice', role: 'Admin' },
  { id: '2', name: 'Bob', role: 'Editor' },
]

rundom(
  <Table
    columns={columns}
    columnsKey='id'
    data={data}
    key='id'
    renderHeaderCell={({ props, column }) => (
      <TableHeaderCell {...props}>
        {use(column).title}
      </TableHeaderCell>
    )}
  >
    {({ props, row, column }) => (
      <TableCell {...props}>
        {(use(row) as Record<string, string>)[use(column).id]}
      </TableCell>
    )}
  </Table>
)
```

## Key
---

`key` tells the internal [\<For>](/for) how to identify each row. Pass a field name such as `'id'` or a function that receives the row item. With object rows, this keeps rows stable when the iterable is replaced by new instances that carry the same key:

```tsx
//! View
//> key
//! Code
import { rundom, Table } from 'rundom'

rundom(
  <Table
    columns={['name', 'role']}
    data={[
      { id: '1', name: 'Alice', role: 'Admin' },
      { id: '2', name: 'Bob', role: 'Editor' },
    ]}
    key='id'
  />
)
```

Without `key`, rows are compared by reference, so pass `key` when rows come from external updates.

## Render Cell
---

Pass a renderer as `children` to replace the default cell renderer, just like [\<Options>](/ui/options). The renderer receives the row, row props, and the current column. Spread `props` into `<TableCell>` to keep the default cell props and add your content:

```tsx
//! View
//> renderCell
//! Code
import { rundom, Table, TableCell, use } from 'rundom'

rundom(
  <Table
    columns={['name', 'role']}
    data={[
      { name: 'Alice', role: 'Admin' },
      { name: 'Bob', role: 'Editor' },
    ]}
  >
    {({ props, row, column }) => (
      <TableCell {...props}>
        {String((use(row) as Record<string, string>)[use(column) as string]).toUpperCase()}
      </TableCell>
    )}
  </Table>
)
```

The renderer params are `{ props, row, rowIndex, rowKey, column, columnIndex, columnKey }`.
`props` contains the default content and is ready for `<TableCell>`.
`row` and `column` are reactive slots for reactive collections, so read them with `use` or inside a reactive expression to track updates.
The renderer may be passed as the `children` prop or as a JSX child; both forms receive the same params.

## Render header cell
---

Pass `renderHeaderCell` to replace the default header cell renderer. It receives `{ props, column, columnIndex, columnKey }`; spread `props` into `<TableHeaderCell>` and render the column title or any custom content:

```tsx
//! View
//> renderHeaderCell
//! Code
import { rundom, Table, TableHeaderCell, use } from 'rundom'

rundom(
  <Table
    columns={['name', 'role']}
    data={[
      { name: 'Alice', role: 'Admin' },
      { name: 'Bob', role: 'Editor' },
    ]}
    renderHeaderCell={({ props, column }) => (
      <TableHeaderCell {...props}>
        {String(use(column)).toUpperCase()}
      </TableHeaderCell>
    )}
  />
)
```

Like the cell renderer, this callback is reactive: update the columns iterable and the header cells update in place.

## Table parts
---

`<TableRow>`, `<TableCell>`, and `<TableHeaderCell>` are full components with their own theme styles and replacement hooks.
They render native `<tr>`, `<td>`, and `<th>` elements and can be used directly inside a native `<table>` or inside the `children`/`renderHeaderCell` renderers:

```tsx
//! View
//> parts
//! Code
import { rundom, TableCell, TableHeaderCell, TableRow } from 'rundom'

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
