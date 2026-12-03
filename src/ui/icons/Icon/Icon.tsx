import type { HTMLStyleProps } from '../../../hooks'
import { useStyles } from '../../../hooks'
import type { ObservableProp } from '../../../types'
import { addUiCSS, inject } from '../../../utils'

if (import.meta.env?.RD_THEME_ICON) {
  addUiCSS(import.meta.env.RD_THEME_ICON, 'icon')
}

export const iconStyles = {
  root: import.meta.env?.RD_THEME_ICON__ROOT,
}

export type IconStyle = typeof iconStyles

export interface IconProps<S extends IconStyle = IconStyle> extends HTMLStyleProps<'svg', S> {
  /** Icon size applied as width and height; numbers are treated as pixels. Defaults to `'1em'`. */
  size?: ObservableProp<number | string | undefined>
}

/**
 * Base for all icons: an `<svg>` with a 24x24 viewBox, `currentColor` stroke
 * and a configurable size.
 */
export function IconComponent<S extends IconStyle = IconStyle> ({ size, ...props }: IconProps<S>) {
  const styles = useStyles(iconStyles, props.class)

  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      stroke-width='1.5'
      stroke-linecap='round'
      stroke-linejoin='round'
      {...props}
      class={styles.root}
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
