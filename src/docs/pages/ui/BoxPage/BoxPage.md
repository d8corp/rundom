# Box

The `<Box>` component is the basic surface primitive with semantic colors, scale levels, views, shapes, and interaction states.
It serves as the base for buttons, fields, cards, and other framed components.

| Prop | Type | Description |
|------|------|-------------|
| [**as**](#as) | `HTMLElementTagName \| Component \| Slot` | Tag name or component to render, e.g. `'div'` or `<Link>` (default: `'div'`) |
| [**circle**](#circle) | `ObservableProp<boolean>` | Renders a circle (default: `false`) |
| [**color**](#color) | `ObservableProp<BoxColor>` | Sets the semantic color. Available: `'neutral'` (default), `'primary'`, `'accent'`, `'info'`, `'success'`, `'warning'`, `'danger'` |
| [**interact**](#interact) | `ObservableProp<BoxInteract \| undefined>` | Controls interaction. Available: `'auto'` (default), `'hoverable'`, `'clickable'`, `'disabled'`, `'none'` |
| [**level**](#level) | `ObservableProp<BoxLevel>` | Selects the scale level. Available: `'container'`, `'content'` (default), `'inline'`, `'dot'` |
| [**size**](#size) | `ObservableProp<BoxSize>` | Selects the size step within the level. Available: `'s'`, `'m'` (default), `'l'` |
| [**square**](#square) | `ObservableProp<boolean \| 'left' \| 'right'>` | Removes the extra horizontal padding to keep the box compact, or removes it on the `'left'`/`'right'` side only (default: `false`) |
| [**view**](#view) | `ObservableProp<BoxView>` | Sets the visual style. Available: `'filled'`, `'soft'` (default), `'surface'`, `'dashed'`, `'ghost'` |

In addition to the props listed above, `<Box>` accepts all standard element attributes such as `id`, `title`, `style`, and event handlers. A box lays out its content as a centered flex row; use [\<Flex>](/ui/flex) around or inside it when you need `gap`, `padding`, `align` or `justify`.

## Basic usage
---

By default, `<Box>` renders with the `soft` view, the `neutral` color, the `'content'` level, and the `'m'` size:

```:basic View
Unknown example: basic
```
```tsx Code
import { rundom, Box, Flex } from 'rundom'

rundom(
  <Flex gap={8} align='center'>
    <Box />
    <Box>
      Default box
    </Box>
  </Flex>
)
```

## As
---

Use the `as` prop to change the rendered tag or component.
The box keeps its classes, so the surface style stays the same.
Pass a component, for example [\<Link>](/ui/link), to get its behavior and props:

```:as View
Unknown example: as
```
```tsx Code
import { rundom, Box, Flex, Link } from 'rundom'

rundom(
  <Flex gap={8} align='center' wrap>
    <Box as='section'>section</Box>
    <Box as='a' href='https://github.com/d8corp/rundom' target='_blank'>link</Box>
    <Box as={Link} href='/ui/box' color='primary'>Link component</Box>
  </Flex>
)
```

`as` accepts a `Slot` too, so the box can switch tags or components while it stays the same element in the page.

## View
---

Use the `view` prop to change the visual style of the box:

- `'filled'`: a solid semantic background with contrasting text.
- `'soft'` (default): a tinted background with a matching border and text.
- `'surface'`: a neutral background with a subtle border, intended for cards and inputs.
- `'dashed'`: a transparent background with a dashed border.
- `'ghost'`: a transparent background with no visible border.

```:view View
Unknown example: view
```
```tsx Code
import { rundom, Box, Flex } from 'rundom'

rundom(
  <Flex gap={8} align='center' wrap>
    <Box view='filled'>filled</Box>
    <Box view='soft'>soft</Box>
    <Box view='surface'>surface</Box>
    <Box view='dashed'>dashed</Box>
    <Box view='ghost'>ghost</Box>
  </Flex>
)
```

The `surface` view ignores the background of the semantic color and only uses the color for hover and focus borders.
It is the view used by inputs and other neutral containers.

## Color
---

Use the `color` prop to give the box a semantic meaning:

- `'neutral'` (default): neutral surfaces and regular content.
- `'primary'`: primary actions and emphasis.
- `'accent'`: highlighted or promoted elements.
- `'info'`: informational elements.
- `'success'`: positive and confirming states.
- `'warning'`: cautionary states.
- `'danger'`: destructive actions and errors.

The color affects the text, border, and background depending on the `view`.
The `surface` view keeps a neutral background and uses the color only for hover and active borders.

```:color View
Unknown example: color
```
```tsx Code
import { rundom, Box, Flex } from 'rundom'

const colors = ['neutral', 'primary', 'accent', 'info', 'success', 'warning', 'danger'] as const

rundom(
  <Flex vertical gap={8}>
    <Flex gap={8} wrap>
      filled:
      {colors.map(color => (
        <Box view='filled' interact='clickable' color={color}>{color}</Box>
      ))}
    </Flex>
    <Flex gap={8} wrap>
      soft:
      {colors.map(color => (
        <Box view='soft' interact='clickable' color={color}>{color}</Box>
      ))}
    </Flex>
    <Flex gap={8} wrap>
      surface:
      {colors.map(color => (
        <Box view='surface' interact='clickable' color={color}>{color}</Box>
      ))}
    </Flex>
    <Flex gap={8} wrap>
      dashed:
      {colors.map(color => (
        <Box view='dashed' interact='clickable' color={color}>{color}</Box>
      ))}
    </Flex>
    <Flex gap={8} wrap>
      ghost:
      {colors.map(color => (
        <Box view='ghost' interact='clickable' color={color}>{color}</Box>
      ))}
    </Flex>
  </Flex>
)
```

## Level
---

Use the `level` prop to choose the scale role of the box:

- `'container'`: the largest scale for containers, prominent blocks, and display-level elements.
- `'content'` (default): regular content blocks and controls.
- `'inline'`: compact elements that live inside text or controls, such as badges, chips, and inner indicators.
- `'dot'`: the smallest scale for tiny indicators and markers.

Together with `size`, `level` selects one scale step from the theme, which sets the dimensions, font size, line height, padding, gap, and corner radius.
Every level supports all three sizes: use `level` to express the role and `size` to adjust it within that role.

```:level View
Unknown example: level
```
```tsx Code
import { rundom, Box, Flex } from 'rundom'

rundom(
  <Flex gap={8} align='center' wrap>
    <Box level='container'>
      container
      <Box level='content'>
        content
        <Box level='inline'>
          inline
          <Box level='dot'>dot</Box>
        </Box>
      </Box>
    </Box>
  </Flex>
)
```

## Size
---

Use the `size` prop to pick a step within the current `level`:

- `'s'`: the smallest step.
- `'m'` (default): the middle step.
- `'l'`: the largest step.

Changing the size updates the box's dimensions, typography, spacing, and corner radius together.

```:size View
Unknown example: size
```
```tsx Code
import { rundom, Box, Flex } from 'rundom'

rundom(
  <Flex gap={16} align='center' wrap>
    <Box size='s'>s</Box>
    <Box size='m'>m</Box>
    <Box size='l'>l</Box>
  </Flex>
)
```

## Interact
---

The `interact` prop controls hover, click, and disabled feedback:

- `'auto'` (default): behaves like `'clickable'` when an `onclick` handler is passed; otherwise no interaction style is added.
- `'hoverable'`: adds hover feedback without a pointer cursor.
- `'clickable'`: adds a pointer cursor and hover and active feedback.
- `'disabled'`: blocks pointer interaction and fades the box while keeping its shape and view.
- `'none'`: disables the built-in interaction styles without blocking the element itself.

```:interact View
Unknown example: interact
```
```tsx Code
import { rundom, Box, Flex } from 'rundom'

rundom(
  <Flex vertical gap={8}>
    <Flex gap={8} wrap>
      none:
      <Box interact='none' view='filled'>filled</Box>
      <Box interact='none' view='soft'>soft</Box>
      <Box interact='none' view='surface'>surface</Box>
      <Box interact='none' view='dashed'>dashed</Box>
      <Box interact='none' view='ghost'>ghost</Box>
    </Flex>
    <Flex gap={8} wrap>
      hoverable:
      <Box interact='hoverable' view='filled'>filled</Box>
      <Box interact='hoverable' view='soft'>soft</Box>
      <Box interact='hoverable' view='surface'>surface</Box>
      <Box interact='hoverable' view='dashed'>dashed</Box>
      <Box interact='hoverable' view='ghost'>ghost</Box>
    </Flex>
    <Flex gap={8} wrap>
      clickable:
      <Box interact='clickable' view='filled'>filled</Box>
      <Box interact='clickable' view='soft'>soft</Box>
      <Box interact='clickable' view='surface'>surface</Box>
      <Box interact='clickable' view='dashed'>dashed</Box>
      <Box interact='clickable' view='ghost'>ghost</Box>
    </Flex>
    <Flex gap={8} wrap>
      disabled:
      <Box interact='disabled' view='filled'>filled</Box>
      <Box interact='disabled' view='soft'>soft</Box>
      <Box interact='disabled' view='surface'>surface</Box>
      <Box interact='disabled' view='dashed'>dashed</Box>
      <Box interact='disabled' view='ghost'>ghost</Box>
    </Flex>
  </Flex>
)
```

With the default `'auto'` mode, pass `onclick` to make the box clickable automatically:

```:interactAuto View
Unknown example: interactAuto
```
```tsx Code
import { rundom, Box, Flex } from 'rundom'

const handleClick = () => alert('Box clicked')

rundom(
  <Flex gap={8} align='center' wrap>
    <Box onclick={handleClick}>With onclick</Box>
    <Box>Without onclick</Box>
  </Flex>
)
```

## Square
---

Use `square` to remove the extra horizontal padding and keep the box compact, which is handy for icon-only boxes:

- `true`: uses the same padding on all sides.
- `'left'`: removes the extra padding on the left side only.
- `'right'`: removes the extra padding on the right side only.

```:square View
Unknown example: square
```
```tsx Code
import { rundom, Box, Flex } from 'rundom'

rundom(
  <Flex gap={8} align='center' wrap>
    <Box square size='s'>s</Box>
    <Box square size='m'>m</Box>
    <Box square size='l'>l</Box>
    <Box square='left' size='m'>left</Box>
    <Box square='right' size='m'>right</Box>
  </Flex>
)
```

## Circle
---

Use `circle` to give the box fully rounded corners:

- `circle` alone makes a pill-shaped box.
- `circle` with `square` makes a circle.

```:circle View
Unknown example: circle
```
```tsx Code
import { rundom, Box, Flex } from 'rundom'

rundom(
  <Flex gap={8} align='center' wrap>
    <Box circle square size='s'>1</Box>
    <Box circle square size='m'>1</Box>
    <Box circle square size='l'>1</Box>
    <Box circle size='m'>pill</Box>
    <Box circle size='l'>pill</Box>
  </Flex>
)
```

## Radiobox
---

Combine `circle` with `view='soft'` to create a radiobutton-like element.
Nest a smaller circle with `level='inline'` inside to show a selected state:

```:radiobox View
Unknown example: radiobox
```
```tsx Code
import { rundom, Box, Flex } from 'rundom'

rundom(
  <Flex gap={8} align='center'>
    <Box interact='clickable' circle view='soft' size='s' />
    <Box interact='clickable' circle view='soft' size='s'>
      <Box circle level='inline' size='s' />
    </Box>
  </Flex>
)
```

## Checkbox
---

Use a soft box to create a checkbox-like element.
Add an icon or a small inner box with `level='inline'` to represent checked states:

```:checkbox View
Unknown example: checkbox
```
```tsx Code
import { rundom, Box, Flex, CheckIcon } from 'rundom'

rundom(
  <Flex gap={8} align='center'>
    <Box interact='clickable' view='soft' size='s' />
    <Box interact='clickable' view='soft' size='s'>
      <Box level='inline' size='s' />
    </Box>
    <Box interact='clickable' view='soft' square size='s'>
      <CheckIcon stroke-width='4' />
    </Box>
    <Box interact='clickable' square size='s'>
      <CheckIcon stroke-width='4' />
    </Box>
  </Flex>
)
```

## Toggle
---

Use a rounded box with two nested circles to build a toggle switch.
Alternate a filled inner circle with a ghost one to represent the off and on states:

```:toggle View
Unknown example: toggle
```
```tsx Code
import { rundom, Box, Flex } from 'rundom'

rundom(
  <Flex gap={8} align='center' wrap>
    <Box circle interact='clickable' size='s'>
      <Box level='inline' size='m' circle view='surface' />
      <Box level='inline' size='m' view='ghost' />
    </Box>
    <Box circle interact='clickable' color='primary' size='s'>
      <Box level='inline' size='m' view='ghost' />
      <Box level='inline' size='m' circle view='surface' color='primary' />
    </Box>
    <Box circle color='danger' interact='clickable' view='soft' size='s'>
      <Box level='inline' size='m' circle color='danger' />
      <Box level='inline' size='m' view='ghost' />
    </Box>
    <Box circle color='danger' interact='clickable' size='s'>
      <Box level='inline' size='m' view='ghost' />
      <Box level='inline' size='m' circle color='danger' style={{ background: '#fff' }} />
    </Box>
    <Box circle interact='clickable' view='soft' square>
      <Box size='s' circle />
      <Box size='s' view='ghost' />
    </Box>
    <Box circle interact='clickable' square>
      <Box size='s' view='ghost' />
      <Box size='s' circle style={{ background: '#fff' }} />
    </Box>
  </Flex>
)
```

## Theme
---

The default styles of `<Box>` come from the theme and are configured with environment variables:

| Variable | Description |
|----------|-------------|
| `RD_THEME_BOX` | CSS of the component that is added to the page |
| `RD_THEME_BOX__ROOT` | Class name(s) of the root element, always applied |
| `RD_THEME_BOX__PRIMARY` | Class name(s) applied when `color` is `'primary'` |
| `RD_THEME_BOX__ACCENT` | Class name(s) applied when `color` is `'accent'` |
| `RD_THEME_BOX__NEUTRAL` | Class name(s) applied when `color` is `'neutral'` |
| `RD_THEME_BOX__INFO` | Class name(s) applied when `color` is `'info'` |
| `RD_THEME_BOX__SUCCESS` | Class name(s) applied when `color` is `'success'` |
| `RD_THEME_BOX__WARNING` | Class name(s) applied when `color` is `'warning'` |
| `RD_THEME_BOX__DANGER` | Class name(s) applied when `color` is `'danger'` |
| `RD_THEME_BOX__FILLED` | Class name(s) applied when `view` is `'filled'` |
| `RD_THEME_BOX__SOFT` | Class name(s) applied when `view` is `'soft'` |
| `RD_THEME_BOX__SURFACE` | Class name(s) applied when `view` is `'surface'` |
| `RD_THEME_BOX__DASHED` | Class name(s) applied when `view` is `'dashed'` |
| `RD_THEME_BOX__GHOST` | Class name(s) applied when `view` is `'ghost'` |
| `RD_THEME_BOX__CONTAINER` | Class name(s) applied when `level` is `'container'` |
| `RD_THEME_BOX__CONTENT` | Class name(s) applied when `level` is `'content'` |
| `RD_THEME_BOX__INLINE` | Class name(s) applied when `level` is `'inline'` |
| `RD_THEME_BOX__DOT` | Class name(s) applied when `level` is `'dot'` |
| `RD_THEME_BOX__S` | Class name(s) applied when `size` is `'s'` |
| `RD_THEME_BOX__M` | Class name(s) applied when `size` is `'m'` |
| `RD_THEME_BOX__L` | Class name(s) applied when `size` is `'l'` |
| `RD_THEME_BOX__SQUARE` | Class name(s) applied when `square` is `true` |
| `RD_THEME_BOX__SQUARE_LEFT` | Class name(s) applied when `square` is `'left'` |
| `RD_THEME_BOX__SQUARE_RIGHT` | Class name(s) applied when `square` is `'right'` |
| `RD_THEME_BOX__CIRCLE` | Class name(s) applied when `circle` is `true` |
| `RD_THEME_BOX__HOVERABLE` | Class name(s) applied when `interact` is `'hoverable'` |
| `RD_THEME_BOX__CLICKABLE` | Class name(s) applied when `interact` is `'clickable'` |
| `RD_THEME_BOX__DISABLED` | Class name(s) applied when `interact` is `'disabled'` |

### Replacing the component

Set `RD_UI_BOX` to a module alias, and `<Box>` will be taken from the `Box` export of that module:

```tsx .env
RD_UI_BOX='@theme/box'
```
```tsx theme/box.tsx
import { BoxComponent, BoxProps } from 'rundom'

export function Box (props: BoxProps) {
  return <BoxComponent {...props} data-testid='box' />
}
```

## What's Next?
---

- Learn about [\<Flex>](/ui/flex) for layout and spacing
- Explore [\<Button>](/ui/button) and [\<Field>](/ui/field) for components built on Box
- Discover available [\<Icons>](/ui/icons) for icon-only boxes
