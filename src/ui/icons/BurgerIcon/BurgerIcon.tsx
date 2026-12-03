import type { IconProps } from '../Icon'
import { Icon } from '../Icon'
/** Props for `<BurgerIcon>`: all `<BaseIcon>` props. */
export type BurgerIconProps = IconProps

/** Hamburger menu icon. */
export function BurgerIcon (props: BurgerIconProps) {
  return (
    <Icon {...props}>
      <path d='M4 6h16' />
      <path d='M4 12h16' />
      <path d='M4 18h16' />
    </Icon>
  )
}
