import type { IconProps } from '../Icon'
import { Icon } from '../Icon'

/** Props for `<MoonIcon>`: all `<BaseIcon>` props. */
export type MoonIconProps = IconProps

/** Crescent moon icon. */
export function MoonIcon (props: MoonIconProps) {
  return (
    <Icon {...props}>
      <path d='M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z' />
    </Icon>
  )
}
