# Grid

The `<Grid>` component is a layout primitive that renders a grid container.
It supports columns, rows, named areas, flow, alignment, padding, and more.
Use [\<GridItem>](/ui/grid-item) to place items in cells explicitly.

**Extends: [\<Dynamic>](/dynamic)**

| Prop | Type | Description |
|------|------|-------------|
| [**alignContent**](#align-content) | `ObservableProp<FlexJustify \| undefined>` | Distributes rows via [align-content](https://developer.mozilla.org/en-US/docs/Web/CSS/align-content) |
| [**alignItems**](#align-items) | `ObservableProp<FlexAlign \| undefined>` | Sets block-axis alignment of items via [align-items](https://developer.mozilla.org/en-US/docs/Web/CSS/align-items) |
| [**areas**](#areas) | `ObservableProp<string[] \| undefined>` | Sets named areas via [grid-template-areas](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-areas), one string per row |
| [**autoColumns**](#autocolumns) | `ObservableProp<GridTrack \| undefined>` | Sets the width of implicit columns. A number is in pixels |
| [**autoRows**](#autorows) | `ObservableProp<GridTrack \| undefined>` | Sets the height of implicit rows. A number is in pixels |
| [**columns**](#columns) | `ObservableProp<GridTemplate \| undefined>` | A number is a count of equal columns, an array is a list of widths |
| [**dense**](#dense) | `ObservableProp<boolean \| undefined>` | Fills holes with the following smaller items |
| [**flex**](#flex-property) | `ObservableProp<number \| boolean \| undefined>` | Sets `flex` on the container. `true` becomes `1` |
| [**flow**](#flow) | `ObservableProp<GridFlow>` | Fills items row by row (`'row'`, default) or column by column (`'column'`) |
| [**gap**](#gap) | `ObservableProp<FlexGap \| undefined>` | Sets `gap`. A number means a single value, an array is `row` and `column` |
| [**inline**](#inline) | `ObservableProp<boolean \| undefined>` | Uses `display: inline-grid` when `true` |
| [**justifyContent**](#justify-content) | `ObservableProp<FlexJustify \| undefined>` | Distributes columns via [justify-content](https://developer.mozilla.org/en-US/docs/Web/CSS/justify-content) |
| [**justifyItems**](#justify-items) | `ObservableProp<GridJustifyItems \| undefined>` | Sets inline-axis alignment of items via [justify-items](https://developer.mozilla.org/en-US/docs/Web/CSS/justify-items) |
| [**padding**](#padding) | `ObservableProp<FlexPadding \| undefined>` | Sets `padding` in pixels |
| [**rows**](#rows) | `ObservableProp<GridTemplate \| undefined>` | A number is a count of equal rows, an array is a list of heights |
| EXTEND                        |                                                                                                        |                                                                                                                    |
| [**as**](#as) | `DynamicType` | HTML tag or component to render as the root element (default: `'div'`) |

In addition to the props listed above, `<Grid>` accepts all standard attributes of the rendered element such as `class`, `style`, `id`, `title`, and event handlers.

## Base
---

By default items fill the grid row by row:

```:base View
Unknown example: base
```
```tsx Code
import { rundom, Grid } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid gap={8} padding={4} style={parent}>
    <div style={child}>1</div>
    <div style={child}>2</div>
    <div style={child}>3</div>
  </Grid>
)
```

## Columns
---

A number creates that many equal columns. Long content does not stretch them.

```:columns View
Unknown example: columns
```
```tsx Code
import { rundom, Grid } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={3} gap={8} padding={4} style={parent}>
    <div style={child}>1</div>
    <div style={child}>2</div>
    <div style={child}>3</div>
    <div style={child}>4</div>
    <div style={child}>5</div>
    <div style={child}>6</div>
  </Grid>
)
```

An array lists the width of each column: numbers are in pixels, strings are used as is.
A string is passed as a CSS track list. Any element can be a child, including [\<Flex>](/ui/flex):

```:track-list View
Unknown example: track-list
```
```tsx Code
import { rundom, Grid, Flex } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={[64, '1fr', '2fr']} gap={8} padding={4} style={parent}>
    <Flex justify='center' style={child}>64</Flex>
    <Flex justify='center' style={child}>1fr</Flex>
    <Flex justify='center' style={child}>2fr</Flex>
  </Grid>
)
```

## Rows
---

The `rows` prop works like [columns](#columns), but for rows:

```:rows View
Unknown example: rows
```
```tsx Code
import { rundom, Grid } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={2} rows={[32, 64]} gap={8} padding={4} style={parent}>
    <div style={child}>32</div>
    <div style={child}>32</div>
    <div style={child}>64</div>
    <div style={child}>64</div>
  </Grid>
)
```

## Flow
---

By default `flow` is `'row'`, so items fill each row from left to right.
Set `flow='column'` to fill columns from top to bottom:

```:flow View
Unknown example: flow
```
```tsx Code
import { rundom, Grid } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={3} rows={2} flow='column' gap={8} padding={4} style={parent}>
    <div style={child}>1</div>
    <div style={child}>2</div>
    <div style={child}>3</div>
    <div style={child}>4</div>
    <div style={child}>5</div>
    <div style={child}>6</div>
  </Grid>
)
```

## Areas
---

The `areas` prop sets named areas via [grid-template-areas](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-areas).
Each string is a row of area names; place an item in an area with the `grid-area` style:

```:areas View
Unknown example: areas
```
```tsx Code
import { rundom, Grid } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid
    columns={3}
    areas={['header header header', 'nav main main']}
    gap={4}
    padding={4}
    style={parent}
  >
    <div style={{ ...child, 'grid-area': 'header' }}>header</div>
    <div style={{ ...child, 'grid-area': 'nav' }}>nav</div>
    <div style={{ ...child, 'grid-area': 'main' }}>main</div>
  </Grid>
)
```

## Padding
---

The `padding` prop sets the container padding in pixels. It accepts a number or an array with 1–4 values (like CSS shorthand):

```:padding View
Unknown example: padding
```
```tsx Code
import { rundom, Grid } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={2} gap={8} alignItems='center'>
    <Grid padding={16} style={parent}>
      <div style={child}>16</div>
    </Grid>
    <Grid padding={[16, 32]} style={parent}>
      <div style={child}>[16, 32]</div>
    </Grid>
    <Grid padding={[8, 16, 32]} style={parent}>
      <div style={child}>[8, 16, 32]</div>
    </Grid>
    <Grid padding={[0, 8, 16, 32]} style={parent}>
      <div style={child}>[0, 8, 16, 32]</div>
    </Grid>
  </Grid>
)
```

## Gap
---

The `gap` prop sets the space between cells: a number for both directions or a `[row, column]` array:

```:gap View
Unknown example: gap
```
```tsx Code
import { rundom, Grid } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={3} gap={[16, 32]} padding={4} style={parent}>
    <div style={child}>1</div>
    <div style={child}>2</div>
    <div style={child}>3</div>
    <div style={child}>4</div>
    <div style={child}>5</div>
    <div style={child}>6</div>
  </Grid>
)
```

## Align Items
---

The `alignItems` prop aligns items inside their cells along the block axis via [align-items](https://developer.mozilla.org/en-US/docs/Web/CSS/align-items):

```:align-items View
Unknown example: align-items
```
```tsx Code
import { rundom, Grid } from 'rundom'

const parent = { border: '1px dashed #999', height: '64px' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={2} gap={8}>
    {(['start', 'center', 'end', 'stretch'] as const).map(value => (
      <Grid alignItems={value} padding={4} style={parent}>
        <div style={child}>{value}</div>
      </Grid>
    ))}
  </Grid>
)
```

## Align Content
---

The `alignContent` prop distributes rows when the container is taller than they are, via [align-content](https://developer.mozilla.org/en-US/docs/Web/CSS/align-content):

```:align-content View
Unknown example: align-content
```
```tsx Code
import { rundom, Grid } from 'rundom'

const parent = { border: '1px dashed #999', height: '120px' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={2} gap={8}>
    {(['start', 'center', 'end', 'space-between'] as const).map(value => (
      <Grid alignContent={value} gap={4} padding={4} style={parent}>
        <div style={child}>{value}</div>
        <div style={child}>{value}</div>
      </Grid>
    ))}
  </Grid>
)
```

## Justify Content
---

The `justifyContent` prop distributes columns when they are narrower than the container, via [justify-content](https://developer.mozilla.org/en-US/docs/Web/CSS/justify-content):

```:justify-content View
Unknown example: justify-content
```
```tsx Code
import { rundom, Grid } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={2} gap={8}>
    {(['start', 'center', 'end', 'space-between'] as const).map(value => (
      <Grid columns={[40, 40]} justifyContent={value} gap={4} padding={4} style={parent}>
        <div style={child}>1</div>
        <div style={child}>2</div>
      </Grid>
    ))}
  </Grid>
)
```

## Justify Items
---

The `justifyItems` prop aligns items inside their cells along the inline axis via [justify-items](https://developer.mozilla.org/en-US/docs/Web/CSS/justify-items):

```:justify-items View
Unknown example: justify-items
```
```tsx Code
import { rundom, Grid } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={2} gap={8}>
    {(['start', 'center', 'end', 'stretch'] as const).map(value => (
      <Grid justifyItems={value} padding={4} style={parent}>
        <div style={child}>{value}</div>
      </Grid>
    ))}
  </Grid>
)
```

## AutoColumns
---

The `autoColumns` prop sets the width of columns that are created on demand, for example with [column flow](#flow):

```:auto-columns View
Unknown example: auto-columns
```
```tsx Code
import { rundom, Grid } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid flow='column' rows={2} autoColumns={48} gap={8} padding={4} style={parent}>
    <div style={child}>1</div>
    <div style={child}>2</div>
    <div style={child}>3</div>
    <div style={child}>4</div>
    <div style={child}>5</div>
  </Grid>
)
```

## AutoRows
---

The `autoRows` prop sets the height of rows that are created on demand:

```:auto-rows View
Unknown example: auto-rows
```
```tsx Code
import { rundom, Grid } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Grid columns={3} autoRows={48} gap={8} padding={4} style={parent}>
    <div style={child}>1</div>
    <div style={child}>2</div>
    <div style={child}>3</div>
    <div style={child}>4</div>
    <div style={child}>5</div>
  </Grid>
)
```

## Dense
---

The `dense` prop lets smaller items fill the holes left by larger ones. The first grid below is regular, the second one is dense:

```:dense View
Unknown example: dense
```
```tsx Code
import { rundom, Grid } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }
const wide = { ...child, 'grid-column': 'span 2' }

rundom(
  <Grid gap={8}>
    {[false, true].map(dense => (
      <Grid columns={3} dense={dense} gap={8} padding={4} style={parent}>
        <div style={wide}>1</div>
        <div style={wide}>2</div>
        <div style={child}>3</div>
        <div style={child}>4</div>
      </Grid>
    ))}
  </Grid>
)
```

## Inline
---

Set `inline` to render the container as `display: inline-grid`, so it stays in the text flow:

```:inline View
Unknown example: inline
```
```tsx Code
import { rundom, Grid } from 'rundom'

const parent = { border: '1px dashed #999' }
const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <div>
    Text before
    <Grid inline columns={2} gap={4} style={{ ...parent, margin: '0 4px' }}>
      <div style={child}>1</div>
      <div style={child}>2</div>
    </Grid>
    text after
  </div>
)
```

## Flex property
---

Set `flex` or `flex={n}` to make a grid expand inside a [\<Flex>](/ui/flex) container:

```:flex View
Unknown example: flex
```
```tsx Code
import { rundom, Grid, Flex } from 'rundom'

const child = { border: '1px dashed #7C3AED', padding: '4px 8px' }

rundom(
  <Flex gap={8}>
    <Grid flex style={child}>flex</Grid>
    <Grid flex={2} style={child}>flex: 2</Grid>
    <Grid style={child}>fixed</Grid>
  </Flex>
)
```

## As
---

By default `<Grid>` renders a `<div>`. The `as` prop picks any HTML tag or component, and `<Grid>` accepts its attributes. Pass `as={Link}` to render a [\<Link>](/ui/link).

```:as View
Unknown example: as
```
```tsx Code
import { rundom, Grid, Link } from 'rundom'

rundom(
  <Grid columns={2} gap={8}>
    <Grid as='button'>button</Grid>
    <Grid as={Link} href='#as'>Link</Grid>
  </Grid>
)
```

## Theme
---

The default styles of `<Grid>` come from the theme and are configured with environment variables:

| Variable | Description |
|----------|-------------|
| `RD_THEME_GRID` | CSS of the component that is added to the page |
| `RD_THEME_GRID__ROOT` | Class name(s) of the root element, always applied |
| `RD_THEME_GRID__COLUMN_FLOW` | Class name(s) applied when `flow` is `'column'` |
| `RD_THEME_GRID__DENSE` | Class name(s) applied when `dense` is `true` |
| `RD_THEME_GRID__INLINE` | Class name(s) applied when `inline` is `true` |

### Replacing the component

Set `RD_UI_GRID` to a module alias, and `<Grid>` will be taken from the `Grid` export of that module:

```tsx .env
RD_UI_GRID='@theme/grid'
```
```tsx theme/grid.tsx
import { GridComponent, GridProps } from 'rundom'

export function Grid (props: GridProps) {
  return <GridComponent {...props} data-testid='grid' />
}
```

## What's Next?
---

- Learn about [\<Flex>](/ui/flex) for one-dimensional layouts
- Use [\<GridItem>](/ui/grid-item) to place items in grid cells
- Explore the [\<Card>](/ui/card) component for content grouping
- Learn about [\<Box>](/ui/box) for surface styling
