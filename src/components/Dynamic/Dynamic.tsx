import { Slot } from 'rune-hub'

import { parentContext } from '../../constants'
import type { HTMLStyleProps, Styles } from '../../hooks'
import { useClear } from '../../hooks'
import { rundom } from '../../rundom'
import type { Component, HTMLElementTagName, Merge } from '../../types'
import { append, Content, Context, virtualRemove } from '../../utils'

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

  const context = Context.nest()
  const content = new Content()

  const Children = () => {
    append(parentContext.get(), content)
    useClear(() => virtualRemove(content))
  }

  parentContext.set(content, context)

  rundom(function dynamicRender () {
    const Component = Element.get()

    return <Component {...props} children={<Children />} />
  })

  Context.use(() => {
    rundom(props.children)
  }, context)
}
