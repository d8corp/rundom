import type { IconProps } from '../Icon'
import { Icon } from '../Icon'

/** Props for `<CheckIcon>`: all `<BaseIcon>` props. */
export type CheckIconProps = IconProps

/** Checkmark icon. */
export function CheckIcon (props: CheckIconProps) {
  return (
    <Icon {...props}>
      <path d='M20 6L9 17l-5-5' />
    </Icon>
  )
}
