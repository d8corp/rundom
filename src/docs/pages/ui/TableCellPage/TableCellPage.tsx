import type { HighlightExamples } from '@docs/ui'

import {
  Table,
  TableCell,
  TableHeaderCell,
  TableRow,
  Text,
} from '../../../../ui'
import { MarkdownTemplate } from '../../../templates'
import description from './TableCellPage.md'

const rows = [
  { name: 'Alice', role: 'Admin' },
  { name: 'Bob', role: 'Editor' },
]

export default function TableCellPage () {
  const examples: HighlightExamples = {
    basic: (
      <Table
        columns={['name', 'role']}
        rows={rows}
      />
    ),
    content: (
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
    ),
    spans: (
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
    ),
  }

  return <MarkdownTemplate text={description} examples={examples} />
}
