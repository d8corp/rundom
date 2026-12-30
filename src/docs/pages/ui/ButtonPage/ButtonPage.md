# Button

The `<Button>` component is an interactive clickable element.
It offers color themes, sizes, shapes, fine-grained reactivity, and built-in management of asynchronous loading.

**Extends: [\<Box>](/ui/box)**

| Prop                          | Type                                                                                                   | Description                                                                                                        |
|-------------------------------|--------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------|
| [**as**](#as-property)        | `HTMLElementTagName \| Component \| Slot`                                                       | Tag name or component to render, e.g. `'button'` or `<Link>` (default: `'button'`)                                 |
| [**disabled**](#disabled)     | `ObservableProp<boolean>`                                                                              | Disables user interactions and applies the disabled style (default: `false`)                                       |
| [**loading**](#loading)       | `ObservableProp<boolean>`                                                                              | Shows the loading spinner (default: `false`)                                                                       |
| EXTEND                        |                                                                                                        |                                                                                                                    |
| [**circle**](#square-and-circle) | `ObservableProp<boolean>`                                                                           | Gives the button fully rounded edges: a circle with `square`, a pill otherwise (default: `false`)                  |
| [**color**](#color)           | `'primary'` \| `'accent'` \| `'neutral'` \| `'info'` \| `'success'` \| `'warning'` \| `'danger'` | Color theme that reflects the purpose of the action, e.g. `'danger'` for destructive ones (default: `'primary'`) |
| [**size**](#size)             | `ObservableProp<'s' \| 'm' \| 'l'>`                                                              | Size of the button (default: `'m'`)                                                                                |
| [**square**](#square-and-circle) | `ObservableProp<boolean \| 'left' \| 'right'>`                                                   | Removes the extra horizontal padding, or only on the `'left'`/`'right'` side (default: `false`)                    |
| EVENTS                        |                                                                                                        |                                                                                                                    |
| [**onclick**](#onclick)       | `(e: MouseEvent) => void \| Promise<void>`                                                      | Click handler. May be asynchronous                                                                                 |

## onclick
---

Pass a function to `onclick` to handle clicks:

```:onclick View
Unknown example: onclick
```
```tsx Code
import { rundom, Button, message } from 'rundom'

rundom(
  <Button onclick={() => message('Clicked!')}>
    Click Me
  </Button>
)
```

### Async handling

The handler can return a `Promise`, so you can use `async` functions directly:

```:onclickAsync View
Unknown example: onclickAsync
```
```tsx Code
import { rundom, Button } from 'rundom'

const handleSave = async () => {
  // Simulating an async operation
  await new Promise(resolve => setTimeout(resolve, 5000))
}

rundom(
  <Button onclick={handleSave}>
    Save Changes
  </Button>
)
```

### Loading state

If `loading` is a `Slot` and `onclick` returns a `Promise`, `<Button>` turns `loading` on while the promise is pending and resets it when the promise settles:

```:onclickLoading View
Unknown example: onclickLoading
```
```tsx Code
import { rundom, Button } from 'rundom'
import { Slot } from 'rune-hub'

const loading = new Slot(() => false)

const handleSave = async () => {
  // Simulating an async operation
  await new Promise(resolve => setTimeout(resolve, 1500))
}

rundom(
  <div>
    <Button loading={loading} onclick={handleSave}>
      Save Changes
    </Button>
    {() => loading.value ? ' Saving...' : ''}
  </div>
)
```

## color
---

The `color` prop describes the purpose of the action.
The exact colors and effects depend on the active theme, so choose a value by meaning rather than by appearance:

- `'primary'` (default): the main action in a view, e.g. "Save" or "Continue".
- `'accent'`: a promoted action that should stand out even more than the primary one, e.g. a call to action like "Get Started".
- `'neutral'`: a regular action that doesn't need special emphasis, e.g. "Cancel" or "Back".
- `'info'`: an action that provides additional information or a hint.
- `'success'`: an action that confirms or completes something, e.g. "Approve" or "Done".
- `'warning'`: an action that requires caution but is not destructive, e.g. "Reset filters".
- `'danger'`: a destructive or irreversible action, e.g. "Delete" or "Remove account".

Use the `disabled` prop to make an action unavailable.

```:color View
Unknown example: color
```
```tsx Code
import { rundom, Button, Flex } from 'rundom'

rundom(
  <Flex gap={8} wrap>
    <Button color="primary">Primary</Button>
    <Button color="accent">Accent</Button>
    <Button color='neutral'>Neutral</Button>
    <Button color="info">Info</Button>
    <Button color="success">Success</Button>
    <Button color="warning">Warning</Button>
    <Button color="danger">Danger</Button>
  </Flex>
)
```

## size
---

The `size` prop sets the dimensions, font size, and padding of the button:

- `'s'`: compact button, useful for toolbars and dense layouts.
- `'m'` (default): standard button.
- `'l'`: large, prominent button.

```:size View
Unknown example: size
```
```tsx Code
import { rundom, Button, Flex } from 'rundom'

rundom(
  <Flex gap={8} align="center">
    <Button size="l">Large</Button>
    <Button size="m">Medium</Button>
    <Button size="s">Small</Button>
  </Flex>
)
```

## loading
---

The `loading` prop renders a spinner inside the button.
To control it manually, pass any reactive `Slot` or getter function:

```:loading View
Unknown example: loading
```
```tsx Code
import { rundom, Button, Flex } from 'rundom'
import { Slot } from 'rune-hub'

const isLoading = new Slot(() => false)
const toggle = () => isLoading.set(!isLoading.raw)

rundom(
  <Flex gap={8} align="center">
    <Button loading={isLoading}>
      Processing...
    </Button>
    <Button onclick={toggle}>
      Toggle Spinner
    </Button>
  </Flex>
)
```

## square and circle
---

Use `square` and `circle` to change the shape of the button:

- `square`: removes the extra horizontal padding. Use it when another box or container is inside, so the top and side paddings are equal.
- `circle`: fully rounded edges. Combined with `square` it makes a circle, on its own it makes a pill.

```:squareCircle View
Unknown example: squareCircle
```
```tsx Code
import { rundom, Button, Flex, SearchIcon } from 'rundom'

rundom(
  <Flex gap={8} align='center'>
    <Button>
      <SearchIcon />
    </Button>
    <Button color='accent'>
      Pill Button
    </Button>
    <Button circle>
      <SearchIcon />
    </Button>
    <Button circle>
      <SearchIcon />
      Square left
    </Button>
  </Flex>
)
```

## As property
---

Use the `as` prop to change the rendered HTML tag.
With `as={Link}`, `<Button>` works like the [\<Link>](/ui/link) component: the link props, such as `href`, come from the rendered component, and internal links use client-side navigation.

```:asProperty View
Unknown example: asProperty
```
```tsx Code
import { rundom, Button, Flex, Link } from 'rundom'

rundom(
  <Flex gap={8}>
    <Button as={Link} href="/quick-start" color="accent">
      Get Started
    </Button>
    <Button as={Link} href="https://github.com/d8corp/rundom">
      GitHub
    </Button>
  </Flex>
)
```

## disabled
---

The `disabled` prop blocks user interactions and applies the disabled style.
It is reactive, so you can switch it at any time:

```:disabled View
Unknown example: disabled
```
```tsx Code
import { rundom, Button, Flex } from 'rundom'
import { Slot } from 'rune-hub'

const isDisabled = new Slot(() => true)
const toggle = () => isDisabled.set(!isDisabled.raw)
const handleAlert = () => alert('Clicked!')

rundom(
  <Flex gap={8} align="center">
    <Button disabled={isDisabled} onclick={handleAlert}>
      Disabled Action
    </Button>
    <Button onclick={toggle}>
      Toggle Disabled
    </Button>
  </Flex>
)
```

## Inherited from Box
---

`<Button>` inherits from the [\<Box>](/ui/box) component, so all Box properties are available on Button.
This means you can use `color`, `view`, `level`, `size`, `square`, `circle` and `interact` directly on the button.
The example uses [\<Flex>](/ui/flex) to arrange an icon and a text inside the button:

```:flexProps View
Unknown example: flexProps
```
```tsx Code
import { rundom, Button, SearchIcon, Flex, Text } from 'rundom'

rundom(
  <Flex gap={8} wrap>
    <Button>
      Flex button
    </Button>
    <Button>
      <Flex vertical align='center'>
        <SearchIcon size={14} />
        <Text box='trim-both' size='xxs'>
          Vertical
        </Text>
      </Flex>
    </Button>
  </Flex>
)
```

`<Button>` takes no layout props, so put a [\<Flex>](/ui/flex) inside when the content needs a different arrangement.

## Theme
---

The default styles of `<Button>` come from the theme and are configured with environment variables, similar to tokens.
The theme sets them at build time, so you don't need to change the component.
The `class` prop overrides them for a particular button.

`<Button>` is a [\<Box>](/ui/box), so the colors, views, levels, sizes and shapes come from the [Box theme variables](/ui/box#theme).
The button theme adds only its own behavior:

| Variable                        | Description                                                    |
|---------------------------------|----------------------------------------------------------------|
| `RD_THEME_BUTTON`               | CSS of the component that is added to the page                 |
| `RD_THEME_BUTTON__ROOT`         | Class name(s) of the button itself, always applied             |
| `RD_THEME_BUTTON__DISABLED`     | Applied when the button is disabled                            |
| `RD_THEME_BUTTON__LOADING`      | Applied while `loading` is `true`                              |
| `RD_THEME_BUTTON__SPIN`         | Class name(s) of the loading spinner                           |

Each variable is optional. Set only the ones you need, for example, a base class for all buttons and a class for the loading state:

```bash .env
RD_THEME_BUTTON='.my-button{cursor:pointer}.my-button-loading{opacity:.6}'
RD_THEME_BUTTON__ROOT=my-button
RD_THEME_BUTTON__LOADING=my-button-loading
```

### Replacing the component

Set `RD_UI_BUTTON` to a module alias, and `<Button>` will be taken from the `Button` export of that module.
It is handy for testing, for example, to add `data-testid` to every button:

```tsx .env
RD_UI_BUTTON='@theme/button'
```
```tsx theme/button.tsx
import { ButtonComponent, ButtonProps } from 'rundom'

export function Button (props: ButtonProps) {
  return <ButtonComponent {...props} data-testid="button" />
}
```

## What's Next?
---

- Explore the [\<Link>](/ui/link) component for anchor navigation
- Learn about [\<Flex>](/ui/flex) for arranging layout components
- Discover available [\<Icons>](/ui/icons) for button iconography
- Review [State Management](/state-management) for fine-grained reactivity
