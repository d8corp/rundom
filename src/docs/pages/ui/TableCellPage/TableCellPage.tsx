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
    content: (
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
    renderCell: (
      <Table
        columns={['name', 'role']}
        rows={rows}
        renderCell={({ props, row, column }) => (
          <TableCell {...props}>
            {row[column].toUpperCase()}
          </TableCell>
        )}
      />
    ),
  }

  return <MarkdownTemplate text={description} examples={examples} />
}
