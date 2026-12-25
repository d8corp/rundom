import { classes } from 'html-classes'

import type { DynamicProps, DynamicType } from '../../../components'
import { Dynamic } from '../../../components'
import type {
  GlobalCSSValue,
  Merge,
  ObservableProp,
} from '../../../types'
import { addUiCSS, inject, injectAll, injectAsIs } from '../../../utils'

if (import.meta.env?.RD_THEME_FLEX) {
  addUiCSS(import.meta.env.RD_THEME_FLEX, 'flex')
}

const flexStyles = {
  root: import.meta.env?.RD_THEME_FLEX__ROOT,
  vertical: import.meta.env?.RD_THEME_FLEX__VERTICAL,
  reverse: import.meta.env?.RD_THEME_FLEX__REVERSE,
  inline: import.meta.env?.RD_THEME_FLEX__INLINE,
  wrap: import.meta.env?.RD_THEME_FLEX__WRAP,
}

export type FlexStyles = typeof flexStyles
export type FlexElement = DynamicType
export type FlexPadding = number | [number, number] | [number, number, number] | [number, number, number, number]
export type FlexGap = number | [number, number]
export type FlexBaseAlign = 'normal' | 'stretch' | 'center' | 'start' | 'end' | 'flex-start' | 'flex-end' | 'safe center' | 'unsafe center' | GlobalCSSValue
export type FlexJustify = 'space-between' | 'space-around' | 'space-evenly' | FlexBaseAlign
export type FlexAlign = 'self-start' | 'self-end' | 'anchor-center' | 'baseline' | 'first baseline' | 'last baseline' | FlexBaseAlign

export interface BaseFlexProps {
  /** Cross-axis alignment (`align-items`). */
  align?: ObservableProp<FlexAlign | undefined>
  /** Flex grow value; `true` behaves like `1`. */
  flex?: ObservableProp<number | boolean | undefined>
  /** Gap between children: a number or a `[row, column]` tuple in pixels. */
  gap?: ObservableProp<FlexGap | undefined>
  /** Renders `display: inline-flex` instead of `display: flex`. */
  inline?: ObservableProp<boolean | undefined>
  /** Main-axis alignment (`justify-content`). */
  justify?: ObservableProp<FlexJustify | undefined>
  /** Padding in pixels: a number or CSS-like array of 1–4 values. */
  padding?: ObservableProp<FlexPadding | undefined>
  /** Reverses the flex direction. */
  reverse?: ObservableProp<boolean | undefined>
  /** Sets `flex-direction: column`. */
  vertical?: ObservableProp<boolean | undefined>
  /** Enables `flex-wrap: wrap`. */
  wrap?: ObservableProp<boolean | undefined>
}

/** Props for `<Flex>`: native props of the rendered element plus flex layout props. */
export type FlexProps<T extends DynamicType = 'div'> = Merge<DynamicProps<T>, BaseFlexProps>

/**
 * Layout primitive that renders a flex container.
 * Accepts any HTML/SVG tag or component through `as` and applies layout props as inline styles.
 * Pass `as={Link}` to render a link and accept link props.
 */
export function FlexComponent<T extends DynamicType = 'div'> ({
  align,
  flex,
  gap,
  inline,
  justify,
  padding,
  reverse,
  vertical,
  wrap,
  style,
  as: Element = 'div' as T,
  class: className,
  ...props
}: FlexProps<T>) {
  const root = injectAll([
    flexStyles.root,
    inject(vertical, vertical => vertical && flexStyles.vertical),
    inject(reverse, reverse => reverse && flexStyles.reverse),
    inject(inline, inline => inline && flexStyles.inline),
    inject(wrap, wrap => wrap && flexStyles.wrap),
    className,
  ], classes)

  return (
    <Dynamic<T>
      {...props as DynamicProps<T>}
      as={Element}
      class={root}
      style={{
        'justify-content': injectAsIs(justify),
        'align-items': injectAsIs(align),
        flex: inject(flex, flex => String(flex === true ? 1 : flex || undefined)),
        padding: inject(padding, padding => padding === undefined ? undefined : Array.isArray(padding) ? `${padding.join('px ')}px` : `${padding}px`),
        gap: inject(gap, gap => gap === undefined ? undefined : Array.isArray(gap) ? `${gap[0]}px ${gap[1]}px` : `${gap}px`),
        ...style,
      }}
    />
  )
}

export const Flex = import.meta.env?.RD_UI_FLEX
  ? import.meta.require?.(import.meta.env.RD_UI_FLEX).Flex as typeof FlexComponent
  : FlexComponent
