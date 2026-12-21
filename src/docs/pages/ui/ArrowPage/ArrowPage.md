# Arrow

`<Arrow>` is a directional indicator drawn with CSS.
It inherits the current text color, so a parent control can color it automatically.

| Prop                        | Type                                                   | Description                                                     |
|-----------------------------|--------------------------------------------------------|-----------------------------------------------------------------|
| [**direction**](#direction) | `ObservableProp<'down' \| 'top' \| 'left' \| 'right'>` | Arrow direction; defaults to `'down'`.                          |
| [**size**](#size)           | `ObservableProp<InjectPxValue>`                        | Arrow size; numbers are converted to pixels; defaults to `1em`. |
| [**color**](#color)         | `ObservableProp<string>`                               | Arrow color; defaults to `currentColor`.                        |
| **class**                   | `string`                                               | Additional CSS class(es) of the root element                    |

`<Arrow>` also accepts all native `<span>` props such as `style`.

## Basic usage
---

```tsx
//! View
//> basic
//! Code
import { rundom, Flex, Arrow } from 'rundom'

rundom(
  <Flex gap={12} align='center'>
    <Arrow />
    <Arrow direction='top' />
    <Arrow direction='right' />
    <Arrow direction='left' />
  </Flex>
)
```

## Direction
---

`direction` controls which way the arrow points: `'down'` (default), `'top'`, `'right'`, or `'left'`.

```tsx
//! View
//> direction
//! Code
import { rundom, Flex, Arrow, RadioBox, type ArrowDirection } from 'rundom'
import { Slot } from 'rune-hub'

const directions: ArrowDirection[] = ['down', 'top', 'right', 'left']
const dir = new Slot<ArrowDirection>(() => 'down')
const setDir = (value: ArrowDirection) => (checked: boolean) => checked && dir.set(value)

rundom(
  <Flex vertical gap={12}>
    <Flex gap={12} align='center'>
      <Arrow direction={dir} />
    </Flex>
    <Flex gap={16}>
      {directions.map(direction => (
        <Flex element='label' gap={8} align='center'>
          <RadioBox name='dir' checked={() => dir.value === direction} onChange={setDir(direction)} />
          {direction}
        </Flex>
      ))}
    </Flex>
  </Flex>
)
```

## Size
---

`size` sets the arrow dimensions in pixels. The default is `1em`.

```tsx
//! View
//> size
//! Code
import { rundom, Flex, Arrow } from 'rundom'

rundom(
  <Flex gap={12} align='center'>
    <Arrow size={12} />
    <Arrow size={18} />
    <Arrow size={24} />
    <Arrow size={32} />
  </Flex>
)
```

## Color
---

`color` accepts any CSS color value. The default is `currentColor`, so the arrow follows the text color of its parent.

```tsx
//! View
//> color
//! Code
import { rundom, Flex, Arrow } from 'rundom'

rundom(
  <Flex gap={12} align='center'>
    <Arrow color='#f06' />
    <Arrow color='#06f' />
    <Arrow color='#0a6' />
    <Arrow color='#f90' />
  </Flex>
)
```

## Theme
---

The default styles of `<Arrow>` come from the theme and are configured with environment variables:

```shell
RD_THEME_ARROW='...generated CSS...'
RD_THEME_ARROW__ROOT='rd_arrow'
RD_THEME_ARROW__TOP='rd_arrow_top'
RD_THEME_ARROW__RIGHT='rd_arrow_right'
RD_THEME_ARROW__LEFT='rd_arrow_left'
```

The default direction (`down`) uses the base class without a modifier. The other directions add a modifier class.

| Variable                       | Description                                       |
|--------------------------------|---------------------------------------------------|
| `RD_THEME_ARROW`               | CSS of the component that is added to the page    |
| `RD_THEME_ARROW__ROOT`         | Class name(s) of the arrow, always applied        |
| `RD_THEME_ARROW__TOP`          | Modifier class for the `top` direction            |
| `RD_THEME_ARROW__RIGHT`        | Modifier class for the `right` direction          |
| `RD_THEME_ARROW__LEFT`         | Modifier class for the `left` direction           |

## What's Next?
---

- Use [`<Spin>`](/ui/spin) for loading states.
- Use [`<Message>`](/ui/message) for user notifications.
