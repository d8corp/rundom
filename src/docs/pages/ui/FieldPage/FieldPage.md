# Field

`<Field>` is a container for form controls.
It renders a grid layout for its children, usually an icon, the main content and an action.

| Prop                             | Type                         | Description                               |
|----------------------------------|------------------------------|-------------------------------------------|
| [**as**](#as)                    | `DynamicType`                | Tag or component to render (default: `'div'`) |
| **children**                     | `JSX.Element`                | Content of the field                      |
| **class**                        | `ObservableProp<string>`     | Additional CSS class(es) of the root      |

In addition to the props listed above, `<Field>` accepts the native attributes of the rendered element. Pass `as={Flex}` to apply [\<Flex>](/ui/flex) layout props such as `gap`, `padding`, `align` and `justify`.

## Basic usage
---

By default `<Field>` renders a `<div>` with the field layout.
Its content is passed as children:

```tsx
//! View
//> basic
//! Code
import { rundom, Field } from 'rundom'

rundom(<Field>Field content</Field>)
```

## Before and after
---

The field layout places side content and the main content on one line.
Pass an icon before the content and an action after it, and let the main content grow with `flex`:

```tsx
//! View
//> beforeAfter
//! Code
import { rundom, CopyIcon, Field, Flex, SearchIcon } from 'rundom'

rundom(
  <Flex vertical gap={8}>
    <Field>
      <SearchIcon />
      Components
    </Field>
    <Field>
      rundom
      <Flex flex />
      <CopyIcon />
    </Field>
  </Flex>
)
```

## Flex props
---

`<Field>` renders a plain element. Use `as={Flex}` to set the spacing inside the field, or change the rendered element with `as`:

```tsx
//! View
//> flexProps
//! Code
import { rundom, CopyIcon, Field, Flex, SearchIcon } from 'rundom'

rundom(
  <Flex vertical gap={8}>
    <Field as={Flex} gap={8} padding={8}>
      <SearchIcon />
      <Flex flex>Spaced content</Flex>
      <CopyIcon />
    </Field>
    <Field as={Flex} gap={8} padding={8}>
      <span>Label-like field</span>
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

- Learn about [\<Input>](/ui/input) and [\<Textarea>](/ui/textarea) for editable values
- Explore [\<Flex>](/ui/flex) for the layout props of the field
- Read about [\<Button>](/ui/button) for side actions
- Review [State Management](/state-management) for fine-grained reactivity
