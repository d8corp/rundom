import type { IconProps } from '../Icon'
import { Icon } from '../Icon'

/** Props for `<SideIcon>`: all `<BaseIcon>` props. */
export type SideIconProps = IconProps

/** Icon of a layout with a panel on the left edge. */
export function SideIcon (props: SideIconProps) {
  return (
    <Icon {...props}>
      <rect x='3' y='3' width='18' height='18' rx='2' ry='2' />
      <path d='M9 3v18' />
    </Icon>
  )
}
