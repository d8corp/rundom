import type { IconProps } from '../Icon'
import { Icon } from '../Icon'

/** Props for `<CopyIcon>`: all `<BaseIcon>` props. */
export type CopyIconProps = IconProps

/** Two overlapping pages, used for copy actions. */
export function CopyIcon (props: CopyIconProps) {
  return (
    <Icon {...props}>
      <rect x='9' y='9' width='13' height='13' rx='2' ry='2' />
      <path d='M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' />
    </Icon>
  )
}
