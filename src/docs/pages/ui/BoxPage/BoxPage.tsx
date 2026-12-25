import type { HighlightExamples } from '@docs/ui'

import { Box, CheckIcon, Flex, Link } from '../../../../ui'
import { MarkdownTemplate } from '../../../templates'
import description from './BoxPage.md'

const colors = ['neutral', 'primary', 'accent', 'info', 'success', 'warning', 'danger'] as const

export default function BoxPage () {
  const handleClick = () => alert('Box clicked')

  const examples: HighlightExamples = {
    as: (
      <Flex gap={8} align='center' wrap>
        <Box as='section'>section</Box>
        <Box as='a' href='https://github.com/d8corp/rundom' target='_blank'>link</Box>
        <Box as={Link} href='/ui/box' color='primary'>Link component</Box>
      </Flex>
    ),
    basic: (
      <Flex gap={8} align='center'>
        <Box />
        <Box>
          Default box
        </Box>
      </Flex>
    ),
    view: (
      <Flex gap={8} align='center' wrap>
        <Box view='filled'>filled</Box>
        <Box view='soft'>soft</Box>
        <Box view='surface'>surface</Box>
        <Box view='dashed'>dashed</Box>
        <Box view='ghost'>ghost</Box>
      </Flex>
    ),
    color: (
      <Flex vertical gap={8}>
        <Flex gap={8} wrap>
          filled:
          {colors.map(color => (
            <Box view='filled' interact='clickable' color={color}>{color}</Box>
          ))}
        </Flex>
        <Flex gap={8} wrap>
          soft:
          {colors.map(color => (
            <Box view='soft' interact='clickable' color={color}>{color}</Box>
          ))}
        </Flex>
        <Flex gap={8} wrap>
          surface:
          {colors.map(color => (
            <Box view='surface' interact='clickable' color={color}>{color}</Box>
          ))}
        </Flex>
        <Flex gap={8} wrap>
          dashed:
          {colors.map(color => (
            <Box view='dashed' interact='clickable' color={color}>{color}</Box>
          ))}
        </Flex>
        <Flex gap={8} wrap>
          ghost:
          {colors.map(color => (
            <Box view='ghost' interact='clickable' color={color}>{color}</Box>
          ))}
        </Flex>
      </Flex>
    ),
    level: (
      <Flex gap={8} align='center' wrap>
        <Box level='container'>
          container
          <Box level='block'>
            block
            <Box level='content'>
              content
              <Box level='inline'>
                inline
                <Box level='dot'>dot</Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Flex>
    ),
    size: (
      <Flex gap={16} align='center' wrap>
        <Box size='l' level='container'>
          container l
          <Box size='l' level='block'>
            block
            <Box size='l' level='content'>
              content
              <Box size='l' level='inline'>
                inline
                <Box size='l' level='dot'>dot</Box>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box size='s' level='container'>
          container s
          <Box size='s' level='block'>
            block
            <Box size='s' level='content'>
              content
              <Box size='s' level='inline'>
                inline
                <Box size='s' level='dot'>dot</Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Flex>
    ),
    interact: (
      <Flex vertical gap={8}>
        <Flex gap={8} wrap>
          none:
          <Box interact='none' view='filled'>filled</Box>
          <Box interact='none' view='soft'>soft</Box>
          <Box interact='none' view='surface'>surface</Box>
          <Box interact='none' view='dashed'>dashed</Box>
          <Box interact='none' view='ghost'>ghost</Box>
        </Flex>
        <Flex gap={8} wrap>
          hoverable:
          <Box interact='hoverable' view='filled'>filled</Box>
          <Box interact='hoverable' view='soft'>soft</Box>
          <Box interact='hoverable' view='surface'>surface</Box>
          <Box interact='hoverable' view='dashed'>dashed</Box>
          <Box interact='hoverable' view='ghost'>ghost</Box>
        </Flex>
        <Flex gap={8} wrap>
          clickable:
          <Box interact='clickable' view='filled'>filled</Box>
          <Box interact='clickable' view='soft'>soft</Box>
          <Box interact='clickable' view='surface'>surface</Box>
          <Box interact='clickable' view='dashed'>dashed</Box>
          <Box interact='clickable' view='ghost'>ghost</Box>
        </Flex>
        <Flex gap={8} wrap>
          disabled:
          <Box interact='disabled' view='filled'>filled</Box>
          <Box interact='disabled' view='soft'>soft</Box>
          <Box interact='disabled' view='surface'>surface</Box>
          <Box interact='disabled' view='dashed'>dashed</Box>
          <Box interact='disabled' view='ghost'>ghost</Box>
        </Flex>
      </Flex>
    ),
    interactAuto: (
      <Flex gap={8} align='center' wrap>
        <Box onclick={handleClick}>With onclick</Box>
        <Box>Without onclick</Box>
      </Flex>
    ),
    square: (
      <Flex gap={8} align='center' wrap>
        <Box square size='s'>s</Box>
        <Box square size='m'>m</Box>
        <Box square size='l'>l</Box>
        <Box square='left' size='m'>left</Box>
        <Box square='right' size='m'>right</Box>
      </Flex>
    ),
    circle: (
      <Flex gap={8} align='center' wrap>
        <Box circle square size='s'>1</Box>
        <Box circle square size='m'>1</Box>
        <Box circle square size='l'>1</Box>
        <Box circle size='m'>pill</Box>
        <Box circle size='l'>pill</Box>
      </Flex>
    ),
    radiobox: (
      <Flex gap={8} align='center'>
        <Box interact='clickable' circle size='s' />
        <Box interact='clickable' color='primary' circle size='s'>
          <Box circle level='dot' size='s' view='filled' color='primary' />
        </Box>
      </Flex>
    ),
    checkbox: (
      <Flex gap={8} align='center'>
        <Box interact='clickable' size='s' />
        <Box interact='clickable' color='primary' size='s'>
          <Box level='dot' size='s' color='primary' view='filled' />
        </Box>
        <Box interact='clickable' color='primary' size='s'>
          <CheckIcon stroke-width='4' />
        </Box>
        <Box interact='clickable' color='primary' view='filled' size='s'>
          <CheckIcon stroke-width='4' />
        </Box>
      </Flex>
    ),
    toggle: (
      <Flex gap={8} align='center' wrap>
        <Box square circle interact='clickable' size='s'>
          <Box level='dot' circle view='filled' />
          <Box level='dot' view='ghost' />
        </Box>
        <Box square circle interact='clickable' color='primary' view='filled' size='s'>
          <Box level='dot' view='ghost' />
          <Box level='dot' circle view='surface' color='primary' />
        </Box>
        <Box square circle color='danger' interact='clickable' size='s'>
          <Box level='dot' circle color='danger' view='filled' />
          <Box level='dot' view='ghost' />
        </Box>
        <Box square circle color='danger' interact='clickable' size='s' view='filled'>
          <Box level='dot' view='ghost' />
          <Box level='dot' circle color='danger' view='surface' />
        </Box>
        <Box square circle interact='clickable' view='soft'>
          <Box size='s' circle view='filled' />
          <Box size='s' view='ghost' />
        </Box>
        <Box square circle interact='clickable' view='filled' color='primary'>
          <Box size='s' view='ghost' />
          <Box size='s' circle view='surface' />
        </Box>
      </Flex>
    ),
  }

  return (
    <MarkdownTemplate text={description} examples={examples} />
  )
}
