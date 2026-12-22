import { Slot } from 'rune-hub'

import { Show } from '../Show'
import { Dynamic } from './Dynamic'

import { useClear } from '../../hooks'
import { rundom } from '../../rundom'
import { Context } from '../../utils'

afterEach(() => {
  document.body.innerHTML = ''
})

const Section = ({ children }: { children?: any }) => <section>{children}</section>
const Article = ({ children }: { children?: any }) => <article>{children}</article>

describe('Dynamic', () => {
  describe('static element', () => {
    it('should render a div by default', () => {
      rundom(<Dynamic>test</Dynamic>)

      expect(document.body.innerHTML).toBe('<div>test</div>')
    })

    it('should render a tag with props', () => {
      rundom(<Dynamic element='span' class='foo'>test</Dynamic>)

      expect(document.body.innerHTML).toBe('<span class="foo">test</span>')
    })

    it('should render a component with props', () => {
      const Test = ({ name }: { name: string }) => <b>{name}</b>

      rundom(<Dynamic element={Test} name='foo' />)

      expect(document.body.innerHTML).toBe('<b>foo</b>')
    })
  })

  describe('slot without children', () => {
    it('should switch tags', () => {
      const element = new Slot<'div' | 'span'>(() => 'div')

      rundom(<Dynamic element={element} class='foo' />)
      expect(document.body.innerHTML).toBe('<div class="foo"></div>')

      element.set('span')
      expect(document.body.innerHTML).toBe('<span class="foo"></span>')
    })

    it('should switch components', () => {
      const element = new Slot<any>(() => Section)

      rundom(<Dynamic element={element} />)
      expect(document.body.innerHTML).toBe('<section></section>')

      element.set(Article)
      expect(document.body.innerHTML).toBe('<article></article>')
    })

    it('should keep its position among siblings', () => {
      const element = new Slot<'b' | 'i'>(() => 'b')

      rundom(<div><Dynamic element={element} /><hr /></div>)

      element.set('i')
      expect(document.body.innerHTML).toBe('<div><i></i><hr></div>')
    })
  })

  describe('slot with children', () => {
    it('should switch tags and keep props', () => {
      const element = new Slot<'div' | 'span'>(() => 'div')

      rundom(<Dynamic element={element} class='foo'>test</Dynamic>)
      expect(document.body.innerHTML).toBe('<div class="foo">test</div>')

      element.set('span')
      expect(document.body.innerHTML).toBe('<span class="foo">test</span>')

      element.set('div')
      expect(document.body.innerHTML).toBe('<div class="foo">test</div>')
    })

    it('should switch components', () => {
      const element = new Slot<any>(() => Section)

      rundom(<Dynamic element={element}>test</Dynamic>)
      expect(document.body.innerHTML).toBe('<section>test</section>')

      element.set(Article)
      expect(document.body.innerHTML).toBe('<article>test</article>')
    })

    it('should preserve children nodes and not re-run them', () => {
      const element = new Slot<'div' | 'span'>(() => 'div')
      const render = jest.fn()
      const clear = jest.fn()

      function Child () {
        render()
        useClear(clear)

        return <input />
      }

      rundom(<Dynamic element={element}><Child /></Dynamic>)
      const input = document.querySelector('input')

      element.set('span')

      expect(document.querySelector('input')).toBe(input)
      expect(render).toHaveBeenCalledTimes(1)
      expect(clear).not.toHaveBeenCalled()
    })

    it('should keep reactive children working after switching', () => {
      const element = new Slot<'div' | 'span'>(() => 'div')
      const text = new Slot(() => 'foo')

      rundom(<Dynamic element={element}>{text}</Dynamic>)

      element.set('span')
      text.set('bar')
      expect(document.body.innerHTML).toBe('<span>bar</span>')

      element.set('div')
      expect(document.body.innerHTML).toBe('<div>bar</div>')
    })

    it('should keep the order of several children', () => {
      const element = new Slot<'div' | 'span'>(() => 'div')
      const show = new Slot(() => false)

      rundom(
        <Dynamic element={element}>
          <b />
          <Show when={show}><i /></Show>
          <u />
        </Dynamic>,
      )

      element.set('span')
      show.set(true)
      expect(document.body.innerHTML).toBe('<span><b></b><i></i><u></u></span>')
    })

    it('should keep its position among siblings', () => {
      const element = new Slot<'b' | 'i'>(() => 'b')

      rundom(<div><Dynamic element={element}>test</Dynamic><hr /></div>)

      element.set('i')
      expect(document.body.innerHTML).toBe('<div><i>test</i><hr></div>')
    })

    it('should provide outer context to a component after switching', () => {
      const theme = new Context('default')
      const element = new Slot<any>(() => 'div')
      const Themed = ({ children }: { children?: any }) => <p class={theme.get()}>{children}</p>

      rundom(
        <Context.Provider for={theme} set='dark'>
          <Dynamic element={element}>test</Dynamic>
        </Context.Provider>,
      )

      element.set(Themed)
      expect(document.body.innerHTML).toBe('<p class="dark">test</p>')
    })

    it('should remove everything and stop reacting when unmounted', () => {
      const element = new Slot<any>(() => Section)
      const show = new Slot(() => true)
      const render = jest.fn()
      const clear = jest.fn()

      const Next = () => {
        render()

        return <article />
      }

      function Child () {
        useClear(clear)

        return 'test'
      }

      rundom(<Show when={show}><Dynamic element={element}><Child /></Dynamic></Show>)

      show.set(false)
      expect(document.body.innerHTML).toBe('')
      expect(clear).toHaveBeenCalledTimes(1)

      element.set(Next)
      expect(render).not.toHaveBeenCalled()
      expect(document.body.innerHTML).toBe('')
    })
  })
})
