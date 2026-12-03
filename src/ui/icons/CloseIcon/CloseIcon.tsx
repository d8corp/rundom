import type { IconProps } from '../Icon'
import { Icon } from '../Icon'

/** Props for `<CloseIcon>`: all `<BaseIcon>` props. */
export type CloseIconProps = IconProps

/** Close (X) icon. */
export function CloseIcon (props: CloseIconProps) {
  return (
    <Icon {...props}>
      <path d='M18 6L6 18' />
      <path d='M6 6l12 12' />
    </Icon>
  )
}
