import { classes } from 'html-classes'

import type { TextProps } from '../Text'
import { Text } from '../Text'

import { addUiCSS, injectAll } from '../../../utils'

if (import.meta.env?.RD_THEME_DESCRIPTION) {
  addUiCSS(import.meta.env.RD_THEME_DESCRIPTION, 'description')
}

export const descriptionStyles = {
  root: import.meta.env?.RD_THEME_DESCRIPTION__ROOT,
}

export type DescriptionStyles = typeof descriptionStyles

/** Props for `<Description>`: all `<Text>` props. */
export interface DescriptionProps extends TextProps {}

/** Muted small text for secondary explanations and captions. */
export function DescriptionComponent ({ class: className, ...props }: DescriptionProps) {
  const root = injectAll([descriptionStyles.root, className], classes)

  return <Text color='muted' size='xs' {...props} class={root} />
}

export const Description = import.meta.env?.RD_UI_DESCRIPTION
  ? import.meta.require?.(import.meta.env.RD_UI_DESCRIPTION).Description as typeof DescriptionComponent
  : DescriptionComponent
