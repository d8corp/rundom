import type { HighlightExamples } from '@docs/ui'
import { Slot } from 'rune-hub'

import { message } from '../../../../helpers'
import {
  Button,
  Flex,
  Table,
  TableCell,
  TableHeaderCell,
  TableRow,
} from '../../../../ui'
import { inject, use } from '../../../../utils'
import { MarkdownTemplate } from '../../../templates'
import description from './TablePage.md'

function BasicExample () {
  return (
    <Table
      columns={['name', 'role']}
      rows={[
        { name: 'Alice', role: 'Admin' },
        { name: 'Bob', role: 'Editor' },
      ]}
    />
  )
}

function ColumnsExample () {
  const columns = [
    { id: 'name', title: 'Name' },
    { id: 'role', title: 'Role' },
  ] as const

  const rows = [
    { name: 'Alice', role: 'Admin' },
    { name: 'Bob', role: 'Editor' },
  ]

  return (
    <Table
      columns={columns}
      columnsKey='id'
      rows={rows}
    />
  )
}

function RenderHeaderCellExample () {
  const columns = [
    { id: 'name', title: 'Full name' },
    { id: 'role', title: 'Access level' },
  ] as const

  const rows = [
    { name: 'Alice', role: 'Admin' },
    { name: 'Bob', role: 'Editor' },
  ]

  return (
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
}

function RenderCellExample () {
  const rows = [
    { name: 'Alice', price: 1200 },
    { name: 'Bob', price: 850 },
  ]

  return (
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
}

function RowsExample () {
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

  return (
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
}

function RowsKeyExample () {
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

  return (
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
}

function ColumnsKeyExample () {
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

  return (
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
}

function RenderRowExample () {
  const selected = new Slot(() => 'a')

  const select = (id: string) => selected.set(id)

  const rows = [
    { id: 'a', name: 'Alice', role: 'Admin' },
    { id: 'b', name: 'Bob', role: 'Editor' },
  ]

  return (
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
}

function SizeExample () {
  const rows = [
    { name: 'Alice', role: 'Admin' },
  ]

  return (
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
}

function EmptyExample () {
  const rows = new Slot(
    (): { name: string }[] => [],
  )

  const toggleRows = () => rows.set(
    rows.raw.length ? [] : [{ name: 'Alice' }],
  )

  return (
    <Flex vertical gap={8} align='start'>
      <Table columns={['name']} rows={rows} />
      {() => use(rows).length ? null : 'No users yet'}
      <Button size='s' onclick={toggleRows}>
        Toggle data
      </Button>
    </Flex>
  )
}

function SortingExample () {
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

  return (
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
}

function HeaderPropsExample () {
  return (
    <Table
      columns={['name', 'role']}
      rows={[{ name: 'Alice', role: 'Admin' }]}
      headerProps={{
        style: { 'text-transform': 'uppercase' },
      }}
    />
  )
}

function HeaderRowPropsExample () {
  return (
    <Table
      columns={['name', 'role']}
      rows={[{ name: 'Alice', role: 'Admin' }]}
      headerRowProps={{
        style: { 'font-style': 'italic' },
      }}
    />
  )
}

function BodyPropsExample () {
  const handleClick = (e: MouseEvent) => {
    const cell = (e.target as HTMLElement)
      .closest('td')

    if (cell) message(cell.textContent)
  }

  return (
    <Table
      columns={['name', 'role']}
      rows={[{ name: 'Alice', role: 'Admin' }]}
      bodyProps={{ onclick: handleClick }}
    />
  )
}

function TypingExample () {
  const rows = [
    { userName: 'Alice', role: 'Admin' },
    { userName: 'Bob', role: 'Editor' },
  ]

  return (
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
}

function PartsExample () {
  return (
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
}

export default function TablePage () {
  const examples: HighlightExamples = {
    basic: <BasicExample />,
    columns: <ColumnsExample />,
    renderHeaderCell: <RenderHeaderCellExample />,
    renderCell: <RenderCellExample />,
    rows: <RowsExample />,
    rowsKey: <RowsKeyExample />,
    columnsKey: <ColumnsKeyExample />,
    renderRow: <RenderRowExample />,
    size: <SizeExample />,
    empty: <EmptyExample />,
    sorting: <SortingExample />,
    headerProps: <HeaderPropsExample />,
    headerRowProps: <HeaderRowPropsExample />,
    bodyProps: <BodyPropsExample />,
    typing: <TypingExample />,
    parts: <PartsExample />,
  }

  return <MarkdownTemplate text={description} examples={examples} />
}
