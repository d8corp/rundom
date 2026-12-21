import type { Slot } from 'rune-hub'

import type { BoxProps } from '../../../../primitive'
import { Box } from '../../../../primitive'
import { devtoolsStoreContext } from '../../hooks'

export interface SlotStatusProps extends Omit<BoxProps, 'slot'> {
  slot: Slot | undefined
}

export function SlotStatus ({ slot, ...props }: SlotStatusProps) {
  const { ups, errors } = devtoolsStoreContext.get()!

  const color = () => {
    if (!slot) return 'warning'

    return errors.value.get(slot) ? 'danger' : ups.value.get(slot) ? 'success' : 'neutral'
  }

  return <Box level='inline' size='s' view='filled' {...props} color={color} circle />
}
