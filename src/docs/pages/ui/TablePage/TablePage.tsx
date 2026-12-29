import type { HighlightExamples } from '@docs/ui'
import { Slot } from 'rune-hub'

import {
  Button,
  Flex,
  Table,
  TableCell,
  TableHeaderCell,
  TableRow,
} from '../../../../ui'
import { MarkdownTemplate } from '../../../templates'
import description from './TablePage.md'

export default function TablePage () {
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

  const columns = [
    { id: 'name', title: 'Name' },
    { id: 'role', title: 'Role' },
  ] as const

  const data = [
    { id: '1', name: 'Alice', role: 'Admin' },
    { id: '2', name: 'Bob', role: 'Editor' },
  ]

  const examples: HighlightExamples = {
    columns: (
      <Table
        columns={['name', 'role']}
        rows={[
          { name: 'Alice', role: 'Admin' },
          { name: 'Bob', role: 'Editor' },
        ]}
      />
    ),
    data: (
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
    ),
    columnsKey: (
      <Table
        columns={columns}
        columnsKey='id'
        rows={data}
        rowsKey='id'
        renderCell={({ props, row, columnKey }) => (
          <TableCell {...props}>
            {row[columnKey]}
          </TableCell>
        )}
        renderHeaderCell={({ props, column }) => (
          <TableHeaderCell {...props}>
            {column.title}
          </TableHeaderCell>
        )}
      />
    ),
    key: (
      <Table
        columns={['name', 'role']}
        rows={[
          { id: '1', name: 'Alice', role: 'Admin' },
          { id: '2', name: 'Bob', role: 'Editor' },
        ]}
        rowsKey='id'
      />
    ),
    renderCell: (
      <Table
        columns={['name', 'role']}
        renderCell={({ props, row, column }) => (
          <TableCell {...props}>
            {row[column].toUpperCase()}
          </TableCell>
        )}
        rows={[
          { name: 'Alice', role: 'Admin' },
          { name: 'Bob', role: 'Editor' },
        ]}
      />
    ),
    renderHeaderCell: (
      <Table
        columns={['name', 'role']}
        rows={[
          { name: 'Alice', role: 'Admin' },
          { name: 'Bob', role: 'Editor' },
        ]}
        renderHeaderCell={({ props, column }) => (
          <TableHeaderCell {...props}>
            {column.toUpperCase()}
          </TableHeaderCell>
        )}
      />
    ),
    parts: (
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
    ),
  }

  return <MarkdownTemplate text={description} examples={examples} />
}
