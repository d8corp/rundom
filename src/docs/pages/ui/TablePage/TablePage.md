# Table

`<Table>` renders tabular data with native HTML table elements. You provide a collection of columns and rows; the component creates the table structure and keeps it in sync with static or reactive data.

```tsx Code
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
```
```html HTML
<table class="rd_table rd_table_m">
  <thead>
    <tr class="rd_table-row">
      <th class="rd_table-header-cell">name</th>
      <th class="rd_table-header-cell">role</th>
    </tr>
  </thead>
  <tbody>
    <tr class="rd_table-row">
      <td class="rd_table-cell">Alice</td>
      <td class="rd_table-cell">Admin</td>
    </tr>
    <tr class="rd_table-row">
      <td class="rd_table-cell">Bob</td>
      <td class="rd_table-cell">Editor</td>
    </tr>
  </tbody>
</table>
```
```:basic View
Unknown example: basic
```

A column key such as `'name'` is used twice: as the header text and as the row field to display.

`<Table>` is intentionally a rendering primitive. It does not impose a data model or implement sorting, filtering, pagination, selection, loading. Those behaviors belong to the application, while `<Table>` focuses on rendering the result accessibly and efficiently.

| Prop | Type | Description |
|------|------|-------------|
| [**columns**](#columns) [*](#columns)| `ObservableProp<Iterable<C>>` | Column items. Required |
| [**rows**](#rows) [*](#rows)| `ObservableProp<Iterable<R>>` | Row items. Required |
| [**columnsKey**](#columns-key) | `keyof C \| (column: C) => K` | Identifies each column |
| [**renderCell**](#render-cell) | `RenderTableCell` | Replaces the default cell renderer |
| [**renderHeaderCell**](#render-header-cell) | `RenderTableHeaderCell` | Replaces the default header cell renderer |
| [**renderRow**](#render-row) | `RenderTableRow` | Replaces the default row renderer |
| [**rowsKey**](#rows-key) | `keyof R \| (row: R) => K` | Identifies each row |
| [**size**](#size) | `ObservableProp<'s' \| 'm' \| 'l'>` | Table size (default: `'m'`) |
| [**bodyProps**](#body-props) | `HTMLProps<'tbody'>` | Props of the internal `<tbody>` |
| [**headerProps**](#header-props) | `HTMLProps<'thead'>` | Props of the internal `<thead>` |
| [**headerRowProps**](#header-row-props) | `TableRowProps` | Props of the header row |

`<Table>` also accepts native `<table>` attributes such as `class`, `style`, `id`, and event handlers.

## Columns
---

A column can be a string or any other value. Use objects when a column carries its own settings, such as a title, and tell the table which field identifies it with [`columnsKey`](#columns-key):

```:columns View
Unknown example: columns
```
```tsx Code
import { rundom, Table } from 'rundom'

const columns = [
  { id: 'name', title: 'Name' },
  { id: 'role', title: 'Role' },
] as const

const rows = [
  { name: 'Alice', role: 'Admin' },
  { name: 'Bob', role: 'Editor' },
]

rundom(
  <Table
    columns={columns}
    columnsKey='id'
    rows={rows}
  />
)
```

The header shows the column key, so it reads `name` and `role` here. To show the titles, replace the header cell renderer.

## Render header cell
---

`renderHeaderCell` receives `{ props, column, columnIndex, columnKey }`. Spread `props` into [\<TableHeaderCell>](/ui/table-header-cell) and put your content inside:

```:renderHeaderCell View
Unknown example: renderHeaderCell
```
```tsx Code
import {
  rundom,
  Table,
  TableHeaderCell,
} from 'rundom'

const columns = [
  { id: 'name', title: 'Full name' },
  { id: 'role', title: 'Access level' },
] as const

const rows = [
  { name: 'Alice', role: 'Admin' },
  { name: 'Bob', role: 'Editor' },
]

rundom(
  <Table
    columns={columns}
    columnsKey='id'
    rows={rows}
    renderHeaderCell={({ props, column }) => (
      <TableHeaderCell {...props}>
        {column.title}
      </TableHeaderCell>
    )}
  />
)
```

## Render cell
---

By default a cell shows the row field named by the column key. It is empty if the field is missing, `null`, or `undefined`, or if the key is not a string.

`renderCell` lets you format values or render any content. It receives `{ props, row, rowIndex, rowKey, column, columnIndex, columnKey }`, and `props.children` holds the default content:

```:renderCell View
Unknown example: renderCell
```
```tsx Code
import { rundom, Table, TableCell } from 'rundom'

const rows = [
  { name: 'Alice', price: 1200 },
  { name: 'Bob', price: 850 },
]

rundom(
  <Table
    columns={['name', 'price']}
    rows={rows}
    renderCell={({ props, row, columnKey }) => (
      <TableCell {...props}>
        {columnKey === 'price'
          ? `$${row.price}`
          : props.children}
      </TableCell>
    )}
  />
)
```

## Rows
---

`rows` can be an array or any other iterable, a getter, or a `Slot`. When reactive rows change, the table adds, moves, and removes only the affected rows:

```:rows View
Unknown example: rows
```
```tsx Code
import { rundom, Button, Flex, Table } from 'rundom'
import { Slot } from 'rune-hub'

const rows = new Slot(() => [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
])

let lastId = 2

const addRow = () => {
  lastId++

  rows.set([
    ...rows.raw,
    { id: lastId, name: `User ${lastId}` },
  ])
}

const removeRow = () => rows.set(
  rows.raw.slice(0, -1),
)

rundom(
  <Flex vertical gap={8} align='start'>
    <Table
      columns={['id', 'name']}
      rows={rows}
      rowsKey='id'
    />
    <Flex gap={8}>
      <Button size='s' onclick={addRow}>
        Add
      </Button>
      <Button size='s' onclick={removeRow}>
        Remove
      </Button>
    </Flex>
  </Flex>
)
```

## Rows key
---

`rowsKey` is a field name or a function that returns the identity of a row. Set it whenever rows are replaced with new objects, for example after a server response. Without it rows are compared by reference. Keys must be unique.

With reactive `rows` and `rowsKey`, the `row` passed to renderers is a `Slot`: the row keeps its DOM while its data changes. Read it with `inject` or `use` so your content follows the updates:

```:rowsKey View
Unknown example: rowsKey
```
```tsx Code
import {
  rundom,
  Button,
  Flex,
  inject,
  Table,
  TableCell,
} from 'rundom'
import { Slot } from 'rune-hub'

const rows = new Slot(() => [
  { id: 'a', name: 'Alice', score: 10 },
  { id: 'b', name: 'Bob', score: 20 },
])

const addPoint = () => rows.set(
  rows.raw.map(row => ({
    ...row,
    score: row.score + 1,
  })),
)

rundom(
  <Flex vertical gap={8} align='start'>
    <Table
      columns={['name', 'score']}
      rows={rows}
      rowsKey='id'
      renderCell={({ props, row, columnKey }) => (
        <TableCell {...props}>
          {columnKey === 'score'
            ? inject(row, row => `${row.score} pts`)
            : props.children}
        </TableCell>
      )}
    />
    <Button size='s' onclick={addPoint}>
      Add point
    </Button>
  </Flex>
)
```

| `rows` | `rowsKey` | `row` | `rowIndex` |
|--------|-----------|-------|------------|
| static | any | value | number |
| reactive | not set | value | `Slot` |
| reactive | set | `Slot` | `Slot` |

The same rules apply to `column` and `columnIndex` with `columns` and `columnsKey`.

## Columns key
---

`columnsKey` identifies columns in the same way. The key it returns also drives the default content: it is the header text and the row field to display. Keys must be unique.

Here the columns are replaced with new objects in reverse order, and the existing cells move with them:

```:columnsKey View
Unknown example: columnsKey
```
```tsx Code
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

const rows = [
  { name: 'Alice', role: 'Admin' },
  { name: 'Bob', role: 'Editor' },
]

rundom(
  <Flex vertical gap={8} align='start'>
    <Table
      columns={columns}
      columnsKey='id'
      rows={rows}
    />
    <Button size='s' onclick={reverseColumns}>
      Reverse columns
    </Button>
  </Flex>
)
```

## Render row
---

`renderRow` receives `{ props, row, rowIndex, rowKey }`. `props.children` already contains the cells, so spread `props` into [\<TableRow>](/ui/table-row) and add attributes or handlers. This example selects a row on click:

```:renderRow View
Unknown example: renderRow
```
```tsx Code
import {
  rundom,
  inject,
  Table,
  TableRow,
} from 'rundom'
import { Slot } from 'rune-hub'

const selected = new Slot(() => 'a')

const select = (id: string) => selected.set(id)

const rows = [
  { id: 'a', name: 'Alice', role: 'Admin' },
  { id: 'b', name: 'Bob', role: 'Editor' },
]

rundom(
  <Table
    columns={['name', 'role']}
    rows={rows}
    rowsKey='id'
    renderRow={({ props, rowKey }) => (
      <TableRow
        {...props}
        onclick={() => select(rowKey)}
        style={{
          cursor: 'pointer',
          'font-weight': inject(
            selected,
            id => id === rowKey ? 'bold' : undefined,
          ),
        }}
      />
    )}
  />
)
```

## Size
---

`size` accepts `'s'`, `'m'` (default), and `'l'`:

```:size View
Unknown example: size
```
```tsx Code
import { rundom, Flex, Table } from 'rundom'

const rows = [
  { name: 'Alice', role: 'Admin' },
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

## Empty state
---

With no rows, the table renders only its header. Show your own message next to it:

```:empty View
Unknown example: empty
```
```tsx Code
import {
  rundom,
  Button,
  Flex,
  Table,
  use,
} from 'rundom'
import { Slot } from 'rune-hub'

const rows = new Slot(
  (): { name: string }[] => [],
)

const toggleRows = () => rows.set(
  rows.raw.length ? [] : [{ name: 'Alice' }],
)

rundom(
  <Flex vertical gap={8} align='start'>
    <Table columns={['name']} rows={rows} />
    {() => use(rows).length ? null : 'No users yet'}
    <Button size='s' onclick={toggleRows}>
      Toggle data
    </Button>
  </Flex>
)
```

## Sorting
---

Sort the data and pass the result to `rows`. A getter keeps the table up to date, and `rowsKey` lets existing rows move instead of being created again:

```:sorting View
Unknown example: sorting
```
```tsx Code
import {
  rundom,
  Button,
  Table,
  TableHeaderCell,
  use,
} from 'rundom'
import { Slot } from 'rune-hub'

type Field = 'name' | 'score'

const sortBy = new Slot((): Field => 'name')

const sort = (field: Field) => sortBy.set(field)

const users = [
  { name: 'Carol', score: 30 },
  { name: 'Alice', score: 20 },
  { name: 'Bob', score: 10 },
]

const sortedUsers = () => {
  const field = use(sortBy)

  return [...users].sort((a, b) => (
    a[field] > b[field] ? 1 : -1
  ))
}

const columns: Field[] = ['name', 'score']

rundom(
  <Table
    columns={columns}
    rows={sortedUsers}
    rowsKey='name'
    renderHeaderCell={({ props, columnKey }) => (
      <TableHeaderCell {...props}>
        <Button
          size='s'
          view='ghost'
          onclick={() => sort(columnKey)}
        >
          {columnKey}
        </Button>
      </TableHeaderCell>
    )}
  />
)
```

The same approach works for filtering and pagination.

## Header props
---

`headerProps` passes attributes and handlers to the internal `<thead>`:

```:headerProps View
Unknown example: headerProps
```
```tsx Code
import { rundom, Table } from 'rundom'

rundom(
  <Table
    columns={['name', 'role']}
    rows={[{ name: 'Alice', role: 'Admin' }]}
    headerProps={{
      style: { 'text-transform': 'uppercase' },
    }}
  />
)
```

## Header row props
---

`headerRowProps` passes props to the [\<TableRow>](/ui/table-row) inside the header:

```:headerRowProps View
Unknown example: headerRowProps
```
```tsx Code
import { rundom, Table } from 'rundom'

rundom(
  <Table
    columns={['name', 'role']}
    rows={[{ name: 'Alice', role: 'Admin' }]}
    headerRowProps={{
      style: { 'font-style': 'italic' },
    }}
  />
)
```

## Body props
---

`bodyProps` passes attributes and handlers to the internal `<tbody>`. One handler here serves every cell:

```:bodyProps View
Unknown example: bodyProps
```
```tsx Code
import { rundom, message, Table } from 'rundom'

const handleClick = (e: MouseEvent) => {
  const cell = (e.target as HTMLElement)
    .closest('td')

  if (cell) message(cell.textContent)
}

rundom(
  <Table
    columns={['name', 'role']}
    rows={[{ name: 'Alice', role: 'Admin' }]}
    bodyProps={{ onclick: handleClick }}
  />
)
```

## Typing
---

Row and column types are inferred from the props, so renderers know the shape of your data without annotations.

- `renderCell` is required when a column key is not a string field of the row type. Below, rows have `userName`, but the column is called `name`.
- `renderHeaderCell` is required when a column key is not a `string` or `number`, for example object columns without `columnsKey`.

```:typing View
Unknown example: typing
```
```tsx Code
import { rundom, Table, TableCell } from 'rundom'

const rows = [
  { userName: 'Alice', role: 'Admin' },
  { userName: 'Bob', role: 'Editor' },
]

rundom(
  <Table
    columns={['name', 'role']}
    rows={rows}
    renderCell={({ props, row, columnKey }) => (
      <TableCell {...props}>
        {columnKey === 'name'
          ? row.userName
          : props.children}
      </TableCell>
    )}
  />
)
```

The check looks at field names only. An optional field passes it, and its cell is empty when there is no value.

## Table parts
---

For a layout that `columns` and `rows` cannot describe, such as a footer or merged cells, compose a native `<table>` from [\<TableRow>](/ui/table-row), [\<TableCell>](/ui/table-cell), and [\<TableHeaderCell>](/ui/table-header-cell). They accept the native attributes of `<tr>`, `<td>`, and `<th>`. The classes of `<Table>` itself are not added to a native `<table>`:

```:parts View
Unknown example: parts
```
```tsx Code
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
        <TableHeaderCell>Item</TableHeaderCell>
        <TableHeaderCell>Price</TableHeaderCell>
      </TableRow>
    </thead>
    <tbody>
      <TableRow>
        <TableCell>Coffee</TableCell>
        <TableCell>$4</TableCell>
      </TableRow>
    </tbody>
    <tfoot>
      <TableRow>
        <TableCell colspan={2}>Total: $4</TableCell>
      </TableRow>
    </tfoot>
  </table>
)
```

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

```tsx .env
RD_UI_TABLE='@theme/table'
```
```tsx theme/table.tsx
import { TableComponent } from 'rundom'
import type { TableProps } from 'rundom'

export function Table (props: TableProps) {
  return <TableComponent {...props} data-testid='table' />
}
```

## What's Next?
---

- [\<For>](/for) explains how rows and columns are reconciled
- [\<TableCell>](/ui/table-cell) and [\<TableRow>](/ui/table-row) describe the table parts
- [\<Flex>](/ui/flex) helps arrange content around a table and inside cells
