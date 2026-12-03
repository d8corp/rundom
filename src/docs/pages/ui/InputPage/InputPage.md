# Input

`<Input>` is a text input built on [\<Field>](/ui/field) with a native `<input>` inside.
It supports reactive values, a label, a character limit, a clear button, autofocus and debounced updates, as well as readonly and disabled states.

**Extends: [\<Field>](/ui/field)**

| Prop                              | Type                                      | Description                                                     |
|-----------------------------------|-------------------------------------------|-----------------------------------------------------------------|
| [**autofocus**](#autofocus)       | `boolean \| number \| InputFocusOptions`  | Focuses the input after mount, optionally after a delay         |
| [**clearable**](#clearable)       | `ObservableProp<boolean>`                 | Shows a clear button while the input has a value                |
| [**debounce**](#debounce)         | `ObservableProp<boolean \| number>`       | Debounces value updates; `true` uses the default 300 ms         |
| [**disabled**](#disabled)         | `ObservableProp<boolean>`                 | Disables the input and its field interactions                   |
| [**inputRef**](#inputref)         | `HTMLRef<'input'>`                        | Reference to the underlying native input                        |
| [**maxLength**](#maxlength)       | `ObservableProp<string \| number>`        | Limits the number of characters the user can enter              |
| [**name**](#name)                 | `ObservableProp<string>`                  | Native input name used by forms                                 |
| [**placeholder**](#placeholder)   | `ObservableProp<string>`                  | Placeholder text of the native input                            |
| [**readonly**](#readonly)         | `ObservableProp<boolean>`                 | Prevents editing while keeping the value focusable and submitted |
| [**required**](#required)         | `ObservableProp<boolean>`                 | Blocks form submission while the input is empty                 |
| [**type**](#type)                 | `BaseElementProps<'input'>['type']`       | Native input type, `'text'` by default                          |
| [**value**](#value)               | `ObservableProp<string>`                  | Current input value                                             |
| EXTEND                                  |                                           |                                                                 |
| [**after**](#before-and-after)    | `JSX.Element`                             | Content after the input, usually an icon or action              |
| [**before**](#before-and-after)   | `JSX.Element`                             | Content before the input, usually an icon                       |
| [**label**](#label)               | `ObservableProp<string>`                  | Text label rendered inside the field                            |
| [**size**](#size)                 | `ObservableProp<SMLSize>`                 | Field size: `'s'`, `'m'` (default) or `'l'`                     |
| EVENTS                                  |                                           |                                                                 |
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
    <Input size='s' />
    <Input size='m' />
    <Input size='l' />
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
    <Input size='s' placeholder='jane@example.com' />
    <Input size='m' placeholder='jane@example.com' />
    <Input size='l' placeholder='jane@example.com' />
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
import { rundom, Input } from 'rundom'

rundom(<Input clearable label='Clearable' />)
```

## Before and after
---

`before` and `after` accept any JSX and are placed on the sides of the input.
They are typically used for icons or action buttons:

```tsx
//! View
//> beforeAfter
//! Code
import { 
  rundom,
  Input,
  CopyIcon,
  SearchIcon,
} from 'rundom'

rundom(
  <Input
    after={<CopyIcon />}
    before={<SearchIcon />}
    placeholder='Search components'
    clearable
  />
)
```

## Disabled
---

`disabled` disables the native input and passes the disabled interaction state to [\<Field>](/ui/field).
The input cannot be focused or edited, and its value is not submitted with the form.
The prop is reactive, so the state can be toggled at runtime:

```tsx
//! View
//> disabled
//! Code
import { rundom, Flex, Input, Toggle } from 'rundom'
import { Slot } from 'rune-hub'

const disabled = new Slot(() => true)

rundom(
  <Flex vertical gap={8}>
    <Input label='Name' value='Mike' disabled={disabled} />
    <Flex element='label' gap={8}>
      <Toggle checked={disabled} />
      disabled
    </Flex>
  </Flex>
)
```

## Readonly
---

`readonly` makes the native input read-only.
The input stays focusable, its value can be selected, and the value is submitted with the form, but the user cannot change it:

```tsx
//! View
//> readonly
//! Code
import { rundom, Flex, Input, Toggle } from 'rundom'
import { Slot } from 'rune-hub'

const readonly = new Slot(() => true)

rundom(
  <Flex vertical gap={8}>
    <Input label='Name' value='Mike' readonly={readonly} />
    <Flex element='label' gap={8}>
      <Toggle checked={readonly} />
      readonly
    </Flex>
  </Flex>
)
```

Unlike [disabled](#disabled), a read-only input keeps its normal focus and form behavior.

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
import { rundom, Flex, Input } from 'rundom'
import { Slot } from 'rune-hub'

const debounced = new Slot(() => 'Nothing yet')

rundom(
  <Flex vertical gap={8}>
    <Input debounce={500} value={debounced} placeholder='Type here...' />
    Debounced value: {debounced}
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

## Required
---

`required` is forwarded to the native input and enables native form validation:
the browser blocks submission while the input is empty and shows its validation message.
Like the other props, it accepts a reactive value.

```tsx
//! View
//> required
//! Code
import { rundom, Button, Flex, Input, message } from 'rundom'

const submitForm = (e: SubmitEvent) => {
  e.preventDefault()
  const data = new FormData(e.currentTarget as HTMLFormElement)
  message(`Name: ${data.get('name') || 'empty'}`)
}

rundom(
  <Flex element='form' vertical gap={8} onsubmit={submitForm}>
    <Input required name='name' label='Name' />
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
import { Slot } from 'rune-hub'

const name = new Slot(() => '')
const surname = new Slot(() => '')

const updateName = (value: string) => {
  const res = value.split(' ')

  name.set(res[0])
  surname.set(res[1] || '')
}

rundom(
  <Flex vertical gap={8}>
    <Input
      label='Name'
      value={() => surname.value ? `${name.value} ${surname.value}` : name.value}
      onChange={updateName}
    />
    <Text>Name: {name}</Text>
    <Text>Surname: {surname}</Text>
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

## MaxLength
---

`maxLength` is forwarded to the native input as the `maxlength` attribute.
The browser stops accepting user input once the limit is reached, so extra typed or pasted characters are dropped.
A counter driven by `value` therefore never exceeds the limit.

```tsx
//! View
//> maxLength
//! Code
import { rundom, Input, Text } from 'rundom'
import { Slot } from 'rune-hub'

const value = new Slot(() => '')

rundom(
  <Input
    maxLength={10}
    value={value}
    label='Max 10 characters'
    after={<Text box='trim-both'>{() => `${maxLengthValue.value.length}/10`}</Text>}
  />
)
```

The limit only constrains user input: a `value` set from code can still be longer than `maxLength`.
Like the other props, it accepts a reactive value.

## Type
---

`type` is forwarded to the native input and accepts the standard HTML input types:
`'text'` (default), `'email'`, `'password'`, `'number'`, `'search'`, `'tel'`, `'url'`, `'date'` and others.
It changes the browser keyboard, native validation and UI: `'email'` and `'url'` are validated on submit, while `'password'` masks the characters.
`value` and `onChange` still work with strings for every type.

```tsx
//! View
//> type
//! Code
import { rundom, Flex, Input } from 'rundom'

rundom(
  <Flex vertical gap={8}>
    <Input type='email' label='Email' placeholder='jane@example.com' />
    <Input type='password' label='Password' />
  </Flex>
)
```

Like the other props, it accepts a reactive value.

## Inheritance
---

`<Input>` extends [\<Field>](/ui/field), which is a [\<Box>](/ui/box), so the `color`, `view`, `interact`, `padding`, `gap` and other layout props are available.
The default `surface` view can be switched to `soft` when the input should carry a semantic color, and the `filled` state still comes from `value`:

```tsx
//! View
//> inherited
//! Code
import { rundom, Flex, Input } from 'rundom'

rundom(
  <Flex vertical gap={8}>
    <Input color='danger' label='Danger' value='Mike' />
    <Input view='soft' color='primary' label='Soft Primary' value='Mike' />
    <Input view='soft' color='danger' label='Soft Danger' value='Mike' />
    <Input view='dashed' label='Dashed' value='Mike' />
  </Flex>
)
```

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
The `disabled` state is passed to Field as its Box interaction, so the [Box theme](/ui/box#theme) styles it.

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
