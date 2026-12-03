import type { IconProps } from '../Icon'
import { Icon } from '../Icon'

/** Props for `<AsideIcon>`: all `<BaseIcon>` props. */
export type AsideIconProps = IconProps

/** Icon of a layout with a panel on the left. */
export function AsideIcon (props: AsideIconProps) {
  return (
    <Icon {...props}>
      <rect x='3' y='3' width='18' height='18' rx='2' ry='2' />
      <path d='M15 3v18' />
    </Icon>
  )
}
