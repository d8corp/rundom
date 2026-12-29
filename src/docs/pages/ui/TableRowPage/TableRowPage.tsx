import type { HighlightExamples } from '@docs/ui'

import { message } from '../../../../helpers'
import {
  Table,
  TableCell,
  TableHeaderCell,
  TableRow,
} from '../../../../ui'
import { MarkdownTemplate } from '../../../templates'
import description from './TableRowPage.md'

const rows = [
  { id: '1', name: 'Alice', role: 'Admin' },
  { id: '2', name: 'Bob', role: 'Editor' },
]

const selectRow = () => message('Row selected')

export default function TableRowPage () {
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
            <TableCell>Admin</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Bob</TableCell>
            <TableCell>Editor</TableCell>
          </TableRow>
        </tbody>
      </table>
    ),
    renderRow: (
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
    ),
    attributes: (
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
    ),
  }

  return <MarkdownTemplate text={description} examples={examples} />
}
