# Textarea

`<Textarea>` is a multiline text input built on [\<Box>](/ui/box) with a native `<textarea>` inside.
It supports reactive values, a character limit, a clear button, autofocus and debounced updates, resizing, as well as readonly and disabled states.

**Extends: [\<Box>](/ui/box)**

| Prop                               | Type                                        | Description                                                                |
|------------------------------------|---------------------------------------------|----------------------------------------------------------------------------|
| [**autofocus**](#autofocus)        | `boolean \| number \| TextareaFocusOptions` | Focuses the textarea after mount, optionally after a delay                 |
| [**clearable**](#clearable)        | `ObservableProp<boolean>`                   | Shows a clear button while the textarea has a value                        |
| [**debounce**](#debounce)          | `ObservableProp<boolean \| number>`         | Debounces value updates; `true` uses the default 300 ms                    |
| [**disabled**](#disabled)          | `ObservableProp<boolean>`                   | Disables the textarea and its field interactions                           |
| [**height**](#width-and-height)    | `ObservableProp<InjectPxValue>`             | Height of the textarea; numbers are converted to pixels                    |
| [**maxHeight**](#width-and-height) | `ObservableProp<InjectPxValue>`             | Maximum height of the textarea; numbers are converted to pixels            |
| [**maxLength**](#maxlength)        | `ObservableProp<string \| number>`          | Limits the number of characters the user can enter                         |
| [**maxWidth**](#width-and-height)  | `ObservableProp<InjectPxValue>`             | Maximum width of the textarea; numbers are converted to pixels             |
| [**minHeight**](#width-and-height) | `ObservableProp<InjectPxValue>`             | Minimum height of the textarea; numbers are converted to pixels            |
| [**minWidth**](#width-and-height)  | `ObservableProp<InjectPxValue>`             | Minimum width of the textarea; numbers are converted to pixels             |
| [**name**](#name)                  | `ObservableProp<string>`                    | Native textarea name used by forms                                         |
| [**placeholder**](#placeholder)    | `ObservableProp<string>`                    | Placeholder text of the native textarea                                    |
| [**readonly**](#readonly)          | `ObservableProp<boolean>`                   | Prevents editing while keeping the value focusable and submitted           |
| [**required**](#required)          | `ObservableProp<boolean>`                   | Blocks form submission while the textarea is empty                         |
| [**resize**](#resize)              | `ObservableProp<TextareaResize>`            | Controls user resizing: `'none'`, `'both'`, `'horizontal'` or `'vertical'` |
| [**textareaRef**](#textarearef)    | `HTMLRef<'textarea'>`                       | Reference to the underlying native textarea                                |
| [**value**](#value)                | `ObservableProp<string>`                    | Current textarea value                                                     |
| [**width**](#width-and-height)     | `ObservableProp<InjectPxValue>`             | Width of the textarea; numbers are converted to pixels                     |
| EXTEND                             |                                             |                                                                            |
| [**after**](#before-and-after)     | `JSX.Element`                               | Content after the textarea, usually an icon or action                      |
| [**before**](#before-and-after)    | `JSX.Element`                               | Content before the textarea, usually an icon                               |
| [**size**](#size)                  | `ObservableProp<SMLSize>`                   | Box size: `'s'`, `'m'` (default) or `'l'`                                  |
| EVENTS                             |                                             |                                                                            |
| [**onChange**](#onchange)          | `(newValue: string) => void`                | Called with the new value after input or debounce                          |

In addition to the props listed above, `<Textarea>` accepts the other [\<Box>](/ui/box) props such as `color`, `view`, `interact` and the layout props such as `gap` and `padding`.
Wrap the textarea in a [\<Field>](/ui/field) with a [\<Label>](/ui/label) when it needs a caption.

## Basic usage
---

`<Textarea>` renders a native `<textarea>` inside a [\<Box>](/ui/box) with the `surface` view, so it reuses the box structure and its props:

```:basic View
Unknown example: basic
```
```tsx Code
import { rundom, Textarea } from 'rundom'

rundom(<Textarea placeholder='Enter text' />)
```

## Size
---

`size` comes from [\<Box>](/ui/box) and accepts `'s'`, `'m'` and `'l'` (default `'m'`).
Each value changes the font size, the padding and the corner radius of the box around the textarea:

```:size View
Unknown example: size
```
```tsx Code
import { rundom, Flex, Textarea } from 'rundom'

rundom(
  <Flex vertical gap={8}>
    <Textarea size='s' />
    <Textarea size='m' />
    <Textarea size='l' />
  </Flex>
)
```

## Value
---

`value` accepts a plain string, a getter or a `Slot`.
With a reactive value the native textarea is kept in sync without re-creating the component, so several textareas can share one source:

```:value View
Unknown example: value
```
```tsx Code
import { rundom, Flex, Textarea } from 'rundom'
import { Slot } from 'rune-hub'

const value = new Slot(() => '')

rundom(
  <Flex vertical gap={8}>
    <Textarea placeholder='Textarea 1' value={value} />
    <Textarea placeholder='Textarea 2' value={value} />
  </Flex>
)
```

## Placeholder
---

`placeholder` is forwarded to the native textarea and accepts a reactive value:

```:placeholder View
Unknown example: placeholder
```
```tsx Code
import { rundom, Flex, Textarea } from 'rundom'

rundom(
  <Flex vertical gap={8}>
    <Textarea size='s' placeholder='Tell us about yourself...' />
    <Textarea size='m' placeholder='Tell us about yourself...' />
    <Textarea size='l' placeholder='Tell us about yourself...' />
  </Flex>
)
```

## Resize
---

`resize` controls whether the user can resize the native textarea.
It accepts `'none'` (default), `'both'`, `'horizontal'` and `'vertical'`:

```:resize View
Unknown example: resize
```
```tsx Code
import { rundom, Flex, Textarea } from 'rundom'

rundom(
  <Flex vertical gap={8}>
    <Textarea placeholder='None' resize='none' />
    <Textarea placeholder='Vertical' resize='vertical' />
    <Flex gap={8} align='start'>
      <Textarea placeholder='Both' resize='both' />
      <Textarea placeholder='Horizontal' resize='horizontal' />
    </Flex>
  </Flex>
)
```

## Width and Height
---

`width`, `height`, `minWidth`, `maxWidth`, `minHeight` and `maxHeight` size the box around the native textarea.
Numbers are converted to pixels, while strings are used as CSS values.
The native textarea fills the box, so the dimensions apply to the whole control, and all six props are reactive:

```:width View
Unknown example: width
```
```tsx Code
import { rundom, Flex, Textarea } from 'rundom'

rundom(
  <Flex vertical gap={8}>
    <Flex gap={8}>
      <Textarea placeholder='width={160} height={80}' width={160} height={80} />
      <Textarea placeholder='minWidth={160} minHeight={80}' minWidth={160} minHeight={80} />
    </Flex>
    <Textarea
      placeholder='min: 80px, max: 160px'
      minHeight={80}
      maxHeight={160}
    />
    <Textarea
      placeholder='min: 2 rows, max: 6 rows'
      minHeight='calc(var(--box-size) + 1lh)'
      maxHeight='calc(var(--box-size) + 5lh)'
    />
    <Textarea
      placeholder='Resize and max height'
      maxHeight={220}
      resize='vertical'
    />
  </Flex>
)
```

## Clearable
---

`clearable` adds a close icon while the value is not empty.
Clicking it clears the value through the same `value`/`onChange` channel as typing:

```:clearable View
Unknown example: clearable
```
```tsx Code
import { rundom, Textarea } from 'rundom'

rundom(<Textarea clearable placeholder='Enter text' />)
```

## Before and after
---

`before` and `after` accept any JSX and are placed on the sides of the textarea.
They are typically used for icons or action buttons:

```:beforeAfter View
Unknown example: beforeAfter
```
```tsx Code
import { rundom, CopyIcon, SearchIcon, Textarea } from 'rundom'

rundom(
  <Textarea
    after={<CopyIcon />}
    before={<SearchIcon />}
    placeholder='Search components'
    clearable
  />
)
```

## Disabled
---

`disabled` disables the native textarea and passes the disabled interaction state to [\<Box>](/ui/box).
The textarea cannot be focused or edited, and its value is not submitted with the form.
The prop is reactive, so the state can be toggled at runtime:

```:disabled View
Unknown example: disabled
```
```tsx Code
import { rundom, Flex, Textarea, Toggle } from 'rundom'
import { Slot } from 'rune-hub'

const disabled = new Slot(() => true)

rundom(
  <Flex vertical gap={8}>
    <Textarea placeholder='Enter your name' value='Mike' disabled={disabled} />
    <Flex as='label' gap={8}>
      <Toggle checked={disabled} />
      disabled
    </Flex>
  </Flex>
)
```

## Readonly
---

`readonly` makes the native textarea read-only.
The textarea stays focusable, its value can be selected, and the value is submitted with the form, but the user cannot change it:

```:readonly View
Unknown example: readonly
```
```tsx Code
import { rundom, Flex, Textarea, Toggle } from 'rundom'
import { Slot } from 'rune-hub'

const readonly = new Slot(() => true)

rundom(
  <Flex vertical gap={8}>
    <Textarea placeholder='Enter your name' value='Mike' readonly={readonly} />
    <Flex as='label' gap={8}>
      <Toggle checked={readonly} />
      readonly
    </Flex>
  </Flex>
)
```

Unlike [disabled](#disabled), a read-only textarea keeps its normal focus and form behavior.

## Autofocus
---

`autofocus` focuses the textarea after mount.
Pass `true` for immediate focus, a number for a delay in milliseconds, or a `TextareaFocusOptions` object with `timeout` plus native `FocusOptions` such as `preventScroll` and `focusVisible`:

```:autofocus View
Unknown example: autofocus
```
```tsx Code
import { rundom, Button, Flex, Show, Textarea } from 'rundom'
import { Slot } from 'rune-hub'

const visible = new Slot(() => false)
const toggleTextarea = () => visible.set(!visible.value)

rundom(
  <Flex vertical gap={8}>
    <Button onclick={toggleTextarea}>Toggle textarea</Button>
    <Show when={visible}>
      <Textarea autofocus={500} placeholder='Focused after 500 ms' />
    </Show>
  </Flex>
)
```

The example mounts the textarea on demand, so the focus effect can be triggered more than once:

```tsx
<Textarea autofocus />
<Textarea autofocus={300} />
<Textarea autofocus={{ timeout: 300, preventScroll: true }} />
```

## Debounce
---

`debounce` delays writes to `value` and calls to `onChange` until typing pauses.
`true` uses the default 300 ms, a number sets the delay in milliseconds.
The native textarea still updates immediately; only the reactive value is delayed:

```:debounce View
Unknown example: debounce
```
```tsx Code
import { rundom, Flex, Textarea } from 'rundom'
import { Slot } from 'rune-hub'

const debounced = new Slot(() => 'Nothing yet')

rundom(
  <Flex vertical gap={8}>
    <Textarea debounce={500} value={debounced} placeholder='Type here...' clearable />
    Debounced value: {debounced}
  </Flex>
)
```

## Name
---

`name` is forwarded to the native textarea, so the value is submitted with the form like any other text field:

```:name View
Unknown example: name
```
```tsx Code
import { rundom, Button, Flex, Textarea, message } from 'rundom'

const submitForm = (e: SubmitEvent) => {
  e.preventDefault()
  const data = new FormData(e.currentTarget as HTMLFormElement)
  message(`Name: ${data.get('name') || 'empty'}`)
}

rundom(
  <Flex as='form' vertical gap={8} onsubmit={submitForm}>
    <Textarea name='name' placeholder='Name' />
    <Button view='filled' type='submit'>Submit</Button>
  </Flex>
)
```

## Required
---

`required` is forwarded to the native textarea and enables native form validation:
the browser blocks submission while the textarea is empty and shows its validation message.
Like the other props, it accepts a reactive value.

```:required View
Unknown example: required
```
```tsx Code
import { rundom, Button, Flex, Textarea, message } from 'rundom'

const submitForm = (e: SubmitEvent) => {
  e.preventDefault()
  const data = new FormData(e.currentTarget as HTMLFormElement)
  message(`Name: ${data.get('name') || 'empty'}`)
}

rundom(
  <Flex as='form' vertical gap={8} onsubmit={submitForm}>
    <Textarea required name='name' placeholder='Name' />
    <Button view='filled' type='submit'>Submit</Button>
  </Flex>
)
```

## onChange
---

`onChange` receives the new string value after input or debounce.
It works together with `value`, so the textarea can be controlled by any reactive source:

```:onChange View
Unknown example: onChange
```
```tsx Code
import { rundom, Flex, Text, Textarea } from 'rundom'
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
    <Textarea
      placeholder='Example: Mike Deight'
      value={() => surname.value ? `${name.value} ${surname.value}` : name.value}
      onChange={updateName}
    />
    <Text>Name: {name}</Text>
    <Text>Surname: {surname}</Text>
  </Flex>
)
```

## TextareaRef
---

`textareaRef` is an `HTMLRef<'textarea'>` that points to the native textarea after mount:

```:textareaRef View
Unknown example: textareaRef
```
```tsx Code
import { rundom, Button, Flex, Ref, Textarea } from 'rundom'

const textareaRef = new Ref<HTMLTextAreaElement>()
const focusTextarea = () => textareaRef.value?.focus()

rundom(
  <Flex gap={8} align='center'>
    <Textarea textareaRef={textareaRef} placeholder='Name' />
    <Button onclick={focusTextarea}>Focus textarea</Button>
  </Flex>
)
```

The reference is populated after the element is created, so access `textareaRef.value` inside event handlers or lifecycle hooks such as `useEffect`, not while declaring the element.

## MaxLength
---

`maxLength` is forwarded to the native textarea as the `maxlength` attribute.
The browser stops accepting user input once the limit is reached, so extra typed or pasted characters are dropped.
A counter driven by `value` therefore never exceeds the limit.

```:maxLength View
Unknown example: maxLength
```
```tsx Code
import { rundom, Textarea, Text } from 'rundom'
import { Slot } from 'rune-hub'

const value = new Slot(() => '')

rundom(
  <Textarea
    maxLength={10}
    value={value}
    placeholder='Max 10 characters'
    after={(
      <Text lineHeight='1em'>
        {() => `${value.value.length}/10`}
      </Text>
    )}
  />
)
```

The limit only constrains user input: a `value` set from code can still be longer than `maxLength`.
Like the other props, it accepts a reactive value.

## Inheritance
---

`<Textarea>` extends [\<Box>](/ui/box), so the `color`, `view`, `interact`, `padding`, `gap` and other layout props are available.
The default `surface` view can be switched to `soft` when the textarea should carry a semantic color:

```:inherited View
Unknown example: inherited
```
```tsx Code
import { rundom, Flex, Textarea } from 'rundom'

rundom(
  <Flex vertical gap={8}>
    <Textarea color='danger' placeholder='Danger' value='Mike' />
    <Textarea view='soft' color='primary' placeholder='Soft Primary' value='Mike' />
    <Textarea view='soft' color='danger' placeholder='Soft Danger' value='Mike' />
    <Textarea view='dashed' placeholder='Dashed' value='Mike' />
  </Flex>
)
```

## Theme
---

The default styles of `<Textarea>` come from the theme and are configured with environment variables:

| Variable                    | Description                                       |
|-----------------------------|---------------------------------------------------|
| `RD_THEME_TEXTAREA`         | CSS of the component that is added to the page    |
| `RD_THEME_TEXTAREA__ROOT`   | Class name(s) of the root element, always applied |
| `RD_THEME_TEXTAREA__CLEAR`  | Class name(s) of the clear button                 |
| `RD_THEME_TEXTAREA__TEXTAREA` | Class name(s) of the native textarea            |

The textarea is a [\<Box>](/ui/box) around a native `<textarea>`, so the [Box theme](/ui/box#theme) also shapes its surface, padding and corner radius.
The `disabled` state is passed to the box as its interaction, so the box theme styles it.

### Replacing the component

`<Textarea>` can be wrapped through the `RD_THEME__TRANSFORM__TEXTAREA` theme module, which receives the base component and must return a component:

```tsx .env
RD_THEME__TRANSFORM__TEXTAREA='@theme/textarea'
```
```tsx theme/textarea.tsx
import { TextareaComponent, TextareaProps } from 'rundom'

export default function transform (Textarea: typeof TextareaComponent) {
  return function TextareaWithTestId (props: TextareaProps) {
    return <Textarea {...props} data-testid='textarea' />
  }
}
```

## What's Next?
---

- Learn about [\<Field>](/ui/field) and [\<Label>](/ui/label) to caption the textarea
- Compare with [\<Input>](/ui/input) for single-line text values
- Read about [\<Button>](/ui/button) for form submission
- Review [State Management](/state-management) for fine-grained reactivity
