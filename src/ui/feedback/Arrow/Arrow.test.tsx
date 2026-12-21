import { Slot } from 'rune-hub'

import { Arrow } from './Arrow'

import { rundom } from '../../../rundom'

afterEach(() => {
  document.body.innerHTML = ''
})

describe('Arrow', () => {
  it('renders a span element', () => {
    rundom(<Arrow />)

    const arrow = document.querySelector('span')

    expect(arrow).not.toBeNull()
  })

  it('applies color and size reactively', () => {
    const color = new Slot<string>(() => 'red')
    const size = new Slot<number>(() => 24)

    rundom(<Arrow color={color} size={size} />)

    const arrow = document.querySelector('span')!

    expect(arrow.style.getPropertyValue('--rd-arrow-color')).toBe('red')
    expect(arrow.style.getPropertyValue('--rd-arrow-size')).toBe('24px')

    color.value = 'blue'
    size.value = 32

    expect(arrow.style.getPropertyValue('--rd-arrow-color')).toBe('blue')
    expect(arrow.style.getPropertyValue('--rd-arrow-size')).toBe('32px')
  })
})
