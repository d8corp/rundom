import { classes } from 'html-classes'

import type { HTMLProps, JSXElement, Merge, ObservableProp } from '../../../types'
import { addUiCSS, getSlotEvent, injectAll, use } from '../../../utils'
import { Arrow } from '../../feedback'

if (import.meta.env?.RD_THEME_DETAILS) {
  addUiCSS(import.meta.env.RD_THEME_DETAILS, 'details')
}

export const detailsStyles = {
  root: import.meta.env?.RD_THEME_DETAILS__ROOT,
  summary: import.meta.env?.RD_THEME_DETAILS__SUMMARY,
}

/** Props for `<Details>`: native details props without `open` and `ontoggle`. */
export type DetailsProps = Merge<
  HTMLProps<'details'>,
  {
    /** Open state. Defaults to an internal `Slot` that starts closed. */
    opened?: ObservableProp<boolean>
    /** Content of the `<summary>` element. */
    summary?: JSXElement
    /** Called when the block requests a new open state. */
    onToggle?: (opened: boolean) => void
  }
>

/**
 * Disclosure block built on the native `<details>` and `<summary>` elements.
 * Renders `children` directly inside `<details>` after `<summary>`.
 */
export function DetailsComponent ({
  opened,
  summary,
  onToggle,
  children,
  class: className,
  ...props
}: DetailsProps) {
  const root = injectAll([detailsStyles.root, className], classes)
  const setOpened = getSlotEvent(opened, onToggle)

  const handleToggle = (e: Event) => {
    const next = (e.currentTarget as HTMLDetailsElement).open

    if (opened === undefined || next !== use(opened)) {
      setOpened?.(next)
    }
  }

  return (
    <details
      {...props}
      open={opened}
      class={root}
      ontoggle={handleToggle}
    >
      <summary class={detailsStyles.summary}>
        <Arrow />
        {summary}
      </summary>
      {children}
    </details>
  )
}

export const Details = import.meta.env?.RD_UI_DETAILS
  ? import.meta.require?.(import.meta.env.RD_UI_DETAILS).Details as typeof DetailsComponent
  : DetailsComponent
