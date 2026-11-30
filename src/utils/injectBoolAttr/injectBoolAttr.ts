import { inject } from '../inject'

import type { ObservableProp, Reactive } from '../../types'

export function injectBoolAttr (value?: ObservableProp<boolean>): 'true' | undefined | Reactive<'true' | undefined> {
  return inject(value, value => value ? 'true' : undefined)
}
