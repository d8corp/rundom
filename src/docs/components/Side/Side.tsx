import { get, on, Slot, slot } from 'rune-hub'

import { For, Show } from '../../../components'
import { useClear } from '../../../hooks'
import { Details, Eyebrow, Flex, Input, Link, Scrollbar, SearchIcon } from '../../../ui'
import { locationURL, use } from '../../../utils'
import { menuContext } from '../../constants'
import { hideSide, isMobile } from '../../state'
import type { MenuItem } from '../../types'
import styles from './Side.module.scss'

export const sideSearch = () => ''

function getTitle (children: unknown) {
  return typeof children === 'string' ? children : ''
}

export function Side () {
  const currentMenu = menuContext.get()
  const openedGroups = new Map<string, Slot<boolean>>()

  const filteredMenu = new Slot(function filteredMenu () {
    const query = get(sideSearch).trim().toLowerCase()

    if (!query) return currentMenu

    return currentMenu.reduce<MenuItem[]>((menu, group) => {
      const children = group.children.filter(child => {
        return getTitle(child.children).toLowerCase().includes(query)
      })

      if (children.length) {
        menu.push({ title: group.title, children })
      }

      return menu
    }, [])
  })

  const hasResult = new Slot(function hasResult () {
    return Boolean(filteredMenu.value.length)
  })

  const getGroupOpened = (title: string) => {
    let opened = openedGroups.get(title)

    if (!opened) {
      opened = new Slot(() => false)
      openedGroups.set(title, opened)
    }

    return opened
  }

  const isSearchOpened = () => Boolean(get(sideSearch).trim())

  const isActiveGroup = (group: MenuItem) => group.children.some(item => {
    const href = use(item.href)

    if (typeof href !== 'string' || !href.startsWith('/')) return false

    const full = `${import.meta.env?.RD_BASE_URL || ''}${href}`
    const url = locationURL.value || ''

    return url === full ||
      url.startsWith(`${full}/`) ||
      url.startsWith(`${full}?`) ||
      url.startsWith(`${full}#`)
  })

  useClear(on(() => {
    for (const group of currentMenu) {
      if (isActiveGroup(group)) {
        getGroupOpened(group.title).set(true)
      }
    }
  }))

  return (
    <Flex as='aside' vertical gap={16} class={styles.root}>
      <Show when={isMobile}>
        <div class={styles.background} onclick={hideSide} />
      </Show>
      <Input
        circle
        clearable
        debounce
        square='left'
        view='ghost'
        value={slot(sideSearch)}
        placeholder='Search'
        before={<SearchIcon />}
      />
      <Scrollbar as={Flex} vertical flex gap={24} class={styles.scrollbar}>
        <For of={filteredMenu} key='title'>
          {group => {
            const opened = getGroupOpened(group.value.title)

            return (
              <Details
                summary={<Eyebrow color='text'>{() => group.value.title}</Eyebrow>}
                opened={() => isSearchOpened() || opened.value}
                onToggle={(value) => {
                  if (!isSearchOpened()) {
                    opened.set(value)
                  }
                }}
              >
                <Flex vertical gap={4}>
                  <For of={() => group.value.children} key='href'>
                    {item => <Link {...item.value} onclick={hideSide} class={styles.item} />}
                  </For>
                </Flex>
              </Details>
            )
          }}
        </For>
        <Show when={() => !hasResult.value}>
          <div class={styles.empty}>Nothing found</div>
        </Show>
      </Scrollbar>
    </Flex>
  )
}
