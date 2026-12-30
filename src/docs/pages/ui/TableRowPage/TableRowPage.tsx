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

const showMessage = () => message('Row selected')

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
      <Table
        columns={['name', 'role']}
        rows={rows}
        rowsKey='id'
        renderRow={({ props, row }) => (
          <TableRow
            {...props}
            data-role={row.role}
            onclick={showMessage}
            style={{ 'font-weight': 'bold' }}
          />
        )}
      />
    ),
  }

  return <MarkdownTemplate text={description} examples={examples} />
}
