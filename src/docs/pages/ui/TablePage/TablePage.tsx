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
import { use } from '../../../../utils'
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
  ]

  const data = [
    { id: '1', name: 'Alice', role: 'Admin' },
    { id: '2', name: 'Bob', role: 'Editor' },
  ]

  const examples: HighlightExamples = {
    columns: (
      <Table
        columns={['name', 'role']}
        data={[
          { name: 'Alice', role: 'Admin' },
          { name: 'Bob', role: 'Editor' },
        ]}
      />
    ),
    data: (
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
    ),
    columnsKey: (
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
    ),
    key: (
      <Table
        columns={['name', 'role']}
        data={[
          { id: '1', name: 'Alice', role: 'Admin' },
          { id: '2', name: 'Bob', role: 'Editor' },
        ]}
        key='id'
      />
    ),
    children: (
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
    ),
    renderHeaderCell: (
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
