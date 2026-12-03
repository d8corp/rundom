import type { IconProps } from '../Icon'
import { Icon } from '../Icon'

/** Props for `<SearchIcon>`: all `<BaseIcon>` props. */
export type SearchIconProps = IconProps

/** Magnifying glass icon. */
export function SearchIcon (props: SearchIconProps) {
  return (
    <Icon {...props}>
      <circle cx='11' cy='11' r='7' />
      <path d='m20 20-3.5-3.5' />
    </Icon>
  )
}
