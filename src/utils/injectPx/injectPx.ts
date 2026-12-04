import { inject } from '../inject'

import type { ObservableProp } from '../../types'

export type InjectPxValue = string | number | undefined

export function injectPx (value: ObservableProp<InjectPxValue> | undefined) {
  return inject(value, value => typeof value === 'number' ? `${value}px` : value)
}
