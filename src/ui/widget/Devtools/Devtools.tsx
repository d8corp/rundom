import { classes } from 'html-classes'
import type { Slot } from 'rune-hub'
import { Hub } from 'rune-hub'

import { DevtoolsWindow } from './components/DevtoolsWindow'
import { devtoolsStoreContext, useCreateDevtoolsStore } from './hooks'

import { HubProvider } from '../../../components/HubProvider'
import { Show } from '../../../components/Show'
import type { ObservableProp } from '../../../types'
import { addUiCSS, Context, injectAll, viewTransition } from '../../../utils'
import { Button } from '../../block'

if (import.meta.env?.RD_THEME_DEVTOOLS) {
  addUiCSS(import.meta.env.RD_THEME_DEVTOOLS, 'devtools')
}

export const devtoolsStyles = {
  root: import.meta.env?.RD_THEME_DEVTOOLS__ROOT,
}

export type DevtoolsStyles = typeof devtoolsStyles

export interface DevtoolsProps {
  /** Hides the hub and slot names in the panel. */
  anon?: boolean
  /** Additional CSS class of the root element. */
  class?: ObservableProp<string>
  filter?: Record<string, new (...a: any[]) => Slot>
}

/**
 * Development panel that inspects the hubs, slots and reactive runes of the page.
 * Runs its own hub, so it can be mounted next to the application root.
 */
export function DevtoolsComponent ({ class: className, ...props }: DevtoolsProps) {
  const hub = new Hub()
  const root = injectAll([devtoolsStyles.root, className], classes)
  const store = useCreateDevtoolsStore(props, hub)

  const show = () => {
    viewTransition(() => {
      store.show.set(true)
    })
  }

  const button = (
    <Button
      color='accent'
      onclick={show}
      class={root}
    >
      Devtools
    </Button>
  )

  return (
    <HubProvider hub={hub}>
      <Context.Provider for={devtoolsStoreContext} set={store}>
        <Show when={store.show} fallback={button}>
          <DevtoolsWindow />
        </Show>
      </Context.Provider>
    </HubProvider>
  )
}

export const Devtools = import.meta.env?.RD_UI_DEVTOOLS
  ? import.meta.require?.(import.meta.env.RD_UI_DEVTOOLS).Devtools as typeof DevtoolsComponent
  : DevtoolsComponent
