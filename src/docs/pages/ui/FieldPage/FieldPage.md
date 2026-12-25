# Field

`<Field>` is a container for form controls.
It is built on [\<Flex>](/ui/flex) and renders a grid layout for its children, usually an icon, the main content and an action.

**Extends: [\<Flex>](/ui/flex)**

| Prop                             | Type                         | Description                               |
|----------------------------------|------------------------------|-------------------------------------------|
| **children**                     | `JSX.Element`                | Content of the field                      |
| **class**                        | `ObservableProp<string>`     | Additional CSS class(es) of the root      |
| **element**                      | `keyof HTMLElementTagNameMap` | Tag name to render (default: `'div'`)    |

In addition to the props listed above, `<Field>` accepts all [\<Flex>](/ui/flex) props such as `gap`, `padding`, `align` and `justify`, plus the native attributes of the rendered element.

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

`<Field>` accepts the [\<Flex>](/ui/flex) props, so you can set the spacing inside the field and change the rendered element:

```tsx
//! View
//> flexProps
//! Code
import { rundom, CopyIcon, Field, Flex, SearchIcon } from 'rundom'

rundom(
  <Flex vertical gap={8}>
    <Field gap={8} padding={8}>
      <SearchIcon />
      <Flex flex>Spaced content</Flex>
      <CopyIcon />
    </Field>
    <Field element='label' gap={8} padding={8}>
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
