import { Slot } from 'rune-hub'

import { GridItem } from './GridItem'

import { rundom } from '../../../rundom'
import { Grid } from '../../primitive/Grid'

afterEach(() => {
  document.body.innerHTML = ''
})

describe('GridItem', () => {
  it('renders children in a div by default', () => {
    rundom(<GridItem>Item</GridItem>)

    expect(document.body.innerHTML).toBe('<div>Item</div>')
  })

  it('applies placement and alignment props', () => {
    rundom(
      <GridItem
        alignSelf='center'
        area='main'
        column={2}
        columnSpan={2}
        justifySelf='end'
        order={3}
        row={[1, 'span 2']}
      >
        Item
      </GridItem>,
    )

    const item = document.querySelector('div')!

    expect(item.style.getPropertyValue('grid-column')).toBe('2 / span 2')
    expect(item.style.getPropertyValue('grid-row')).toBe('1 / span 2')
    expect(item.style.getPropertyValue('grid-area')).toBe('main')
    expect(item.style.getPropertyValue('align-self')).toBe('center')
    expect(item.style.getPropertyValue('justify-self')).toBe('end')
    expect(item.style.getPropertyValue('order')).toBe('3')
  })

  it('uses string placements as is and numbers as line numbers', () => {
    rundom(
      <Grid>
        <GridItem column={2} row='span 2'>first</GridItem>
        <GridItem column='span 3' row={['1', 3]}>second</GridItem>
      </Grid>,
    )

    const items = Array.from(document.querySelectorAll('div > div')) as HTMLElement[]

    expect(items[0].style.getPropertyValue('grid-column')).toBe('2')
    expect(items[0].style.getPropertyValue('grid-row')).toBe('span 2')
    expect(items[1].style.getPropertyValue('grid-column')).toBe('span 3')
    expect(items[1].style.getPropertyValue('grid-row')).toBe('1 / 3')
  })

  it('creates spans with and without a starting line', () => {
    rundom(
      <Grid>
        <GridItem columnSpan={3} rowSpan={2}>first</GridItem>
        <GridItem column={2} columnSpan={3} row={4} rowSpan={2}>second</GridItem>
      </Grid>,
    )

    const items = Array.from(document.querySelectorAll('div > div')) as HTMLElement[]

    expect(items[0].style.getPropertyValue('grid-column')).toBe('span 3')
    expect(items[0].style.getPropertyValue('grid-row')).toBe('span 2')
    expect(items[1].style.getPropertyValue('grid-column')).toBe('2 / span 3')
    expect(items[1].style.getPropertyValue('grid-row')).toBe('4 / span 2')
  })

  it('updates reactive props', () => {
    const column = new Slot<number | string>(() => 1)
    const columnSpan = new Slot<number>(() => 1)
    const order = new Slot<number>(() => 2)

    rundom(
      <GridItem column={column} columnSpan={columnSpan} order={order}>
        Item
      </GridItem>,
    )

    const item = document.querySelector('div')!

    expect(item.style.getPropertyValue('grid-column')).toBe('1 / span 1')
    expect(item.style.getPropertyValue('order')).toBe('2')

    column.set(3)
    columnSpan.set(2)
    order.set(-1)

    expect(item.style.getPropertyValue('grid-column')).toBe('3 / span 2')
    expect(item.style.getPropertyValue('order')).toBe('-1')
  })

  it('renders another element through as and keeps native props', () => {
    rundom(
      <GridItem as='button' class='item' column={1} style={{ color: 'red' }} data-id='item'>
        Button
      </GridItem>,
    )

    const item = document.querySelector('button')!

    expect(item.className).toBe('item')
    expect(item.dataset.id).toBe('item')
    expect(item.style.color).toBe('red')
    expect(item.style.getPropertyValue('grid-column')).toBe('1')
  })

  it('lets the style prop override placement props', () => {
    rundom(
      <GridItem column={1} style={{ 'grid-column': 'span 4' }}>
        Item
      </GridItem>,
    )

    expect(document.querySelector('div')!.style.getPropertyValue('grid-column')).toBe('span 4')
  })
})
