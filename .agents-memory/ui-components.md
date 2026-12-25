---
description: component folder layout, theme styles, props typing, implementation pattern, composition prop forwarding, env overrides. Read before adding or changing a UI component.
updated: 2026-12-25
---

# UI Component Architecture (using `Box` as an example)

The reference implementation is `src/ui/primitive/Box/Box.tsx`. Each component lives in its own directory `src/ui/<category>/<ComponentName>/` with the files `<ComponentName>.tsx` and `index.ts`.

## 1. Connecting styles and theme

```tsx
if (import.meta.env?.RD_THEME_BOX) {
  addCSS(import.meta.env.RD_THEME_BOX, 'box')
}

export const boxStyles = {
  root: import.meta.env?.RD_THEME_BOX__ROOT,
  primary: import.meta.env?.RD_THEME_BOX__PRIMARY,
  // ...other state/modifier classes
}

export type BoxStyles = typeof boxStyles
```

- Styles are built by `buildEnv.ts` from `theme.scss` into `.env.theme`. Selectors like `.box_primary` become variables like `RD_THEME_BOX__PRIMARY`.
- `addCSS` injects the component's compiled CSS into `<head>` once.

## 2. Props typing

- Public props are built with `Merge<ParentProps, OwnProps>`.
- Keep props ordered alphabetically: regular props first, then composition props (`xxxProps`), then event/callback props such as `onChangeRect` at the end; sort each group alphabetically.
- Inheritance comes from the underlying primitive: `BoxProps<T>` and `CardProps<T>` merge `DynamicProps<T>` with their own props (no styles generic). `Box` and `Card` do not inherit from `Flex` and take no layout props (`gap`, `padding`, `align`, `justify`, `vertical`, `flex`): use `<Flex>` around or inside them, or `as={Flex}` when a box or card itself needs a layout.
- `DynamicProps<T extends HTMLElementTagName | Component>` merges `HTMLProps<T>` (or the component props) with `{ as?: Slot<T> | T }`. Components built on `Dynamic` render any tag or component through `as` and have no `element` prop.
- `Box` uses its own `BoxColor`, `BoxView` and `BoxInteract` unions instead of the shared `RDColor` (`Text` keeps `RDColor`).
- All configurable props are wrapped in `ObservableProp<T>`:

```tsx
export type BoxProps<T extends DynamicType = 'div'> = Merge<DynamicProps<T>, {
  color?: ObservableProp<BoxColor>
  size?: ObservableProp<BoxSize>
  view?: ObservableProp<BoxView>
  square?: ObservableProp<boolean | 'left' | 'right'>
  circle?: ObservableProp<boolean>
  interact?: ObservableProp<BoxInteract | undefined>
}>
```

`BoxColor` is `primary | accent | neutral | info | success | warning | danger`, `BoxView` is `filled | soft | surface | dashed | ghost`, and `BoxInteract` is `hoverable | clickable | disabled`. `surface` is the neutral view for cards and inputs; `soft` is the old `bordered` view, and `neutral` replaces `secondary`.

## 3. Component implementation (`XxxComponent`)

- Static defaults are destructured (`size = 'm'`, `color = 'neutral'`).
- `class` is a plain class value (`ObservableProp<string>`): destructure it as `class: className` and join it with the own theme classes through `injectAll([...ownStyles, className], classes)`. Class objects keyed by style names are no longer passed to `Box` or `Card`; a nested component passes its own class names directly (for example `class={styles.input}`).
- Classes are bound reactively via `inject` / `injectAll` and combined with `classes` from `html-classes`.
- The base primitive or HTML tag is rendered through `Dynamic` with `as`; `Flex` also uses `as` now (pass `as={Link}` for a link, there is no `element` prop anywhere):

```tsx
export function BoxComponent<T extends DynamicType = 'div'> ({
  size = 'm',
  color = 'neutral',
  class: className,
  ...props
}: BoxProps<T>) {
  const root = injectAll([
    boxStyles.root,
    inject(color, color => boxStyles[color]),
    inject(size, size => boxStyles[size]),
    className,
  ], classes)

  return <Dynamic {...props as DynamicProps<T>} class={root} />
}
```
- `Box`, `Card` and the Flex wrappers (`Body`, `CardTitle`, `Header`, `Preview`, `Message`, `Scrollbar`, `Field`) render a plain element through `Dynamic`; their layout comes from CSS (`display: flex` or `display: grid` in the theme), not from the `Flex` component. Pass `as={Flex}` when a wrapper needs Flex props such as `vertical`, `gap` or `align`, or wrap the content in `<Flex>`. Native `style` is the way to adjust layout inline.

## 4. Support for overriding via env

The component export is wrapped in a check for external customization (allows swapping the implementation without forking):

```tsx
export const Box = import.meta.env?.RD_UI_BOX
  ? import.meta.require?.(import.meta.env.RD_UI_BOX).Box as typeof BoxComponent
  : BoxComponent
```

## 5. `index.ts`

Contains only a re-export: `export * from './Box'`.

## 6. Card composition

`Card` is only the surface: border, background, radius, clickable state. The `clickable` prop adds the style (`RD_THEME_CARD__CLICKABLE`, class `card_clickable`); it defaults in the props to `Boolean(onclick)`. `onclick` is a plain handler and is not injected. Its content is composed from separate components: `CardHeader`, `CardPreview`, `CardContent`, `CardTitle` and `Description`. `Description` lives in the typography layer and inherits from `Text`. `Card` sizes change the corner radius and the spacing inside `CardContent`.

## 7. Inheriting another component

- A component can extend another component's props and render it, keeping only its own root class in its styles.
- Wrappers around `ControlBox` (`Toggle`, `CheckBox`, `RadioBox`) cast the props when they spread them (`{...props as ControlBoxProps}`), because the `as` generic cannot be inferred through the wrapper.
- When possible, set default values where the base component is rendered, not as destructured defaults in the derived component's props.
- Props passed by the caller remain overrides.
- The derived component does not duplicate the base component's variant styles in its own theme block.

## 8. Composing other components

- When a component composes other components internally, forward their props through a dedicated `xxxProps` prop (for example, `Dropdown` renders `Options` and exposes `optionsProps`, and `Options` renders `Scrollbar` and exposes `scrollbarProps`).
- Type `xxxProps` from the nested component's props, omitting what the wrapper controls or conflicts with (for example `children`).
- Destructure `xxxProps` and spread it onto the nested component last, so the caller's values override the wrapper's defaults.
