import { classes } from 'html-classes'

import type { ObservableProp } from '../../../types'
import { addUiCSS, inject } from '../../../utils'
import type { BoxProps } from '../../primitive'
import { Box } from '../../primitive'

if (import.meta.env?.RD_THEME_CODE) {
  addUiCSS(import.meta.env.RD_THEME_CODE, 'code')
}

export const codeStyles = {
  root: import.meta.env?.RD_THEME_CODE__ROOT,
}

export interface CodeProps extends BoxProps<'code'> {
  /** Inline code text. */
  children?: ObservableProp<string | undefined>
}

/** Inline code element rendered as a soft `<Box element="code">`. */
export function CodeComponent (props: CodeProps) {
  const className = inject(props.class, c => classes([codeStyles.root, c]))

  return <Box as='code' square view='soft' {...props} class={className} />
}

export const Code = import.meta.env?.RD_UI_CODE
  ? import.meta.require?.(import.meta.env.RD_UI_CODE).Code as typeof CodeComponent
  : CodeComponent
