import { Slot } from 'rune-hub'

import { Delay } from '../Delay'

import { rundom } from '../../rundom'

import { For, forIndexContext, forValueContext } from '.'

afterEach(() => {
  document.body.innerHTML = ''
})

describe('For', () => {
  describe('static', () => {
    it('should render without comments', () => {
      rundom(
        <ul>
          <For
            of={['Mike', 'Alex', 'Dan']}
            children={(name, index) => <li>#{index}: {name}</li>}
          />
        </ul>,
      )

      expect(document.body.innerHTML).toBe('<ul><li>#0: Mike</li><li>#1: Alex</li><li>#2: Dan</li></ul>')
    })

    it('should render Set', () => {
      rundom(
        <ul>
          <For
            of={new Set(['Mike', 'Alex', 'Dan'])}
            children={(name, index) => <li>#{index}: {name}</li>}
          />
        </ul>,
      )

      expect(document.body.innerHTML).toBe('<ul><li>#0: Mike</li><li>#1: Alex</li><li>#2: Dan</li></ul>')
    })

    it('should render Map', () => {
      rundom(
        <ul>
          <For
            of={new Map([[1, 'Mike'], [2, 'Alex'], [3, 'Dan']])}
            children={(name, index) => <li>#{index}: {name}</li>}
          />
        </ul>,
      )

      expect(document.body.innerHTML).toBe('<ul><li>#0: 1Mike</li><li>#1: 2Alex</li><li>#2: 3Dan</li></ul>')
    })

    it('should render static with key', () => {
      const people = [
        { id: 'mike', name: 'Mike' },
        { id: 'alex', name: 'Alex' },
        { id: 'dan', name: 'Dan' },
      ]

      rundom(
        <ul>
          <For of={people} key='id'>
            {(value, index, key) => <li>#{index}:{key} {value.name}</li>}
          </For>
        </ul>,
      )

      expect(document.body.innerHTML).toBe('<ul><li>#0:mike Mike</li><li>#1:alex Alex</li><li>#2:dan Dan</li></ul>')
    })

    it('should render static with function key', () => {
      const people = [
        { id: 'mike', name: 'Mike' },
        { id: 'alex', name: 'Alex' },
        { id: 'dan', name: 'Dan' },
      ]

      rundom(
        <ul>
          <For of={people} key='id'>
            {(value, index, key) => <li>#{index}:{key} {value.name}</li>}
          </For>
        </ul>,
      )

      expect(document.body.innerHTML).toBe('<ul><li>#0:mike Mike</li><li>#1:alex Alex</li><li>#2:dan Dan</li></ul>')
    })
  })

  describe('dynamic', () => {
    it('should re-render', () => {
      const names = new Slot(() => ['Mike', 'Alex', 'Dan'])

      rundom(
        <ul>
          <For of={names}>
            {(value, index) => <li>#{index}: {value}</li>}
          </For>
        </ul>,
      )

      expect(document.body.innerHTML).toBe('<ul><li>#0: Mike</li><li>#1: Alex</li><li>#2: Dan</li></ul>')

      names.value = ['Alex', 'Dan', 'Mike']

      expect(document.body.innerHTML).toBe('<ul><li>#0: Alex</li><li>#1: Dan</li><li>#2: Mike</li></ul>')
    })

    it('should re-render with a function value', () => {
      const names = new Slot(() => ['Mike', 'Alex', 'Dan'])

      rundom(
        <ul>
          <For of={() => names.value}>
            {(value, index) => <li>#{index}: {value}</li>}
          </For>
        </ul>,
      )

      expect(document.body.innerHTML).toBe('<ul><li>#0: Mike</li><li>#1: Alex</li><li>#2: Dan</li></ul>')

      names.value = ['Alex', 'Dan', 'Mike']

      expect(document.body.innerHTML).toBe('<ul><li>#0: Alex</li><li>#1: Dan</li><li>#2: Mike</li></ul>')
    })

    it('should keep elements, if index in a function', () => {
      const names = new Slot(() => ['Mike', 'Alex', 'Dan'])

      rundom(
        <ul>
          <For of={names}>
            {(value, index) => <li>#{index}: {value}</li>}
          </For>
        </ul>,
      )

      const elements1 = [...document.body.querySelectorAll('li')]

      names.value = ['Alex', 'Dan', 'Mike']

      const elements2 = [...document.body.querySelectorAll('li')]

      expect(elements1[0]).toBe(elements2[2])
      expect(elements1[1]).toBe(elements2[0])
      expect(elements1[2]).toBe(elements2[1])
    })

    it('should not keep elements, if element key is changed', () => {
      const names = new Slot(() => ['Mike', 'Alex', 'Dan'])

      rundom(
        <ul>
          <For of={names}>
            {(value) => <li>{value}</li>}
          </For>
        </ul>,
      )

      const elements1 = [...document.body.querySelectorAll('li')]

      names.value = ['Michael', 'Alex', 'Dan']

      const elements2 = [...document.body.querySelectorAll('li')]

      expect(elements1[0]).not.toBe(elements2[0])
      expect(elements1[1]).toBe(elements2[1])
      expect(elements1[2]).toBe(elements2[2])
    })

    it('should keep elements, if element key is not changed', () => {
      const people = new Slot(() => [
        { id: 'mike', name: 'Mike' },
        { id: 'alex', name: 'Alex' },
        { id: 'dan', name: 'Dan' },
      ])

      rundom(
        <ul>
          <For of={people} key='id'>
            {(value) => <li>{() => value.value.name}</li>}
          </For>
        </ul>,
      )

      const elements1 = [...document.body.querySelectorAll('li')]

      expect(document.body.innerHTML).toBe('<ul><li>Mike</li><li>Alex</li><li>Dan</li></ul>')

      people.value = [
        { id: 'mike', name: 'Michael' },
        { id: 'alex', name: 'Alex' },
        { id: 'dan', name: 'Dan' },
      ]

      const elements2 = [...document.body.querySelectorAll('li')]
      expect(elements1[0]).toBe(elements2[0])
      expect(elements1[1]).toBe(elements2[1])
      expect(elements1[2]).toBe(elements2[2])

      expect(document.body.innerHTML).toBe('<ul><li>Michael</li><li>Alex</li><li>Dan</li></ul>')
    })

    it('should work with delay', async () => {
      const min = new Slot(() => 1)
      const max = new Slot(() => 2)

      const data = new Slot(() => {
        const result = []

        for (let i = min.value; i < max.value; i++) {
          result.push(i)
        }

        return result
      })

      rundom(
        <ul>
          <For of={data}>
            {(value) => <Delay hide={300}><li>{value}</li></Delay>}
          </For>
        </ul>,
      )

      expect(document.body.innerHTML).toBe('<ul><li>1</li></ul>')

      min.value = 0

      await new Promise(resolve => setTimeout(resolve, 300))

      expect(data.value).toEqual([0, 1])
      expect(document.body.innerHTML).toBe('<ul><li>0</li><li>1</li></ul>')
    })

    it('should work with Set', () => {
      const names = new Slot(() => new Set(['Mike', 'Alex', 'Dan']))

      rundom(
        <ul>
          <For of={names}>
            {(value, index) => <li>#{index}: {value}</li>}
          </For>
        </ul>,
      )

      expect(document.body.innerHTML).toBe('<ul><li>#0: Mike</li><li>#1: Alex</li><li>#2: Dan</li></ul>')

      names.value = new Set(['Alex', 'Dan', 'Mike'])

      expect(document.body.innerHTML).toBe('<ul><li>#0: Alex</li><li>#1: Dan</li><li>#2: Mike</li></ul>')

      names.value.delete('Dan')
      names.update()

      expect(document.body.innerHTML).toBe('<ul><li>#0: Alex</li><li>#1: Mike</li></ul>')
    })

    it('should work with context (experimental)', () => {
      const names = new Slot(() => ['Mike', 'Alex', 'Dan'])

      function User () {
        const index = forIndexContext.get()
        const value = forValueContext.get<Slot<string>>()

        return <li>#{index}: {value}</li>
      }

      rundom(
        <ul>
          <For of={names}>
            {() => <User />}
          </For>
        </ul>,
      )

      expect(document.body.innerHTML).toBe('<ul><li>#0: Mike</li><li>#1: Alex</li><li>#2: Dan</li></ul>')

      names.value = ['Alex', 'Dan', 'Mike']

      expect(document.body.innerHTML).toBe('<ul><li>#0: Alex</li><li>#1: Dan</li><li>#2: Mike</li></ul>')
    })

    it('should work without fallback', () => {
      const values = new Slot(() => ['Foo', 'Bar', 'Baz'])

      rundom(
        <ul>
          <For of={values}>
            {(value) => <li>{value}</li>}
          </For>
        </ul>,
      )

      expect(document.body.innerHTML).toBe('<ul><li>Foo</li><li>Bar</li><li>Baz</li></ul>')

      values.value = []

      expect(document.body.innerHTML).toBe('<ul></ul>')

      values.value = ['Foo', 'Bar', 'Baz']

      expect(document.body.innerHTML).toBe('<ul><li>Foo</li><li>Bar</li><li>Baz</li></ul>')
    })

    it('should render fallback when the list is empty', () => {
      const values = new Slot(() => ['Foo', 'Bar', 'Baz'])

      rundom(
        <ul>
          <For of={values} fallback={<li>Empty</li>}>
            {(value) => <li>{value}</li>}
          </For>
        </ul>,
      )

      expect(document.body.innerHTML).toBe('<ul><li>Foo</li><li>Bar</li><li>Baz</li></ul>')

      values.value = []

      expect(document.body.innerHTML).toBe('<ul><li>Empty</li></ul>')

      values.value = ['Foo', 'Bar', 'Baz']

      expect(document.body.innerHTML).toBe('<ul><li>Foo</li><li>Bar</li><li>Baz</li></ul>')
    })

    it('should render fallback for a static empty list', () => {
      rundom(
        <ul>
          <For of={[]} fallback={<li>Empty</li>}>
            {(value) => <li>{value}</li>}
          </For>
        </ul>,
      )

      expect(document.body.innerHTML).toBe('<ul><li>Empty</li></ul>')
    })

    it('should render dynamic content', () => {
      const values = new Slot(() => ['Foo', 'Bar', 'Baz'])

      rundom(
        <ul>
          <For of={values}>
            {(value) => () => <li>{value}</li>}
          </For>
        </ul>,
      )

      expect(document.body.innerHTML).toBe('<ul><li>Foo</li><li>Bar</li><li>Baz</li></ul>')

      values.value = ['Bar', 'Baz']

      expect(document.body.innerHTML).toBe('<ul><li>Bar</li><li>Baz</li></ul>')

      values.value = ['Foo', 'Bar', 'Baz']

      expect(document.body.innerHTML).toBe('<ul><li>Foo</li><li>Bar</li><li>Baz</li></ul>')
    })
  })
})
