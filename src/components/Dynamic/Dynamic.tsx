import { Slot } from 'rune-hub'

import { parentContext } from '../../constants'
import { useClear } from '../../hooks'
import { rundom } from '../../rundom'
import type { Component, HTMLElementTagName, HTMLProps, Merge } from '../../types'
import { append, Content, Context, virtualRemove } from '../../utils'

export type DynamicType = HTMLElementTagName | Component

export type DynamicProps<T extends DynamicType = 'div'> = Merge<
  T extends HTMLElementTagName ? HTMLProps<T> : T extends Component<infer P> ? P : never,
  { as?: Slot<T> | T }
>

export function Dynamic<T extends DynamicType = 'div'> ({
  as: Element = 'div' as T,
  ...props
}: DynamicProps<T>) {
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
