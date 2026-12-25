import { classes } from 'html-classes'

import type { HTMLProps, ObservableProp } from '../../../types'
import { addUiCSS, inject, injectAll } from '../../../utils'

if (import.meta.env?.RD_THEME_ICON) {
  addUiCSS(import.meta.env.RD_THEME_ICON, 'icon')
}

export const iconStyles = {
  root: import.meta.env?.RD_THEME_ICON__ROOT,
}

export type IconStyle = typeof iconStyles

export interface IconProps extends HTMLProps<'svg'> {
  /** Icon size applied as width and height; numbers are treated as pixels. Defaults to `'1em'`. */
  size?: ObservableProp<number | string | undefined>
}

/**
 * Base for all icons: an `<svg>` with a 24x24 viewBox, `currentColor` stroke
 * and a configurable size.
 */
export function IconComponent ({ size, class: className, ...props }: IconProps) {
  const root = injectAll([iconStyles.root, className], classes)

  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      stroke-width='2'
      stroke-linecap='round'
      stroke-linejoin='round'
      {...props}
      class={root}
      style={{
        width: inject(size, size => typeof size === 'number' ? `${size}px` : size),
        height: inject(size, size => typeof size === 'number' ? `${size}px` : size),
        'min-width': inject(size, size => typeof size === 'number' ? `${size}px` : size),
        'min-height': inject(size, size => typeof size === 'number' ? `${size}px` : size),
        ...props.style,
      }}
    />
  )
}

export const Icon = import.meta.env?.RD_UI_ICON
  ? import.meta.require?.(import.meta.env.RD_UI_ICON).Icon as typeof IconComponent
  : IconComponent
