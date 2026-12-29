# TableRow

The `<TableRow>` component renders a row of a table on the native `<tr>` element.
It is a part of [\<Table>](/ui/table) and can be used inside its renderers or directly inside a native `<table>`.
`<TableRow>` has no props of its own and accepts all standard `<tr>` element attributes such as `class`, `style`, `id`, and event handlers.

## Basic usage
---

`<TableRow>` wraps a group of cells. Use [\<TableCell>](/ui/table-cell) for body cells and [\<TableHeaderCell>](/ui/table-header-cell) for header cells, or native `<td>` and `<th>` elements:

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

The row renders its children as-is, so cells can contain text or any JSX:

```tsx
//! View
//> content
//! Code
import { rundom, TableCell, TableRow } from 'rundom'

rundom(
  <table>
    <tbody>
      <TableRow>
        <TableCell>
          <strong>Alice</strong>
        </TableCell>
        <TableCell>Admin</TableCell>
      </TableRow>
      <TableRow>
        <TableCell>Bob</TableCell>
        <TableCell>Editor</TableCell>
      </TableRow>
    </tbody>
  </table>
)
```

## In Table
---

[\<Table>](/ui/table) renders `<TableRow>` for every row by default. Pass `renderRow` to customize a row while keeping the default cells: spread `props` into `<TableRow>` and add the attributes you need:

```tsx
//! View
//> renderRow
//! Code
import { rundom, Table, TableRow } from 'rundom'

const rows = [
  { id: '1', name: 'Alice', role: 'Admin' },
  { id: '2', name: 'Bob', role: 'Editor' },
]

rundom(
  <Table
    columns={['name', 'role']}
    rows={rows}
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

## Attributes
---

Every native `<tr>` attribute is available, including `class`, `style`, `data-*`, `aria-*`, and event handlers:

```tsx
//! View
//> attributes
//! Code
import {
  rundom,
  TableCell,
  TableRow,
  message,
} from 'rundom'

const selectRow = () => message('Row selected')

rundom(
  <table>
    <tbody>
      <TableRow
        onclick={selectRow}
        style={{ 'font-weight': 'bold' }}
      >
        <TableCell>Alice</TableCell>
        <TableCell>Admin</TableCell>
      </TableRow>
    </tbody>
  </table>
)
```

## Theme
---

The default styles of `<TableRow>` come from the theme and are configured with environment variables. Every variable is optional — set only the ones you need.

| Variable | Description |
|----------|-------------|
| `RD_THEME_TABLE_ROW` | CSS of the row that is added to the page |
| `RD_THEME_TABLE_ROW__ROOT` | Class name(s) of the row, always applied |

### Replacing the component

Set `RD_UI_TABLE_ROW` to a module alias, and `<TableRow>` will be taken from the `TableRow` export of that module:

```tsx
//! .env
RD_UI_TABLE_ROW='@theme/table-row'
//! theme/table-row.tsx
import { TableRowComponent, TableRowProps } from 'rundom'

export function TableRow (props: TableRowProps) {
  return <TableRowComponent {...props} data-testid='table-row' />
}
```

## What's Next?
---

- Read [\<Table>](/ui/table) to build a table from data
- Learn about [\<TableCell>](/ui/table-cell) and [\<TableHeaderCell>](/ui/table-header-cell)
- Explore [\<For>](/for) to understand row reconciliation
