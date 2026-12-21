import { Slot } from 'rune-hub'

import { Select } from './Select'

import { rundom } from '../../../rundom'
import { Option } from '../../controls'

const flush = (time = 0) => new Promise(resolve => setTimeout(resolve, time))

const open = async () => {
  const trigger = document.querySelector('label')!

  await flush()
  trigger.click()
  await flush(10)

  return { trigger, card: document.body.lastElementChild as HTMLElement }
}

const findRow = (card: HTMLElement, text: string) => {
  const row = Array.from(card.querySelectorAll<HTMLElement>('*')).find(element => {
    return !element.children.length && element.textContent === text
  })

  if (!row) throw new Error(`Row "${text}" was not rendered`)

  return row
}

global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}))

afterEach(() => {
  document.body.innerHTML = ''
})

describe('Select', () => {
  it('renders the selected value and opens the searchable list', async () => {
    const queries: string[] = []

    rundom(
      <Select
        values={['Apple', 'Banana']}
        selected='Apple'
        label='Fruit'
        onSearch={query => queries.push(query)}
      />,
    )

    expect(document.body.textContent).toContain('Fruit')
    expect(document.body.textContent).toContain('Apple')

    const { card } = await open()
    const input = card.querySelector('input')!

    expect(input).not.toBeNull()
    expect(queries).toEqual([''])

    input.value = 'ban'
    input.dispatchEvent(new Event('input', { bubbles: true }))
    await flush()

    expect(queries).toEqual(['', 'ban'])
  })

  it('updates the selection when a row is clicked', async () => {
    const selected = new Slot<string | undefined>(() => undefined)

    rundom(
      <Select values={['Apple', 'Banana']} selected={selected} />,
    )

    const { card } = await open()

    findRow(card, 'Apple').click()
    await flush()

    expect(selected.value).toBe('Apple')
  })

  it('keeps the selection internally when selected is omitted', async () => {
    rundom(
      <Select values={['Apple', 'Banana']} label='Fruit' />,
    )

    const { trigger, card } = await open()

    expect(trigger.textContent).toContain('Select')

    findRow(card, 'Apple').click()
    await flush()

    expect(trigger.textContent).toContain('Apple')
  })

  it('toggles values internally in multiple mode', async () => {
    rundom(
      <Select values={['Apple', 'Banana']} multiple label='Fruit' />,
    )

    const { trigger, card } = await open()

    findRow(card, 'Apple').click()
    await flush()

    expect(trigger.textContent).toContain('Apple')

    findRow(card, 'Apple').click()
    await flush()

    expect(trigger.textContent).not.toContain('Apple')
  })

  it('renders the selected values separated by commas', () => {
    const selected = new Slot<string[]>(() => ['Apple', 'Cherry'])

    rundom(
      <Select values={['Apple', 'Banana', 'Cherry']} selected={selected} multiple />,
    )

    expect(document.querySelector('label')!.textContent).toContain('Apple, Cherry')
  })

  it('renders custom rows and values for objects', async () => {
    interface City {
      id: string
      name: string
    }

    const cities: City[] = [
      { id: 'paris', name: 'Paris' },
      { id: 'tokyo', name: 'Tokyo' },
    ]

    const selected = new Slot<string | undefined>(() => undefined)

    rundom(
      <Select
        values={cities}
        selected={selected}
        key='id'
        children={({ value, props }) => (
          <Option {...props}>
            {value.name}
          </Option>
        )}
      />,
    )

    const { trigger, card } = await open()

    findRow(card, 'Paris').click()
    await flush()

    expect(selected.value).toBe('paris')
    expect(trigger.textContent).toContain('Paris')
  })
})
