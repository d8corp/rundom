import { Slot } from 'rune-hub'

import { TableCell } from '../TableCell'
import { TableHeaderCell } from '../TableHeaderCell'
import { TableRow } from '../TableRow'
import { Table } from './Table'

import { rundom } from '../../../rundom'
import { use } from '../../../utils'

const flush = async (time?: number) => {
  await new Promise(resolve => setTimeout(resolve, time))
}

afterEach(() => {
  document.body.innerHTML = ''
})

describe('Table', () => {
  it('renders native table structure with default cells', () => {
    rundom(
      <Table
        class='users'
        columns={['name', 'role']}
        rows={[
          { name: 'Alice', role: 'Admin' },
          { name: 'Bob', role: 'User' },
        ]}
      />,
    )

    const table = document.querySelector('table')!
    const headRow = table.tHead!.rows[0]
    const bodyRows = Array.from(table.tBodies[0].rows)

    expect(table.className).toBe('users')
    expect(table.children[0].tagName).toBe('THEAD')
    expect(table.children[1].tagName).toBe('TBODY')

    expect(Array.from(headRow.cells).map(cell => `${cell.tagName}:${cell.textContent}`))
      .toEqual(['TH:name', 'TH:role'])

    expect(bodyRows.map(row => Array.from(row.cells).map(cell => `${cell.tagName}:${cell.textContent}`)))
      .toEqual([
        ['TD:Alice', 'TD:Admin'],
        ['TD:Bob', 'TD:User'],
      ])
  })

  it('supports custom columns, cells and header cells', () => {
    const columns = [
      { id: 'name', title: 'Name' },
      { id: 'role', title: 'Role' },
    ]

    const rows = [
      { id: 'a', name: 'Alice', role: 'Admin' },
      { id: 'b', name: 'Bob', role: 'User' },
    ]

    rundom(
      <Table
        columns={columns}
        columnsKey='id'
        rows={rows}
        rowsKey='id'
        renderHeaderCell={({ props, column }) => (
          <TableHeaderCell {...props} class='header-cell'>
            {`${use(column).title}!`}
          </TableHeaderCell>
        )}
        renderCell={({ props, row, column, rowKey, columnKey }) => {
          const rowValue = use(row) as Record<string, string>
          const columnValue = use(column)

          return (
            <TableCell
              {...props}
              class='body-cell'
              data-row={String(rowKey)}
              data-column={String(columnKey)}
            >
              {rowValue[columnValue.id]}
            </TableCell>
          )
        }}
      />,
    )

    const headers = Array.from(document.querySelectorAll('th'))
    const cells = Array.from(document.querySelectorAll('td'))

    expect(headers.map(cell => cell.textContent)).toEqual(['Name!', 'Role!'])
    expect(headers.every(cell => cell.className === 'header-cell')).toBe(true)
    expect(cells.map(cell => cell.textContent)).toEqual(['Alice', 'Admin', 'Bob', 'User'])
    expect(cells.every(cell => cell.className === 'body-cell')).toBe(true)
    expect(cells.map(cell => cell.dataset.row)).toEqual(['a', 'a', 'b', 'b'])
    expect(cells.map(cell => cell.dataset.column)).toEqual(['name', 'role', 'name', 'role'])
  })

  it('forwards headerProps to the thead element', () => {
    rundom(
      <Table
        columns={['name']}
        headerProps={{
          class: 'table-header',
          'data-caption': 'Users',
        }}
        rows={[{ name: 'Alice' }]}
      />,
    )

    const thead = document.querySelector('thead')!

    expect(thead.className).toBe('table-header')
    expect(thead.getAttribute('data-caption')).toBe('Users')
  })

  it('supports a custom row renderer', () => {
    rundom(
      <Table
        columns={['name', 'role']}
        rows={[
          { id: 'a', name: 'Alice', role: 'Admin' },
          { id: 'b', name: 'Bob', role: 'User' },
        ]}
        rowsKey='id'
        renderRow={({ props, row, rowIndex, rowKey }) => (
          <TableRow
            {...props}
            class={`row-${rowIndex}`}
            data-row={String(rowKey)}
            data-role={row.role}
          />
        )}
      />,
    )

    const rows = Array.from(document.querySelectorAll<HTMLTableRowElement>('tbody tr'))

    expect(rows.map(row => row.className)).toEqual(['row-0', 'row-1'])
    expect(rows.map(row => row.dataset.row)).toEqual(['a', 'b'])
    expect(rows.map(row => row.dataset.role)).toEqual(['Admin', 'User'])
    expect(rows.map(row => row.textContent)).toEqual(['AliceAdmin', 'BobUser'])
  })

  it('updates rows when reactive data changes', async () => {
    const data = new Slot(() => [
      { id: 'a', name: 'Alice', role: 'Admin' },
      { id: 'b', name: 'Bob', role: 'User' },
    ])

    rundom(
      <Table
        columns={['name', 'role']}
        rows={data}
        rowsKey='id'
      />,
    )

    expect(Array.from(document.querySelectorAll('tbody tr')).map(row => row.textContent))
      .toEqual(['AliceAdmin', 'BobUser'])

    data.set([
      { id: 'a', name: 'Alice Smith', role: 'Admin' },
      { id: 'c', name: 'Carol', role: 'Editor' },
    ])

    await flush()

    expect(Array.from(document.querySelectorAll('tbody tr')).map(row => row.textContent))
      .toEqual(['Alice SmithAdmin', 'CarolEditor'])
  })

  it('updates columns when reactive columns change', async () => {
    const columns = new Slot(() => [
      { id: 'name', title: 'Name' },
      { id: 'role', title: 'Role' },
    ])

    const data = [
      { id: 'a', name: 'Alice', role: 'Admin', email: 'alice@example.com' },
    ]

    rundom(
      <Table
        columns={columns}
        columnsKey='id'
        rows={data}
        rowsKey='id'
        renderHeaderCell={({ props, column }) => (
          <TableHeaderCell {...props}>
            {use(column).title}
          </TableHeaderCell>
        )}
        renderCell={({ props, row, column }) => {
          const rowValue = use(row) as Record<string, string>
          const columnValue = use(column)

          return (
            <TableCell {...props}>
              {rowValue[columnValue.id]}
            </TableCell>
          )
        }}
      />,
    )

    expect(Array.from(document.querySelectorAll('th')).map(cell => cell.textContent))
      .toEqual(['Name', 'Role'])

    expect(Array.from(document.querySelectorAll('td')).map(cell => cell.textContent))
      .toEqual(['Alice', 'Admin'])

    columns.set([
      { id: 'role', title: 'Access' },
      { id: 'name', title: 'Full name' },
      { id: 'email', title: 'Email' },
    ])

    await flush()

    expect(Array.from(document.querySelectorAll('th')).map(cell => cell.textContent))
      .toEqual(['Access', 'Full name', 'Email'])

    expect(Array.from(document.querySelectorAll('td')).map(cell => cell.textContent))
      .toEqual(['Admin', 'Alice', 'alice@example.com'])
  })

  it('renders standalone table parts with native attributes', () => {
    rundom(
      <table>
        <thead>
          <TableRow class='head-row'>
            <TableHeaderCell class='head-cell' headers='name'>Name</TableHeaderCell>
          </TableRow>
        </thead>
        <tbody>
          <TableRow class='body-row'>
            <TableCell class='body-cell' colspan={2}>Alice</TableCell>
          </TableRow>
        </tbody>
      </table>,
    )

    const headRow = document.querySelector('tr')!
    const headerCell = document.querySelector('th')!
    const bodyRow = document.querySelectorAll('tr')[1]
    const cell = document.querySelector('td')!

    expect(headRow.className).toBe('head-row')
    expect(headerCell.className).toBe('head-cell')
    expect(headerCell.getAttribute('headers')).toBe('name')
    expect(bodyRow.className).toBe('body-row')
    expect(cell.className).toBe('body-cell')
    expect(cell.getAttribute('colspan')).toBe('2')
  })
})
