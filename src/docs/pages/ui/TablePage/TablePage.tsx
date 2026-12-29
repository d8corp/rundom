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

  const tableRows = [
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
    rows: (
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
        rows={tableRows}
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
    rowsKey: (
      <Table
        columns={['name', 'role']}
        rows={[
          { id: '1', name: 'Alice', role: 'Admin' },
          { id: '2', name: 'Bob', role: 'Editor' },
        ]}
        rowsKey='id'
      />
    ),
    size: (
      <Flex vertical gap={12}>
        {(['s', 'm', 'l'] as const).map(size => (
          <Table
            columns={['name', 'role']}
            rows={[
              { name: 'Alice', role: 'Admin' },
              { name: 'Bob', role: 'Editor' },
            ]}
            size={size}
          />
        ))}
      </Flex>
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
    renderRow: (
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
    ),
    headerProps: (
      <Table
        columns={['name', 'role']}
        rows={[
          { name: 'Alice', role: 'Admin' },
          { name: 'Bob', role: 'Editor' },
        ]}
        headerProps={{
          class: 'users-header',
          style: { 'background-color': '#f4f4f5' },
        }}
      />
    ),
    bodyProps: (
      <Table
        columns={['name', 'role']}
        rows={[
          { name: 'Alice', role: 'Admin' },
          { name: 'Bob', role: 'Editor' },
        ]}
        bodyProps={{
          class: 'users-body',
          style: { 'background-color': '#fafafa' },
        }}
      />
    ),
    headerRowProps: (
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
    ),
    typing: (
      <Table
        columns={['name', 'role'] as const}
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
