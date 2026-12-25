# Card

The `<Card>` component is a surface with rounded corners that groups related content.
It is only the surface, so its content is assembled from separate parts and a card can contain only the parts it needs:

- `<Header>` renders an optional header above the body.
- `<Preview>` renders the dotted preview area.
- `<Body>` wraps the card body.
- `<CardTitle>` and `<Description>` set the body typography.

| Prop            | Type                               | Description                                                                                            |
|-----------------|------------------------------------|--------------------------------------------------------------------------------------------------------|
| [**as**](#as)   | `HTMLElementTagName \| Component \| Slot` | Tag name or component to render, e.g. `'div'`, `'a'` or `'button'` (default: `'div'`)          |
| [**children**](#children) | `JSX.Element`           | Content to render inside the card                                                                      |
| **class**       | `ObservableProp<string>`           | Additional CSS class(es) of the card                                                                   |
| [**clickable**](#clickable) | `ObservableProp<boolean>` | Adds the pointer cursor, hover lift and focus ring. Defaults to `Boolean(onclick)`    |
| [**height**](#width-and-height) | `ObservableProp<string \| number>` | Height of the card. Numbers are converted to pixels                                          |
| [**onclick**](#clickable) | `(event: MouseEvent) => void` | Click handler; makes the card clickable by default                                           |
| [**size**](#size) | `ObservableProp<'s' \| 'm' \| 'l'>` | Sets the corner radius and the spacing of the card parts. Available: `'s'`, `'m'` (default), `'l'` |
| **style**       | `HTMLStyleProp`                    | Inline styles to apply to the card                                                                     |
| [**width**](#width-and-height) | `ObservableProp<string \| number>` | Width of the card. Numbers are converted to pixels                                            |

In addition to the props listed above, `<Card>` accepts the native attributes of the rendered element. The card stacks its content in a column, so `<Card>` itself takes no layout props; wrap the content in [\<Flex>](/ui/flex) when it needs a different arrangement.

`<Header>`, `<Preview>`, `<Body>` and `<CardTitle>` render plain elements and accept the native attributes of the element chosen with `as`. Pass `as={Flex}` when a part needs [\<Flex>](/ui/flex) props.
`<Description>` accepts all [\<Text>](/ui/text) props.

## Children
---

`<Card>` renders its children directly.
Use it for simple content, or compose the card from `<Preview>` and `<Body>` when you need the preview area and a padded body:

```tsx
//! View
//> basic
//! Code
import { rundom, Card } from 'rundom'

rundom(
  <Card>
    Card content goes here.
  </Card>
)
```

## Body
---

`<Body>` wraps the card body and applies the themed padding and gap.
It renders a plain element; pass `as={Flex}` when you need Flex layout props such as `vertical`:

```tsx
//! View
//> body
//! Code
import { rundom, Body, Card } from 'rundom'

rundom(
  <Card>
    <Body>
      Card content goes here.
    </Body>
  </Card>
)
```

## Preview
---

Add `<Preview>` above the body to render the dotted preview area.
It accepts any content and native element attributes; pass `as={Flex}` for layout props:

```tsx
//! View
//> preview
//! Code
import {
  rundom,
  Body,
  Card,
  CardTitle,
  Description,
  Flex,
  Preview,
  SearchIcon,
} from 'rundom'

rundom(
  <Card width={220}>
    <Preview>
      <SearchIcon size={24} />
    </Preview>
    <Body as={Flex} vertical>
      <CardTitle>Search</CardTitle>
      <Description>Find anything in the documentation.</Description>
    </Body>
  </Card>
)
```

## Header
---

Add `<Header>` above the body to render a semantic `<header>` with the themed header styles.
It renders a plain element; pass `as={Flex}` for layout props:

```tsx
//! View
//> header
//! Code
import { rundom, Body, Card, Description, Flex, Header } from 'rundom'

rundom(
  <Card width={260}>
    <Header>
      Card header
    </Header>
    <Body as={Flex} vertical>
      <Description>Card content goes here.</Description>
    </Body>
  </Card>
)
```

## Size
---

The `size` prop changes the corner radius and the spacing inside the card parts:

```tsx
//! View
//> size
//! Code
import {
  rundom,
  Body,
  Card,
  CardTitle,
  CopyIcon,
  Flex,
  Preview,
  SearchIcon,
  SunIcon,
} from 'rundom'

rundom(
  <Flex gap={16} align='center' wrap>
    <Card size='s' width={180}>
      <Preview>
        <SunIcon size={20} />
      </Preview>
      <Body>
        <CardTitle>Small</CardTitle>
      </Body>
    </Card>
    <Card size='m' width={220}>
      <Preview>
        <CopyIcon size={24} />
      </Preview>
      <Body>
        <CardTitle>Medium</CardTitle>
      </Body>
    </Card>
    <Card size='l' width={260}>
      <Preview>
        <SearchIcon size={28} />
      </Preview>
      <Body>
        <CardTitle>Large</CardTitle>
      </Body>
    </Card>
  </Flex>
)
```

## Width and Height
---

`width` and `height` accept numbers or CSS strings.
Numbers are converted to pixels, while strings are used as-is:

```tsx
//! View
//> width
//! Code
import { rundom, Body, Card } from 'rundom'

rundom(
  <Card width={120} height={120}>
    <Body>
      Card content goes here.
    </Body>
  </Card>
)
```

## As
---

Use the `as` prop to render a navigable or clickable card.
With `href` and a link component, the card works like [\<Link>](/ui/link) and internal paths use client-side navigation.
Add `clickable` to get the clickable style:

```tsx
//! View
//> link
//! Code
import {
  rundom,
  Body,
  Card,
  CardTitle,
  Description,
  Flex,
  Link,
  Preview,
  SearchIcon,
} from 'rundom'

rundom(
  <Card as={Link} href='/ui/components' width={220} clickable>
    <Preview>
      <SearchIcon size={24} />
    </Preview>
    <Body as={Flex} vertical>
      <CardTitle>Components</CardTitle>
      <Description>Browse all components from a single page.</Description>
    </Body>
  </Card>
)
```

## Clickable
---

A clickable card gets the clickable style: the pointer cursor, the hover lift and the focus ring.
`clickable` defaults to `Boolean(onclick)`, so an `onclick` handler is enough. Pass `clickable={false}` to turn the style off:

```tsx
//! View
//> clickable
//! Code
import { rundom, Card, Body, CardTitle, Description, Flex, message } from 'rundom'

rundom(
  <Card width={220} clickable onclick={() => message('Card clicked')}>
    <Body as={Flex} vertical>
      <CardTitle>Clickable card</CardTitle>
      <Description>Card with the clickable style.</Description>
    </Body>
  </Card>
)
```

## Theme
---

The default styles of `<Card>` and its parts come from the theme and are configured with environment variables:

| Variable                        | Description                                          |
|---------------------------------|------------------------------------------------------|
| `RD_THEME_CARD`                 | CSS of the card that is added to the page            |
| `RD_THEME_CARD__ROOT`           | Class name(s) of the card, always applied            |
| `RD_THEME_CARD__S`              | Class name(s) applied when `size` is `'s'`           |
| `RD_THEME_CARD__M`              | Class name(s) applied when `size` is `'m'`           |
| `RD_THEME_CARD__L`              | Class name(s) applied when `size` is `'l'`           |
| `RD_THEME_CARD__CLICKABLE`      | Class name(s) applied while the card is clickable    |
| `RD_THEME_CARD_HEADER`          | CSS of the header that is added to the page          |
| `RD_THEME_CARD_HEADER__ROOT`    | Class name(s) of the header, always applied          |
| `RD_THEME_CARD_PREVIEW`         | CSS of the preview area that is added to the page    |
| `RD_THEME_CARD_PREVIEW__ROOT`   | Class name(s) of the preview area, always applied    |
| `RD_THEME_CARD_BODY`            | CSS of the body that is added to the page            |
| `RD_THEME_CARD_BODY__ROOT`      | Class name(s) of the body, always applied            |
| `RD_THEME_CARD_TITLE`           | CSS of the card title that is added to the page      |
| `RD_THEME_CARD_TITLE__ROOT`     | Class name(s) of the card title, always applied      |

### Replacing the component

Set `RD_UI_CARD` to a module alias, and `<Card>` will be taken from the `Card` export of that module:

```tsx
//! .env
RD_UI_CARD='@theme/card'
//! theme/card.tsx
import { CardComponent, CardProps } from 'rundom'

export function Card (props: CardProps) {
  return <CardComponent {...props} data-testid='card' />
}
```

## What's Next?
---

- Explore the [\<Flex>](/ui/flex) component for layout inside and around cards
- Use [\<Text>](/ui/text) to style text content
- Add [\<Button>](/ui/button) for actions inside a card
- Discover available [\<Icons>](/ui/icons) for preview illustrations
