import { classes } from 'html-classes'

import { SlotStatus } from '../SlotStatus'

import { Show } from '../../../../../components'
import type { HTMLProps } from '../../../../../types'
import { addUiCSS, injectAll, RDSlot, stringify } from '../../../../../utils'
import { Button } from '../../../../block'
import { CloseIcon } from '../../../../icons'
import { Code } from '../../../../inline'
import { Flex } from '../../../../primitive'
import { devtoolsStoreContext } from '../../hooks'

if (import.meta.env?.RD_THEME_DEVTOOLS_SLOT_PANEL) {
  addUiCSS(import.meta.env.RD_THEME_DEVTOOLS_SLOT_PANEL, 'devtools-slot-panel')
}

export const devtoolsSlotPanelStyles = {
  root: import.meta.env?.RD_THEME_DEVTOOLS_SLOT_PANEL__ROOT,
  content: import.meta.env?.RD_THEME_DEVTOOLS_SLOT_PANEL__CONTENT,
  code: import.meta.env?.RD_THEME_DEVTOOLS_SLOT_PANEL__CODE,
  codeBlock: import.meta.env?.RD_THEME_DEVTOOLS_SLOT_PANEL__CODE_BLOCK,
}

export type DevtoolsSlotPanelStyles = typeof devtoolsSlotPanelStyles

export type DevtoolsSlotPanelProps = HTMLProps<'div'>

export function DevtoolsSlotPanelComponent ({ class: className, ...props }: DevtoolsSlotPanelProps) {
  const styles = devtoolsSlotPanelStyles
  const root = injectAll([devtoolsSlotPanelStyles.root, className], classes)
  const { selected, values, errors } = devtoolsStoreContext.get()!

  const handleClose = () => {
    selected.set(undefined)
  }

  return (
    <Show when={selected}>
      <div {...props} class={root}>
        <Flex gap={8} align='center'>
          <Button size='s' onclick={handleClose}>
            <CloseIcon />
          </Button>
          <SlotStatus slot={selected} />
          {() => selected.value?.rune.name}
        </Flex>
        <div class={styles.content}>
          <div>
            value: <Code>{() => selected.value && stringify(values.value.get(selected.value))}</Code>
          </div>
          <div>
            prev: <Code>{() => values.value && stringify(selected.value?.prev)}</Code>
          </div>
          <div>
            anon: <Code>{() => String(selected.value?.anon)}</Code>
          </div>
          <div>
            state: <Code>{() => String(selected.value?.state)}</Code>
          </div>
          <div>
            sets: <Code>{() => String(selected.value?.sets)}</Code>
          </div>
          <div>
            system: <Code>{() => selected.value ? String(selected.value instanceof RDSlot) : undefined}</Code>
          </div>
          <div>
            error: <Code>{() => selected.value && stringify(errors.value.get(selected.value))}</Code>
          </div>
          <div class={styles.codeBlock}>
            code:
            <pre class={styles.code}>
              {() => String(selected.value?.rune)}
            </pre>
          </div>
        </div>
      </div>
    </Show>
  )
}

export const DevtoolsSlotPanel = import.meta.env?.RD_UI_DEVTOOLS_SLOT_PANEL
  ? import.meta.require?.(import.meta.env.RD_UI_DEVTOOLS_SLOT_PANEL).DevtoolsSlotPanel as typeof DevtoolsSlotPanelComponent
  : DevtoolsSlotPanelComponent
