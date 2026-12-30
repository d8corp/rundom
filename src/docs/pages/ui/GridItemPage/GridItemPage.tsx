import type { HighlightExamples } from '@docs/ui'

import type { HTMLStyleProp } from '../../../../types'
import { Grid, GridItem, Link } from '../../../../ui'
import { MarkdownTemplate } from '../../../templates'
import description from './GridItemPage.md'

const parent: HTMLStyleProp = {
  border: '1px dashed #999',
}

const child: HTMLStyleProp = {
  border: '1px dashed #7C3AED',
  padding: '4px 8px',
}

export default function GridItemPage () {
  const examples: HighlightExamples = {
    base: (
      <Grid columns={3} gap={8} padding={4} style={parent}>
        <GridItem style={child}>1</GridItem>
        <GridItem style={child}>2</GridItem>
        <GridItem style={child}>3</GridItem>
      </Grid>
    ),
    column: (
      <Grid columns={3} gap={8} padding={4} style={parent}>
        <GridItem column={1} style={child}>1</GridItem>
        <GridItem column={[2, 4]} style={child}>2 / 4</GridItem>
      </Grid>
    ),
    'column-span': (
      <Grid columns={4} gap={8} padding={4} style={parent}>
        <GridItem columnSpan={2} style={child}>span 2</GridItem>
        <GridItem column={2} columnSpan={3} style={child}>2 / span 3</GridItem>
      </Grid>
    ),
    row: (
      <Grid columns={2} rows={3} gap={8} padding={4} style={parent}>
        <GridItem row={1} style={child}>row 1</GridItem>
        <GridItem row={[2, 4]} style={child}>rows 2–3</GridItem>
      </Grid>
    ),
    'row-span': (
      <Grid columns={2} rows={3} gap={8} padding={4} style={parent}>
        <GridItem rowSpan={2} style={child}>span 2</GridItem>
        <GridItem row={2} rowSpan={2} style={child}>2 / span 2</GridItem>
      </Grid>
    ),
    area: (
      <Grid columns={3} areas={['header header header', 'nav main main']} gap={4} padding={4} style={parent}>
        <GridItem area='header' style={child}>header</GridItem>
        <GridItem area='nav' style={child}>nav</GridItem>
        <GridItem area='main' style={child}>main</GridItem>
      </Grid>
    ),
    'align-self': (
      <Grid columns={3} gap={8} padding={4} style={{ ...parent, height: '96px' }}>
        <GridItem alignSelf='start' style={child}>start</GridItem>
        <GridItem alignSelf='center' style={child}>center</GridItem>
        <GridItem alignSelf='end' style={child}>end</GridItem>
      </Grid>
    ),
    'justify-self': (
      <Grid columns={3} gap={8} padding={4} style={parent}>
        {(['start', 'center', 'end'] as const).map(value => (
          <GridItem justifySelf={value} style={child}>{value}</GridItem>
        ))}
      </Grid>
    ),
    order: (
      <Grid columns={3} gap={8} padding={4} style={parent}>
        <GridItem order={3} style={child}>3</GridItem>
        <GridItem order={1} style={child}>1</GridItem>
        <GridItem order={2} style={child}>2</GridItem>
      </Grid>
    ),
    as: (
      <Grid columns={2} gap={8} padding={4} style={parent}>
        <GridItem as='button' style={child}>button</GridItem>
        <GridItem as={Link} href='#as' style={child}>Link</GridItem>
      </Grid>
    ),
  }

  return (
    <MarkdownTemplate text={description} examples={examples} />
  )
}
