# Field

`<Field>` is a label-like container for form controls.
It is built on [\<Box>](/ui/box) and renders optional content before and after the main content, plus a text label.

**Extends: [\<Box>](/ui/box)**

| Prop                             | Type                         | Description                                            |
|----------------------------------|------------------------------|--------------------------------------------------------|
| [**after**](#before-and-after)   | `JSX.Element`                | Content after the main content, usually an icon        |
| [**before**](#before-and-after)  | `JSX.Element`                | Content before the main content, usually an icon       |
| **children**                     | `JSX.Element`                | Main content of the field                              |
| [**filled**](#filled)            | `ObservableProp<boolean>`    | Marks the field as filled                              |
| [**label**](#label)              | `ObservableProp<string>`     | Text label rendered inside the field                   |
| [**size**](#size)                | `ObservableProp<SMLSize>`    | Field size; mapped to a larger box size internally     |

In addition to the props listed above, `<Field>` accepts all [\<Box>](/ui/box) and [\<Flex>](/ui/flex) props such as `color`, `view`, `interact`, `padding` and `gap`, plus the native attributes of the rendered element.

## Basic usage
---

By default `<Field>` renders a `<label>` with the `surface` view.
Its main content is passed as children:

```tsx
//! View
//> basic
//! Code
import { rundom, Field } from 'rundom'

rundom(<Field>Field content</Field>)
```

## Size
---

`size` accepts `'s'`, `'m'` (default) and `'l'`.
Each value is mapped to a larger box size (`m`, `l` and `xl`) internally, so the whole field scales with the content:

```tsx
//! View
//> size
//! Code
import { rundom, Field, Flex } from 'rundom'

rundom(
  <Flex vertical gap={8}>
    <Field size='s'>Small field</Field>
    <Field size='m'>Medium field</Field>
    <Field size='l'>Large field</Field>
  </Flex>
)
```

## Label
---

`label` is a text label rendered inside the field.
The root receives native focus and the [filled](#filled) state, so a theme can style the label for both states.
For a field that wraps a native input, use [\<Input>](/ui/input):

```tsx
//! View
//> label
//! Code
import { rundom, Field } from 'rundom'

rundom(<Field label='Name' filled>Jane Doe</Field>)
```

## Filled
---

`filled` marks the field as filled even without focus.
The theme can use this state to style the label and the root.
Use it for static content or a custom control.
[\<Input>](/ui/input) sets `filled` automatically while its value is not empty:

```tsx
//! View
//> filled
//! Code
import { rundom, Button, Field, Flex } from 'rundom'
import { Slot } from 'rune-hub'

const filled = new Slot(() => false)
const toggleFilled = () => filled.set(!filled.value)

rundom(
  <Flex vertical gap={8}>
    <Field label='Name' filled={filled}>Jane Doe</Field>
    <Button onclick={toggleFilled}>Toggle filled</Button>
  </Flex>
)
```

## Before and after
---

`before` and `after` accept any JSX and are placed on the sides of the main content.
They are typically used for icons or action buttons:

```tsx
//! View
//> beforeAfter
//! Code
import { rundom, CopyIcon, Field, Flex, SearchIcon } from 'rundom'

rundom(
  <Flex vertical gap={8}>
    <Field before={<SearchIcon />} label='Search' filled>
      Components
    </Field>
    <Field after={<CopyIcon />} label='Copy' filled>
      rundom
    </Field>
  </Flex>
)
```

## Inheritance
---

`<Field>` is a [\<Box>](/ui/box), so the `color`, `view`, `interact`, `padding`, `gap` and other layout props are available.
The default `surface` view can be switched to `soft` when the field should carry a semantic color:

```tsx
//! View
//> inherited
//! Code
import { rundom, Field, Flex } from 'rundom'

rundom(
  <Flex vertical gap={8}>
    <Field view='soft' color='primary' label='Primary' filled>
      Primary
    </Field>
    <Field view='soft' color='danger' label='Danger' filled>
      Danger
    </Field>
    <Field view='dashed' label='Dashed' filled>
      Dashed
    </Field>
  </Flex>
)
```

## Theme
---

The default styles of `<Field>` come from the theme and are configured with environment variables:

| Variable                        | Description                                       |
|---------------------------------|---------------------------------------------------|
| `RD_THEME_FIELD`                | CSS of the component that is added to the page    |
| `RD_THEME_FIELD__ROOT`          | Class name(s) of the root element, always applied |
| `RD_THEME_FIELD__LABEL`         | Class name(s) of the label                        |
| `RD_THEME_FIELD__CONTENT`       | Class name(s) of the content wrapper              |
| `RD_THEME_FIELD__FILLED`        | Applied when `filled` is `true`                   |
| `RD_THEME_FIELD__S`             | Applied when `size` is `'s'`                      |
| `RD_THEME_FIELD__M`             | Applied when `size` is `'m'`                      |
| `RD_THEME_FIELD__L`             | Applied when `size` is `'l'`                      |

The surface itself comes from the Box theme, so the [Box theme variables](/ui/box#theme) also apply.

### Replacing the component

Set `RD_UI_FIELD` to a module alias, and `<Field>` will be taken from the `Field` export of that module.
It is handy for testing, for example, to add `data-testid` to every field:

```tsx
//! .env
RD_UI_FIELD='@theme/field'
//! theme/field.tsx
import { FieldComponent, FieldProps } from 'rundom'

export function Field (props: FieldProps) {
  return <FieldComponent {...props} data-testid='field' />
}
```

## What's Next?
---

- Learn about [\<Input>](/ui/input) built on top of `<Field>`
- Explore [\<Box>](/ui/box) for surface styling
- Read about [\<Button>](/ui/button) for side actions
- Review [State Management](/state-management) for fine-grained reactivity
