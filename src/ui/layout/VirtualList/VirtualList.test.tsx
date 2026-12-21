import { VirtualList, VirtualListComponent } from './VirtualList'

import { Portal } from '../../../components'
import { rundom } from '../../../rundom'
import { Ref } from '../../../utils'

const flush = async () => {
  await new Promise(resolve => setTimeout(resolve, 0))
}

const renderNames = () => {
  return [...document.body.querySelectorAll('span')].map(span => span.textContent)
}

afterEach(() => {
  document.body.innerHTML = ''
})

describe('VirtualList', () => {
  it('renders the visible window inside a div', async () => {
    const viewport = new Ref<HTMLDivElement>()

    rundom(
      <div ref={viewport} style={{ height: '100px' }}>
        <VirtualList
          list={['Mike', 'Alex', 'Dan']}
          itemHeight={20}
        >
          {({ value, index }) => <span>{index}: {value}</span>}
        </VirtualList>
      </div>,
    )

    Object.defineProperty(viewport.value, 'clientHeight', { value: 100 })

    await flush()

    expect(document.body.firstElementChild?.tagName).toBe('DIV')
    expect(renderNames()).toEqual(['0: Mike', '1: Alex', '2: Dan'])
  })

  it('updates the window on scroll', async () => {
    const viewport = document.createElement('div')
    const names = Array.from({ length: 20 }, (_, index) => `Item ${index}`)

    document.body.append(viewport)

    Object.defineProperty(viewport, 'clientHeight', { value: 100 })

    rundom(
      <Portal to={viewport}>
        <VirtualListComponent
          list={names}
          overscan={0}
          itemHeight={20}
        >
          {({ value, index, data: { scrollIndex } }) => (
            <span style={{ display: 'block', height: '20px' }}>{() => index.value + scrollIndex.value}: {value}</span>
          )}
        </VirtualListComponent>
      </Portal>,
    )

    await flush()

    expect(renderNames()).toEqual(['0: Item 0', '1: Item 1', '2: Item 2', '3: Item 3', '4: Item 4', '5: Item 5'])

    viewport.scrollTop = 60
    viewport.dispatchEvent(new Event('scroll'))

    await flush()

    expect(renderNames()).toEqual(['3: Item 3', '4: Item 4', '5: Item 5', '6: Item 6', '7: Item 7', '8: Item 8'])
  })
})
