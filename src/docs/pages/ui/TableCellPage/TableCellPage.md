# TableCell

The `<TableCell>` component renders a body cell of a table on the native `<td>` element.
It is a part of [\<Table>](/ui/table): the table renders a `<TableCell>` for every body cell and lets you customize it with [Render cell](/ui/table#render-cell).
You can also render `<TableCell>` directly inside a native `<table>` when you build the markup manually.
`<TableCell>` has no props of its own and accepts all standard `<td>` element attributes such as `colspan`, `rowspan`, `headers`, `class`, `style`, and event handlers.

## Basic usage
---

[\<Table>](/ui/table) renders `<TableCell>` for every body cell by default. Each cell displays the matching field of the row:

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

## Content
---

Pass `renderCell` to customize the cell content while keeping the default cell props: spread `props` into `<TableCell>` and render text or any JSX:

```:content View
Unknown example: content
```
```tsx Code
import {
  rundom,
  Table,
  TableCell,
  Text,
} from 'rundom'

const rows = [
  { name: 'Alice', role: 'Admin' },
  { name: 'Bob', role: 'Editor' },
]

rundom(
  <Table
    columns={['name', 'role']}
    rows={rows}
    renderCell={({ props, row, column }) => (
      <TableCell {...props}>
        {column === 'role'
          ? <Text color='success'>{row.role}</Text>
          : <strong>{row.name}</strong>}
      </TableCell>
    )}
  />
)
```

## Spans
---

Native `colspan` and `rowspan` merge cells across columns and rows.
Use the components directly inside a native `<table>` when you need this markup:

```:spans View
Unknown example: spans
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
        <TableHeaderCell colspan={2}>User</TableHeaderCell>
      </TableRow>
    </thead>
    <tbody>
      <TableRow>
        <TableCell>Alice</TableCell>
        <TableCell rowspan={2}>Admin</TableCell>
      </TableRow>
      <TableRow>
        <TableCell>Bob</TableCell>
      </TableRow>
    </tbody>
  </table>
)
```

## Theme
---

The default styles of `<TableCell>` come from the theme and are configured with environment variables. Every variable is optional — set only the ones you need.

| Variable | Description |
|----------|-------------|
| `RD_THEME_TABLE_CELL` | CSS of the cell that is added to the page |
| `RD_THEME_TABLE_CELL__ROOT` | Class name(s) of the cell, always applied |

### Replacing the component

Set `RD_UI_TABLE_CELL` to a module alias, and `<TableCell>` will be taken from the `TableCell` export of that module:

```tsx .env
RD_UI_TABLE_CELL='@theme/table-cell'
```
```tsx theme/table-cell.tsx
import { TableCellComponent, TableCellProps } from 'rundom'

export function TableCell (props: TableCellProps) {
  return <TableCellComponent {...props} data-testid='table-cell' />
}
```

## What's Next?
---

- Read [\<Table>](/ui/table) to build a table from data
- Learn about [\<TableRow>](/ui/table-row) and [\<TableHeaderCell>](/ui/table-header-cell)
- Explore [\<For>](/for) to understand cell reconciliation
