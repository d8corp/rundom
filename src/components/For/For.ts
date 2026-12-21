import type { Slot } from 'rune-hub'
import { batch, unwatch } from 'rune-hub'

import { parentContext } from '../../constants'
import { useClear, useCtx } from '../../hooks'
import { rundom } from '../../rundom'
import type { JSXElement, ObservableProp, Reactive } from '../../types'
import type { ContextData } from '../../utils'
import {
  after,
  append,
  before,
  Content,
  Context,
  dissolve,
  lcs,
  observablePropToStaticOrReactive,
  prepend,
  RDSlot,
} from '../../utils'

/**
 * Context that provides the reactive index of the current item inside `<For>`.
 * @experimental
 */
export const forIndexContext = new Context<Slot<number> | undefined>(undefined)
/**
 * Context that provides the reactive value of the current item inside `<For>`.
 * @experimental
 */
export const forValueContext = new Context<unknown>(undefined)

const watcherContext = new Context<Slot | undefined>(undefined)

/** Resolves the key type produced by `getForKey` for an item type and a key accessor. */
export type GetForKey<T, K> = undefined extends K
  ? T
  : [K] extends [(item: T) => infer R]
      ? R
      : [K] extends [keyof T]
          ? T[K]
          : T

/**
 * Extracts the identity key from a list item using a field name, a mapper function,
 * or returns the item itself when no key is given.
 */
export function getForKey<T, K> (value: T, key: K): GetForKey<T, K> {
  if (typeof key === 'function') {
    return key(value)
  } else if (key === undefined) {
    return value as GetForKey<T, K>
  } else {
    return value[key as keyof T] as GetForKey<T, K>
  }
}

export type ForOf = ObservableProp<Iterable<any>>

export type ForType<O extends ForOf> = O extends ObservableProp<Iterable<infer T>> ? T : never

export type ForValue<O extends ForOf, K extends ForKey<O> = ForKey<O>> =
  ForKey<O> extends K ? ForType<O> : O extends Iterable<infer T> ? T : Slot<ForType<O>>

export type ForIndex<O extends ForOf> = O extends Iterable<ForType<O>> ? number : Slot<number>

/** A field name or mapper function that identifies each item rendered by `<For>`. */
export type ForKey<O extends ForOf> = keyof ForType<O> | ((item: ForType<O>) => unknown) | undefined

export type ForChildren<O extends ForOf, K extends ForKey<O> = ForKey<O>> = (
  value: ForValue<O, K>,
  index: ForIndex<O>,
  key: GetForKey<ForType<O>, K>
) => JSX.Element

export interface ForProps<
  O extends ForOf,
  K extends ForKey<O> = ForKey<O>,
> {
  /** Static or reactive iterable that supplies the rendered items. */
  of: O
  /**
   * Render function for every item. Receives the item and its index,
   * which are plain values for static lists and reactive slots for dynamic ones.
   */
  children: ForChildren<O, K>
  /** Field name or function that identifies items for reconciliation. */
  key?: K
  /** Content rendered when the list is empty. */
  fallback?: JSXElement
}

/**
 * Renders an iterable as a list of DOM nodes and reconciles the result on updates.
 * Unchanged items keep their DOM through the LCS algorithm, so only moved and new items are touched.
 */
export function For<
  O extends ForOf,
  K extends ForKey<O> = ForKey<O>,
