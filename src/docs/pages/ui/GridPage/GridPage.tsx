import type { HighlightExamples } from '@docs/ui'

import type { HTMLStyleProp } from '../../../../types'
import { Flex, Grid, Link } from '../../../../ui'
import { MarkdownTemplate } from '../../../templates'
import description from './GridPage.md'

const parent: HTMLStyleProp = {
  border: '1px dashed #999',
}

const child: HTMLStyleProp = {
  border: '1px dashed #7C3AED',
  padding: '4px 8px',
}

const wide: HTMLStyleProp = {
  ...child,
  'grid-column': 'span 2',
}

export default function GridPage () {
  const examples: HighlightExamples = {
    base: (
      <Grid gap={8} padding={4} style={parent}>
        <div style={child}>1</div>
        <div style={child}>2</div>
        <div style={child}>3</div>
      </Grid>
    ),
    columns: (
      <Grid columns={3} gap={8} padding={4} style={parent}>
        <div style={child}>1</div>
        <div style={child}>2</div>
        <div style={child}>3</div>
        <div style={child}>4</div>
        <div style={child}>5</div>
        <div style={child}>6</div>
      </Grid>
    ),
    'track-list': (
      <Grid columns={[64, '1fr', '2fr']} gap={8} padding={4} style={parent}>
        <Flex justify='center' style={child}>64</Flex>
        <Flex justify='center' style={child}>1fr</Flex>
        <Flex justify='center' style={child}>2fr</Flex>
      </Grid>
    ),
    rows: (
      <Grid columns={2} rows={[32, 64]} gap={8} padding={4} style={parent}>
        <div style={child}>32</div>
        <div style={child}>32</div>
        <div style={child}>64</div>
        <div style={child}>64</div>
      </Grid>
    ),
    flow: (
      <Grid columns={3} rows={2} flow='column' gap={8} padding={4} style={parent}>
        <div style={child}>1</div>
        <div style={child}>2</div>
        <div style={child}>3</div>
        <div style={child}>4</div>
        <div style={child}>5</div>
        <div style={child}>6</div>
      </Grid>
    ),
    areas: (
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
    ),
    padding: (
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
    ),
    gap: (
      <Grid columns={3} gap={[16, 32]} padding={4} style={parent}>
        <div style={child}>1</div>
        <div style={child}>2</div>
        <div style={child}>3</div>
        <div style={child}>4</div>
        <div style={child}>5</div>
        <div style={child}>6</div>
      </Grid>
    ),
    'align-items': (
      <Grid columns={2} gap={8}>
        {(['start', 'center', 'end', 'stretch'] as const).map(value => (
          <Grid alignItems={value} padding={4} style={{ ...parent, height: '64px' }}>
            <div style={child}>{value}</div>
          </Grid>
        ))}
      </Grid>
    ),
    'align-content': (
      <Grid columns={2} gap={8}>
        {(['start', 'center', 'end', 'space-between'] as const).map(value => (
          <Grid alignContent={value} gap={4} padding={4} style={{ ...parent, height: '120px' }}>
            <div style={child}>{value}</div>
            <div style={child}>{value}</div>
          </Grid>
        ))}
      </Grid>
    ),
    'justify-content': (
      <Grid columns={2} gap={8}>
        {(['start', 'center', 'end', 'space-between'] as const).map(value => (
          <Grid columns={[40, 40]} justifyContent={value} gap={4} padding={4} style={parent}>
            <div style={child}>1</div>
            <div style={child}>2</div>
          </Grid>
        ))}
      </Grid>
    ),
    'justify-items': (
      <Grid columns={2} gap={8}>
        {(['start', 'center', 'end', 'stretch'] as const).map(value => (
          <Grid justifyItems={value} padding={4} style={parent}>
            <div style={child}>{value}</div>
          </Grid>
        ))}
      </Grid>
    ),
    'auto-columns': (
      <Grid flow='column' rows={2} autoColumns={48} gap={8} padding={4} style={parent}>
        <div style={child}>1</div>
        <div style={child}>2</div>
        <div style={child}>3</div>
        <div style={child}>4</div>
        <div style={child}>5</div>
      </Grid>
    ),
    'auto-rows': (
      <Grid columns={3} autoRows={48} gap={8} padding={4} style={parent}>
        <div style={child}>1</div>
        <div style={child}>2</div>
        <div style={child}>3</div>
        <div style={child}>4</div>
        <div style={child}>5</div>
      </Grid>
    ),
    dense: (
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
    ),
    inline: (
      <div>
        Text before
        <Grid inline columns={2} gap={4} style={{ ...parent, margin: '0 4px' }}>
          <div style={child}>1</div>
          <div style={child}>2</div>
        </Grid>
        text after
      </div>
    ),
    flex: (
      <Flex gap={8}>
        <Grid flex style={child}>flex</Grid>
        <Grid flex={2} style={child}>flex: 2</Grid>
        <Grid style={child}>fixed</Grid>
      </Flex>
    ),
    as: (
      <Grid columns={2} gap={8}>
        <Grid as='button'>button</Grid>
        <Grid as={Link} href='#as'>Link</Grid>
      </Grid>
    ),
  }

  return (
    <MarkdownTemplate text={description} examples={examples} />
  )
}
