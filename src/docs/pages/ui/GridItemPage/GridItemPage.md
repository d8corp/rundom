# GridItem

The `<GridItem>` component is an element of a [\<Grid>](/ui/grid) that places itself in grid cells with inline styles.
Use it for explicit placement, spans, named areas, and alignment inside a cell without inline styles on a separate element.

**Extends: [\<Dynamic>](/dynamic)**

| Prop | Type | Description |
|------|------|-------------|
| [**alignSelf**](#align-self) | `ObservableProp<GridAlignSelf \| undefined>` | Sets block-axis alignment inside the cell via [align-self](https://developer.mozilla.org/en-US/docs/Web/CSS/align-self) |
| [**area**](#area) | `ObservableProp<string \| undefined>` | Sets a named area via [grid-area](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-area) |
| [**column**](#column) | `ObservableProp<GridPlacement \| undefined>` | Sets column placement via [grid-column](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-column) |
| [**columnSpan**](#column-span) | `ObservableProp<number \| undefined>` | Spans the item across columns |
| [**justifySelf**](#justify-self) | `ObservableProp<GridJustifySelf \| undefined>` | Sets inline-axis alignment inside the cell via [justify-self](https://developer.mozilla.org/en-US/docs/Web/CSS/justify-self) |
| [**order**](#order) | `ObservableProp<number \| undefined>` | Sets the item order via [order](https://developer.mozilla.org/en-US/docs/Web/CSS/order) |
| [**row**](#row) | `ObservableProp<GridPlacement \| undefined>` | Sets row placement via [grid-row](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-row) |
| [**rowSpan**](#row-span) | `ObservableProp<number \| undefined>` | Spans the item across rows |
| EXTEND                        |                                                                                                        |                                                                                                                    |
| [**as**](#as) | `DynamicType` | HTML tag or component to render as the root element (default: `'div'`) |

In addition to the props listed above, `<GridItem>` accepts all standard attributes of the rendered element such as `class`, `style`, `id`, `title`, and event handlers.

## Base
---

By default `<GridItem>` renders a `<div>` and takes its place in the grid like any other child:

```:base View
Unknown example: base
```
```tsx Code
import { rundom, Grid, GridItem } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={3} gap={8} padding={4} style={parent}>
    <GridItem style={child}>1</GridItem>
    <GridItem style={child}>2</GridItem>
    <GridItem style={child}>3</GridItem>
  </Grid>
)
```

## Align Self
---

`alignSelf` aligns the item inside its cell along the block axis. It overrides `alignItems` of the [\<Grid>](/ui/grid):

```:align-self View
Unknown example: align-self
```
```tsx Code
import { rundom, Grid, GridItem } from 'rundom'

const parent = { border: '1px dashed #999', height: '96px' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={3} gap={8} padding={4} style={parent}>
    <GridItem alignSelf='start' style={child}>start</GridItem>
    <GridItem alignSelf='center' style={child}>center</GridItem>
    <GridItem alignSelf='end' style={child}>end</GridItem>
  </Grid>
)
```

## Area
---

`area` places the item into a named area declared by `areas` of the [\<Grid>](/ui/grid):

```:area View
Unknown example: area
```
```tsx Code
import { rundom, Grid, GridItem } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={3} areas={['header header header', 'nav main main']} gap={4} padding={4} style={parent}>
    <GridItem area='header' style={child}>header</GridItem>
    <GridItem area='nav' style={child}>nav</GridItem>
    <GridItem area='main' style={child}>main</GridItem>
  </Grid>
)
```

## Column
---

`column` places the item in columns. A number is a line number, a string is used as CSS as is, and a `[start, end]` tuple sets both lines:

```:column View
Unknown example: column
```
```tsx Code
import { rundom, Grid, GridItem } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={3} gap={8} padding={4} style={parent}>
    <GridItem column={1} style={child}>1</GridItem>
    <GridItem column={[2, 4]} style={child}>2 / 4</GridItem>
  </Grid>
)
```

## Column Span
---

`columnSpan` sets the number of columns the item spans. It applies when `column` is a number or not set; with a number, the item starts at that line:

```:column-span View
Unknown example: column-span
```
```tsx Code
import { rundom, Grid, GridItem } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={4} gap={8} padding={4} style={parent}>
    <GridItem columnSpan={2} style={child}>span 2</GridItem>
    <GridItem column={2} columnSpan={3} style={child}>2 / span 3</GridItem>
  </Grid>
)
```

## Justify Self
---

`justifySelf` aligns the item inside its cell along the inline axis. It overrides `justifyItems` of the [\<Grid>](/ui/grid):

```:justify-self View
Unknown example: justify-self
```
```tsx Code
import { rundom, Grid, GridItem } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={3} gap={8} padding={4} style={parent}>
    {(['start', 'center', 'end'] as const).map(value => (
      <GridItem justifySelf={value} style={child}>{value}</GridItem>
    ))}
  </Grid>
)
```

## Order
---

`order` changes the order in which items are laid out without changing their source order:

```:order View
Unknown example: order
```
```tsx Code
import { rundom, Grid, GridItem } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={3} gap={8} padding={4} style={parent}>
    <GridItem order={3} style={child}>3</GridItem>
    <GridItem order={1} style={child}>1</GridItem>
    <GridItem order={2} style={child}>2</GridItem>
  </Grid>
)
```

## Row
---

`row` works like [column](#column), but for rows:

```:row View
Unknown example: row
```
```tsx Code
import { rundom, Grid, GridItem } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={2} rows={3} gap={8} padding={4} style={parent}>
    <GridItem row={1} style={child}>row 1</GridItem>
    <GridItem row={[2, 4]} style={child}>rows 2–3</GridItem>
  </Grid>
)
```

## Row Span
---

`rowSpan` works like [columnSpan](#column-span), but for rows:

```:row-span View
Unknown example: row-span
```
```tsx Code
import { rundom, Grid, GridItem } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={2} rows={3} gap={8} padding={4} style={parent}>
    <GridItem rowSpan={2} style={child}>span 2</GridItem>
    <GridItem row={2} rowSpan={2} style={child}>2 / span 2</GridItem>
  </Grid>
)
```

## As
---

By default `<GridItem>` renders a `<div>`. The `as` prop picks any HTML tag or component, and `<GridItem>` accepts its attributes. Pass `as={Link}` to render a [\<Link>](/ui/link).

```:as View
Unknown example: as
```
```tsx Code
import { rundom, Grid, GridItem, Link } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={2} gap={8} padding={4} style={parent}>
    <GridItem as='button' style={child}>button</GridItem>
    <GridItem as={Link} href='#as' style={child}>Link</GridItem>
  </Grid>
)
```

## Theme
---

`<GridItem>` has no default styles: placement and alignment props are applied as inline styles.

### Replacing the component

Set `RD_UI_GRID_ITEM` to a module alias, and `<GridItem>` will be taken from the `GridItem` export of that module:

```tsx .env
RD_UI_GRID_ITEM='@theme/grid-item'
```
```tsx theme/grid-item.tsx
import { GridItemComponent, GridItemProps } from 'rundom'

export function GridItem (props: GridItemProps) {
  return <GridItemComponent {...props} data-testid='grid-item' />
}
```

## What's Next?
---

- Learn about [\<Grid>](/ui/grid) for the grid container
- Learn about [\<Flex>](/ui/flex) for one-dimensional layouts
- Learn about [\<Box>](/ui/box) for surface styling