> ({
  key,
  of: ofPropRaw,
  children,
  fallback,
}: ForProps<O, K>) {
  const ofProp = observablePropToStaticOrReactive(ofPropRaw)

  if (typeof ofProp !== 'function') {
    const items = Array.from(ofProp)
    if (items.length === 0) return fallback ?? []

    return items.map<JSX.Element>((item, index) => children(item, index as any, getForKey(item, key) as any))
  }

  let keysList: any[] = []
  const handlersMap = new Map<any, ContextData>()

  useClear(() => {
    handlersMap.forEach((data) => watcherContext.get(data)?.destroy())
  })

  function ForContent () {
    const values = (ofProp as Reactive<Iterable<any>>)()
    const childHandler = Context.current
    const mainContent = parentContext.get()!

    if (!useCtx()!.inited) {
      let index = 0

      for (const value of values) {
        const valueKey = getForKey(value, key)

        if (handlersMap.has(valueKey)) continue

        keysList.push(valueKey)

        const deepHandler = Context.nest()
        const deepContent = new Content()
        parentContext.set(deepContent, deepHandler)
        append(parentContext.get(), deepContent)
        const currentIndex = index++
        const forIndex = () => currentIndex
        const indexState = new RDSlot(forIndex)
        const valueState = key === undefined ? value : new RDSlot(function forValue () { return value })

        forValueContext.set(valueState, deepHandler)
        forIndexContext.set(indexState, deepHandler)
        handlersMap.set(valueKey, deepHandler)

        const deepRender = (children: JSXElement) => Context.use(() => rundom(children), deepHandler)

        watcherContext.set(unwatch(() => {
          const deepForRender = () => {
            deepRender(children!(valueState as any, indexState as any, valueKey as any))
          }

          const result = new RDSlot(deepForRender)

          result.on()

          return result
        }), deepHandler)
      }

      return
    }

    const oldKeysList = keysList
    const oldKeysSet = new Set(oldKeysList)
    keysList = []

    for (const value of values) {
      keysList.push(getForKey(value, key))
    }

    const keepKeys = new Set(lcs(oldKeysList, keysList))

    let i = 0

    for (const value of values) {
      const index = i++
      const valueKey = keysList[index]

      if (handlersMap.has(valueKey)) {
        const keep = keepKeys.has(valueKey)
        const deepHandler = handlersMap.get(valueKey)!

        batch(() => {
          forIndexContext.get(deepHandler)!.set(index)

          if (key !== undefined) {
            (forValueContext.get(deepHandler) as Slot).set(value)
          }
        })

        if (!keep) {
          const content = parentContext.get(deepHandler)

          if (index) {
            after(parentContext.get(handlersMap.get(keysList[index - 1])), content)
          } else if (oldKeysList.length) {
            before(parentContext.get(handlersMap.get(oldKeysList[0])), content)
          } else {
            prepend(mainContent, content)
          }
        }
      } else {
        const content = new Content()
        const deepHandler = Object.create(childHandler)
        parentContext.set(content, deepHandler)
        const forIndex = () => index
        const valueState = key === undefined ? value : new RDSlot(function forValue () { return value })
        const indexState = new RDSlot(forIndex)

        forValueContext.set(valueState, deepHandler)
        forIndexContext.set(indexState, deepHandler)
        handlersMap.set(valueKey, deepHandler)

        if (index) {
          after(parentContext.get(handlersMap.get(keysList[index - 1])), content)
        } else if (oldKeysList.length) {
          before(parentContext.get(handlersMap.get(oldKeysList[0])), content)
        } else {
          prepend(mainContent, content)
        }

        const deepRender = (children: JSXElement) => Context.use(() => rundom(children), deepHandler)

        watcherContext.set(unwatch(() => {
          const deepForRender = () => {
            deepRender(children!(valueState as any, indexState as any, valueKey))
          }

          const result = new RDSlot(deepForRender)

          result.on()

          return result
        }), deepHandler)
      }

      oldKeysSet.delete(valueKey)
    }

    oldKeysSet.forEach(valueKey => {
      const deepHandler = handlersMap.get(valueKey)!
      handlersMap.delete(valueKey)
      dissolve(parentContext.get(deepHandler))
      watcherContext.get(deepHandler)!.destroy()
    })
  }

  if (fallback !== undefined) {
    const isFallback = new RDSlot(function isForFallback () {
      return !Array.from(ofProp()).length
    })

    return [ForContent, function ForFallback () {
      return isFallback.value ? fallback : undefined
    }]
  }

  return ForContent
}
