# TableHeaderCell

The `<TableHeaderCell>` component renders a header cell of a table on the native `<th>` element.
It is a part of [\<Table>](/ui/table): the table renders a `<TableHeaderCell>` for every header cell and lets you customize it with [Render header cell](/ui/table#render-header-cell).
You can also render `<TableHeaderCell>` directly inside a native `<table>` when you build the markup manually.
`<TableHeaderCell>` has no props of its own and accepts all standard `<th>` element attributes such as `colspan`, `rowspan`, `headers`, `class`, `style`, and event handlers.

## Basic usage
---

[\<Table>](/ui/table) renders `<TableHeaderCell>` for every header cell by default. Each header cell displays the column key:

```:basic View
Unknown example: basic
```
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

## In Table
---

Pass `renderHeaderCell` to customize the header cell content while keeping the default props: spread `props` into `<TableHeaderCell>` and render the column title or any content:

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
    renderHeaderCell={({ props, column }) => (
      <TableHeaderCell {...props}>
        {column.title}
      </TableHeaderCell>
    )}
  />
)
```

## Headers
---

Use the native `headers` attribute on a cell to reference the header cells that describe it.
When you build a table manually inside a native `<table>`, render the header, rows, and cells directly:

```:headers View
Unknown example: headers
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
        <TableHeaderCell id='name'>
          Name
        </TableHeaderCell>
        <TableHeaderCell id='role'>
          Role
        </TableHeaderCell>
      </TableRow>
    </thead>
    <tbody>
      <TableRow>
        <TableCell headers='name'>
          Alice
        </TableCell>
        <TableCell headers='role'>
          Admin
        </TableCell>
      </TableRow>
    </tbody>
  </table>
)
```

## Theme
---

The default styles of `<TableHeaderCell>` come from the theme and are configured with environment variables. Every variable is optional — set only the ones you need.

| Variable | Description |
|----------|-------------|
| `RD_THEME_TABLE_HEADER_CELL` | CSS of the header cell that is added to the page |
| `RD_THEME_TABLE_HEADER_CELL__ROOT` | Class name(s) of the header cell, always applied |

### Replacing the component

Set `RD_UI_TABLE_HEADER_CELL` to a module alias, and `<TableHeaderCell>` will be taken from the `TableHeaderCell` export of that module:

```tsx .env
RD_UI_TABLE_HEADER_CELL='@theme/table-header-cell'
```
```tsx theme/table-header-cell.tsx
import {
  TableHeaderCellComponent,
  TableHeaderCellProps,
} from 'rundom'

export function TableHeaderCell (
  props: TableHeaderCellProps
) {
  return (
    <TableHeaderCellComponent
      {...props}
      data-testid='table-header-cell'
    />
  )
}
```

## What's Next?
---

- Read [\<Table>](/ui/table) to build a table from data
- Learn about [\<TableRow>](/ui/table-row) and [\<TableCell>](/ui/table-cell)
- Explore [\<For>](/for) to understand column reconciliation
