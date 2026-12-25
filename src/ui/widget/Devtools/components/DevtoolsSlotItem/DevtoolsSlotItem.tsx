import { classes } from 'html-classes'
import type { Slot } from 'rune-hub'

import { SlotStatus } from '../SlotStatus'

import type { HTMLProps, Merge } from '../../../../../types'
import { addUiCSS, injectAll, stringify } from '../../../../../utils'
import { devtoolsStoreContext } from '../../hooks'

if (import.meta.env?.RD_THEME_DEVTOOLS_SLOT_ITEM) {
  addUiCSS(import.meta.env.RD_THEME_DEVTOOLS_SLOT_ITEM, 'devtools-slot-item')
}

export const devtoolsSlotItemStyles = {
  root: import.meta.env?.RD_THEME_DEVTOOLS_SLOT_ITEM__ROOT,
  selected: import.meta.env?.RD_THEME_DEVTOOLS_SLOT_ITEM__SELECTED,
  value: import.meta.env?.RD_THEME_DEVTOOLS_SLOT_ITEM__VALUE,
}

export type DevtoolsSlotItemStyles = typeof devtoolsSlotItemStyles

export type DevtoolsSlotItemProps = Merge<HTMLProps<'div'>, {
  slot: Slot<Slot>
}>

export function DevtoolsSlotItemComponent ({ slot, class: className, ...props }: DevtoolsSlotItemProps) {
  const styles = devtoolsSlotItemStyles
  const { selected, values } = devtoolsStoreContext.get()!

  const root = injectAll([
    devtoolsSlotItemStyles.root,
    className,
    selected,
  ], ([root, className, selected]) => classes([
    root,
    selected === slot.value && styles.selected,
    className,
  ]))

  const handleClick = () => {
    selected.set(slot.value)
  }

  return (
    <div {...props} class={root} onclick={handleClick}>
      <SlotStatus slot={slot} />
      <strong>{() => `${slot.value.rune.name || '—'}:`}</strong>
      <div class={styles.value}>
        {() => ` ${stringify(values.value.get(slot.value))}`}
      </div>
    </div>
  )
}

export const DevtoolsSlotItem = import.meta.env?.RD_UI_DEVTOOLS_SLOT_ITEM
  ? import.meta.require?.(import.meta.env.RD_UI_DEVTOOLS_SLOT_ITEM).DevtoolsSlotItem as typeof DevtoolsSlotItemComponent
  : DevtoolsSlotItemComponent
