import { classes } from 'html-classes'

import type { TextColor, TextProps } from '../Text'
import { Text } from '../Text'

import { addUiCSS, injectAll } from '../../../utils'

export type EyebrowColor = TextColor

if (import.meta.env?.RD_THEME_EYEBROW) {
  addUiCSS(import.meta.env.RD_THEME_EYEBROW, 'eyebrow')
}

export const eyebrowStyles = {
  root: import.meta.env?.RD_THEME_EYEBROW__ROOT,
}

export type EyebrowStyles = typeof eyebrowStyles

/** Props for `<Eyebrow>`: all `<Text>` props. */
export interface EyebrowProps extends TextProps {}

/** Small primary-colored label placed above a heading. */
export function EyebrowComponent ({ class: className, ...props }: EyebrowProps) {
  const root = injectAll([eyebrowStyles.root, className], classes)

  return <Text color='primary' size='xs' {...props} class={root} />
}

export const Eyebrow = import.meta.env?.RD_UI_EYEBROW
  ? import.meta.require?.(import.meta.env.RD_UI_EYEBROW).Eyebrow as typeof EyebrowComponent
  : EyebrowComponent
