# TableCell

The `<TableCell>` component renders a body cell of a table on the native `<td>` element.
It is a part of [\<Table>](/ui/table) and can be used inside its renderers or directly inside a native `<table>`.
`<TableCell>` has no props of its own and accepts all standard `<td>` element attributes such as `colspan`, `rowspan`, `headers`, `class`, `style`, and event handlers.

## Basic usage
---

Use `<TableCell>` inside a [\<TableRow>](/ui/table-row) for body cells:

```tsx
//! View
//> basic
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

## Content
---

The cell renders its children as-is, so it can contain text or any JSX:

```tsx
//! View
//> content
//! Code
import {
  rundom,
  TableCell,
  TableRow,
  Text,
} from 'rundom'

rundom(
  <table>
    <tbody>
      <TableRow>
        <TableCell>
          <strong>Alice</strong>
        </TableCell>
        <TableCell>
          <Text color='success'>Admin</Text>
        </TableCell>
      </TableRow>
    </tbody>
  </table>
)
```

## Spans
---

Native `colspan` and `rowspan` merge cells across columns and rows:

```tsx
//! View
//> spans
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

## In Table
---

[\<Table>](/ui/table) renders `<TableCell>` for every body cell by default. Pass `renderCell` to customize it while keeping the default props: spread `props` into `<TableCell>` and render your content:

```tsx
//! View
//> renderCell
//! Code
import { rundom, Table, TableCell } from 'rundom'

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
        {row[column].toUpperCase()}
      </TableCell>
    )}
  />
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

```tsx
//! .env
RD_UI_TABLE_CELL='@theme/table-cell'
//! theme/table-cell.tsx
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
