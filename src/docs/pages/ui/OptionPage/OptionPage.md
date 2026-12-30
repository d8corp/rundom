# Option

`<Option>` is a single selectable row. It is the building block of [\<Options>](/ui/options): the list handles virtualization, selection, and click handling, while `<Option>` renders the row content and its visual state.

It extends [\<Box>](/ui/box), so layout, colors, sizes, views, and interaction props are inherited. By default the row takes the full width, switches to the filled view when `selected` is `true`, and exposes a clickable cursor unless `disabled` is set.

**Extends: [\<Box>](/ui/box)**

| Prop | Type | Description |
|------|------|-------------|
| [**disabled**](#states) | `ObservableProp<boolean>` | Blocks clicks and removes the clickable interaction |
| [**selected**](#states) | `ObservableProp<boolean>` | Switches the row to the filled view |

In addition to the props listed above, `<Option>` accepts all [\<Box>](/ui/box) props, including `onclick`, `style`, `color`, `size`, and `view`. Pass the row content as `children`; the component has no separate data or value prop.

## States
---

`selected` and `disabled` only change the presentation and interaction. The row content and selection are controlled by the parent — either [\<Options>](/ui/options) or your own handler:

```:states View
Unknown example: states
```
```tsx Code
import { rundom, Flex, Option } from 'rundom'

rundom(
  <Flex vertical gap={4} style={{ width: '220px' }}>
    <Option>Default</Option>
    <Option selected>Selected</Option>
    <Option disabled>Disabled</Option>
    <Option selected disabled>Selected and disabled</Option>
  </Flex>
)
```

## Manual selection
---

When you render `<Option>` directly, pass `selected` and handle `onclick` yourself. This example keeps the selected option in a `Slot`:

```:manual View
Unknown example: manual
```
```tsx Code
import { rundom, Flex, Option, Text } from 'rundom'
import { Slot } from 'rune-hub'

const selected = new Slot<string | null>(() => null)

const selectApple = () => selected.set('Apple')
const selectBanana = () => selected.set('Banana')

rundom(
  <Flex vertical gap={4} style={{ width: '220px' }}>
    <Option
      selected={() => selected.value === 'Apple'}
      onclick={selectApple}
    >
      Apple
    </Option>
    <Option
      selected={() => selected.value === 'Banana'}
      onclick={selectBanana}
    >
      Banana
    </Option>
    <Text>Selected: {() => selected.value ?? 'none'}</Text>
  </Flex>
)
```

## Inside Options
---

`<Options>` passes `selected`, `onclick`, and the row content to every default row. Use its `children` renderer to add custom content while keeping that behavior:

```:insideOptions View
Unknown example: insideOptions
```
```tsx Code
import { rundom, Option, Options } from 'rundom'
import { Slot } from 'rune-hub'

const selected = new Slot<string>(() => 'Apple')
const icons: Record<string, string> = {
  Apple: '🍎',
  Banana: '🍌',
  Cherry: '🍒',
}
const values = ['Apple', 'Banana', 'Cherry']

rundom(
  <Options
    values={values}
    selected={selected}
    children={({ props, value }) => (
      <Option {...props}>
        {`${icons[value] ?? '•'} ${value}`}
      </Option>
    )}
    style={{ height: '180px', width: '220px' }}
  />
)
```

The renderer receives the row props and the raw value. Spread the props into `<Option>` so selection and clicks keep working.

## Inheritance
---

Every [\<Box>](/ui/box) prop is available. For example, `color` changes the filled view of a selected row:

```:colors View
Unknown example: colors
```
```tsx Code
import { rundom, Flex, Option } from 'rundom'

rundom(
  <Flex vertical gap={4} style={{ width: '220px' }}>
    <Option selected color='primary'>Primary</Option>
    <Option selected color='accent'>Accent</Option>
    <Option selected color='success'>Success</Option>
    <Option selected color='warning'>Warning</Option>
    <Option selected color='danger'>Danger</Option>
  </Flex>
)
```

## Theme
---

The default styles of `<Option>` come from the theme and are configured with environment variables. Every variable is optional — set only the ones you need.

| Variable                    | Description                                          |
|-----------------------------|------------------------------------------------------|
| `RD_THEME_OPTION`           | CSS of the component that is added to the page       |
| `RD_THEME_OPTION__ROOT`     | Class name(s) of the row, always applied             |

### Replacing the component

Set `RD_UI_OPTION` to a module alias, and `<Option>` will be taken from the `Option` export of that module. It is handy for testing, for example, to add `data-testid` to every row:

```tsx .env
RD_UI_OPTION='@theme/option'
```
```tsx theme/option.tsx
import { OptionComponent, OptionProps } from 'rundom'

export function Option (props: OptionProps) {
  return <OptionComponent {...props} data-testid='option' />
}
```

## What's Next?
---

- Explore [\<Options>](/ui/options) to render a virtualized list and manage selection
- Explore [\<Dropdown>](/ui/dropdown) and [\<Select>](/ui/select) for select menus
- Explore [\<Box>](/ui/box) to understand the inherited layout and colors
