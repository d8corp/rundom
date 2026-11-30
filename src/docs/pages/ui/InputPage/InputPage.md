# Input

`<Input>` is a text input built on [\<Field>](/ui/field) with a native `<input>` inside.
It supports reactive values, a label, a clear button, autofocus and debounced updates.

**Extends: [\<Field>](/ui/field)**

| Prop                              | Type                                      | Description                                                     |
|-----------------------------------|-------------------------------------------|-----------------------------------------------------------------|
| [**autofocus**](#autofocus)       | `boolean \| number \| InputFocusOptions`  | Focuses the input after mount, optionally after a delay         |
| [**clearable**](#clearable)       | `ObservableProp<boolean>`                 | Shows a clear button while the input has a value                |
| [**debounce**](#debounce)         | `ObservableProp<boolean \| number>`       | Debounces value updates; `true` uses the default 300 ms         |
| [**inputRef**](#inputref)         | `HTMLRef<'input'>`                        | Reference to the underlying native input                        |
| [**name**](#name)                 | `ObservableProp<string>`                  | Native input name used by forms                                 |
| [**placeholder**](#placeholder)   | `ObservableProp<string>`                  | Placeholder text of the native input                            |
| [**value**](#value)               | `ObservableProp<string>`                  | Current input value                                             |
| [**after**](#before-and-after)    | `JSX.Element`                             | Content after the input, usually an icon or action              |
| [**before**](#before-and-after)   | `JSX.Element`                             | Content before the input, usually an icon                       |
| [**label**](#label)               | `ObservableProp<string>`                  | Text label rendered inside the field                            |
| [**size**](#size)                 | `ObservableProp<SMLSize>`                 | Field size: `'s'`, `'m'` (default) or `'l'`                     |
| [**onChange**](#onchange)         | `(newValue: string) => void`              | Called with the new value after input or debounce               |

In addition to the props listed above, `<Input>` accepts the other [\<Field>](/ui/field) props such as `color`, `view` and `interact`, plus the layout props inherited from [\<Box>](/ui/box).
The `filled` state is set automatically from `value`, so the field receives it as soon as the input is not empty.

## Basic usage
---

`<Input>` renders a native text input inside a [\<Field>](/ui/field), so it reuses the field structure and its props:

```tsx
//! View
//> basic
//! Code
import { rundom, Input } from 'rundom'

rundom(<Input label='Label' />)
```

## Size
---

`size` comes from `<Field>` and accepts `'s'`, `'m'` and `'l'` (default `'m'`).
Each value is mapped to a larger [\<Box>](/ui/box) size internally, so the field stays comfortable around the input:

```tsx
//! View
//> size
//! Code
import { rundom, Flex, Input } from 'rundom'

rundom(
  <Flex vertical gap={8}>
    <Input size='s' label='Label s' />
    <Input size='m' label='Label m' />
    <Input size='l' label='Label l' />
  </Flex>
)
```

## Label
---

`label` is the [\<Field>](/ui/field) label.
The field receives native focus and the `filled` state while `value` is not empty, so a theme can style the label for both states:

```tsx
//! View
//> label
//! Code
import { rundom, Flex, Input } from 'rundom'

rundom(
  <Flex vertical gap={8}>
    <Input size='s' label='Label s' />
    <Input size='m' label='Label m' />
    <Input size='l' label='Label l' />
  </Flex>
)
```

## Value
---

`value` accepts a plain string, a getter or a `Slot`.
With a reactive value the native input is kept in sync without re-creating the component, so several inputs can share one source:

```tsx
//! View
//> value
//! Code
import { rundom, Flex, Input } from 'rundom'
import { Slot } from 'rune-hub'

const value = new Slot(() => '')

rundom(
  <Flex vertical gap={8}>
    <Input label='Input 1' value={value} />
    <Input label='Input 2' value={value} />
  </Flex>
)
```

## Placeholder
---

`placeholder` is forwarded to the native input and accepts a reactive value:

```tsx
//! View
//> placeholder
//! Code
import { rundom, Flex, Input } from 'rundom'

rundom(
  <Flex vertical gap={8}>
    <Input placeholder='Search components...' />
    <Input label='Email' placeholder='jane@example.com' />
  </Flex>
)
```

## Before and after
---

`before` and `after` accept any JSX and are placed on the sides of the input.
They are typically used for icons or action buttons:

```tsx
//! View
//> beforeAfter
//! Code
import { rundom, CopyIcon, Flex, Input, SearchIcon } from 'rundom'

rundom(
  <Flex vertical gap={8}>
    <Input before={<SearchIcon />} placeholder='Search components' />
    <Input after={<CopyIcon />} value='rundom' />
  </Flex>
)
```

## Clearable
---

`clearable` adds a close icon after the input while the value is not empty.
Clicking it clears the value through the same `value`/`onChange` channel as typing:

```tsx
//! View
//> clearable
//! Code
import { rundom, Flex, Input } from 'rundom'
import { Slot } from 'rune-hub'

const value = new Slot(() => 'Clear me')

rundom(
  <Flex vertical gap={8}>
    <Input clearable label='Clearable' value={value} />
    <Input clearable label='Type to clear' />
  </Flex>
)
```

## Autofocus
---

`autofocus` focuses the input after mount.
Pass `true` for immediate focus, a number for a delay in milliseconds, or an `InputFocusOptions` object with `timeout` plus native `FocusOptions` such as `preventScroll` and `focusVisible`:

```tsx
//! View
//> autofocus
//! Code
import { rundom, Button, Flex, Input, Show } from 'rundom'
import { Slot } from 'rune-hub'

const visible = new Slot(() => false)
const toggleInput = () => visible.set(!visible.value)

rundom(
  <Flex vertical gap={8}>
    <Button onclick={toggleInput}>Toggle input</Button>
    <Show when={visible}>
      <Input autofocus={500} label='Focused after 500 ms' />
    </Show>
  </Flex>
)
```

The example mounts the input on demand, so the focus effect can be triggered more than once:

```tsx
<Input autofocus />
<Input autofocus={300} />
<Input autofocus={{ timeout: 300, preventScroll: true }} />
```

## Debounce
---

`debounce` delays writes to `value` and calls to `onChange` until typing pauses.
`true` uses the default 300 ms, a number sets the delay in milliseconds.
The native input still updates immediately; only the reactive value is delayed:

```tsx
//! View
//> debounce
//! Code
import { rundom, Flex, Input, Text } from 'rundom'
import { Slot } from 'rune-hub'

const debounced = new Slot(() => 'Nothing yet')
const updateDebounced = (value: string) => debounced.set(value)

rundom(
  <Flex vertical gap={8}>
    <Input debounce={500} onChange={updateDebounced} placeholder='Type here...' />
    <Text>Debounced value: {debounced}</Text>
  </Flex>
)
```

## Name
---

`name` is forwarded to the native input, so the value is submitted with the form like any other text field:

```tsx
//! View
//> name
//! Code
import { rundom, Button, Flex, Input, message } from 'rundom'

const submitForm = (e: SubmitEvent) => {
  e.preventDefault()
  const data = new FormData(e.currentTarget as HTMLFormElement)
  message(`Name: ${data.get('name') || 'empty'}`)
}

rundom(
  <Flex element='form' vertical gap={8} onsubmit={submitForm}>
    <Input name='name' label='Name' />
    <Button view='filled' type='submit'>Submit</Button>
  </Flex>
)
```

## onChange
---

`onChange` receives the new string value after input or debounce.
It works together with `value`, so the input can be controlled by any reactive source:

```tsx
//! View
//> onChange
//! Code
import { rundom, Flex, Input, Text } from 'rundom'
import { set, slot } from 'rune-hub'

const query = () => ''
const updateQuery = (value: string) => set(query, value)

rundom(
  <Flex vertical gap={8}>
    <Input
      label='Search'
      placeholder='Type a query'
      value={query}
      onChange={updateQuery}
    />
    <Text>Query: {slot(query)}</Text>
  </Flex>
)
```

## InputRef
---

`inputRef` is an `HTMLRef<'input'>` that points to the native input after mount:

```tsx
//! View
//> inputRef
//! Code
import { rundom, Button, Flex, Input, Ref } from 'rundom'

const inputRef = new Ref<HTMLInputElement>()
const focusInput = () => inputRef.value?.focus()

rundom(
  <Flex gap={8} align='center'>
    <Input inputRef={inputRef} label='Name' />
    <Button onclick={focusInput}>Focus input</Button>
  </Flex>
)
```

The reference is populated after the element is created, so access `inputRef.value` inside event handlers or lifecycle hooks such as `useEffect`, not while declaring the element.

## Theme
---

The default styles of `<Input>` come from the theme and are configured with environment variables:

| Variable                  | Description                                       |
|---------------------------|---------------------------------------------------|
| `RD_THEME_INPUT`          | CSS of the component that is added to the page    |
| `RD_THEME_INPUT__ROOT`    | Class name(s) of the root element, always applied |
| `RD_THEME_INPUT__CLEAR`   | Class name(s) of the clear button                 |
| `RD_THEME_INPUT__INPUT`   | Class name(s) of the native input                 |

The input is a [\<Field>](/ui/field) around a native `<input>`, so the Field and Box theme variables also shape its surface, padding and label.

### Replacing the component

`<Input>` can be wrapped through the `RD_THEME__TRANSFORM__INPUT` theme module, which receives the base component and must return a component:

```tsx
//! .env
RD_THEME__TRANSFORM__INPUT='@theme/input'
//! theme/input.tsx
import { InputComponent, InputProps } from 'rundom'

export default function transform (Input: typeof InputComponent) {
  return function InputWithTestId (props: InputProps) {
    return <Input {...props} data-testid='input' />
  }
}
```

## What's Next?
---

- Learn about [\<Field>](/ui/field) for the container and label
- Explore [\<CheckBox>](/ui/check-box), [\<RadioBox>](/ui/radio-box) and [\<Toggle>](/ui/toggle) for other controls
- Read about [\<Button>](/ui/button) for form submission
