import { classes } from 'html-classes'

import type { DynamicProps, DynamicType } from '../../../components'
import { Dynamic } from '../../../components'
import type { Merge, ObservableProp } from '../../../types'
import { addUiCSS, inject, injectAll } from '../../../utils'

if (import.meta.env?.RD_THEME_PREVIEW) {
  addUiCSS(import.meta.env.RD_THEME_PREVIEW, 'preview')
}

export const previewStyles = {
  root: import.meta.env?.RD_THEME_PREVIEW__ROOT,
}

export type PreviewStyles = typeof previewStyles

/** Props for `<Preview>`: native props of the rendered element plus dimensions. */
export type PreviewProps<T extends DynamicType = 'div'> = Merge<DynamicProps<T>, {
  /** Preview width; numbers are converted to pixels. */
  width?: ObservableProp<string | number | undefined>
  /** Preview height; numbers are converted to pixels. */
  height?: ObservableProp<string | number | undefined>
}>

/** Visual preview area of a `<Card>`, usually an image or illustration. */
export function PreviewComponent<T extends DynamicType = 'div'> ({
  width,
  height,
  style,
  class: className,
  ...props
}: PreviewProps<T>) {
  const root = injectAll([previewStyles.root, className], classes)

  return (
    <Dynamic
      {...props as DynamicProps<T>}
      style={{
        width: inject(width, width => typeof width === 'number' ? `${width}px` : width),
        height: inject(height, height => typeof height === 'number' ? `${height}px` : height),
        ...style,
      }}
      class={root}
    />
  )
}

export const Preview = import.meta.env?.RD_UI_PREVIEW
  ? import.meta.require?.(import.meta.env.RD_UI_PREVIEW).Preview as typeof PreviewComponent
  : PreviewComponent
