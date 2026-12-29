import type { HighlightExamples } from '@docs/ui'

import {
  Table,
  TableCell,
  TableHeaderCell,
  TableRow,
} from '../../../../ui'
import { MarkdownTemplate } from '../../../templates'
import description from './TableHeaderCellPage.md'

const columns = [
  { id: 'name', title: 'Name' },
  { id: 'role', title: 'Role' },
] as const

const rows = [
  { name: 'Alice', role: 'Admin' },
  { name: 'Bob', role: 'Editor' },
]

export default function TableHeaderCellPage () {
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
    headers: (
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
            <TableCell headers='name'>Alice</TableCell>
            <TableCell headers='role'>Admin</TableCell>
          </TableRow>
        </tbody>
      </table>
    ),
    renderHeaderCell: (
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
    ),
  }

  return <MarkdownTemplate text={description} examples={examples} />
}
