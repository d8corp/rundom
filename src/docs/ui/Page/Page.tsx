import { classes } from 'html-classes'

import { useEffect } from '../../../hooks'
import type { FlexProps } from '../../../ui'
import { Flex } from '../../../ui'
import { Context, injectAll } from '../../../utils'
import type { PageUpdatedData } from '../../hooks'
import { pageUpdated } from '../../hooks'
import $styles from './Page.module.scss'

export type PageProps = FlexProps<'div'>

export function Page ({ class: className, ...props }: PageProps) {
  const root = injectAll([$styles.root, className], classes)

  const updated: PageUpdatedData = { updated: false }

  useEffect(() => {
    updated.updated = true
  })

  return (
    <Context.Provider for={pageUpdated} set={updated}>
      <Flex
        vertical
        align='stretch'
        flex
        {...props}
        class={root}
      />
    </Context.Provider>
  )
}
