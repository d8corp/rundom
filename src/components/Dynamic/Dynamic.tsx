import { Slot } from 'rune-hub'

import { parentContext } from '../../constants'
import type { HTMLStyleProps, Styles } from '../../hooks'
import { rundom } from '../../rundom'
import type { Component, HTMLElementTagName, Merge } from '../../types'
import { Content, Context, RDSlot } from '../../utils'

export type DynamicType = HTMLElementTagName | Component

export type DynamicProps<T extends DynamicType = 'div', S extends Styles = Styles> = Merge<
  T extends HTMLElementTagName ? HTMLStyleProps<T, S> : T extends Component<infer P> ? P : never,
  { element?: Slot<T> | T }
>

export function Dynamic<T extends DynamicType = 'div', S extends Styles = Styles> ({
  element: Element = 'div' as T,
  ...props
}: DynamicProps<T, S>) {
  if (!(Element instanceof Slot)) {
    return <Element {...props} />
  }

  if (!props.children) {
    return function dynamicElement () {
      const Component = Element.get()

      return <Component {...props} />
    }
  }

  const context = Context.current
  const content = new Content()

  new RDSlot(() => {
    const Component = Element.get()

    Context.use(() => {
      rundom(<Component {...props} children={content} />)
    }, context)
  }).on()

  return <Context.Provider for={parentContext} set={content}>{props.children}</Context.Provider>
}
