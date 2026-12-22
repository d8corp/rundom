import { type HTMLStyleProps, useStyles } from '../../../hooks'
import { addUiCSS } from '../../../utils'

if (import.meta.env?.RD_THEME_LABEL) {
  addUiCSS(import.meta.env.RD_THEME_LABEL, 'label')
}

export const labelStyles = {
  root: import.meta.env?.RD_THEME_LABEL__ROOT,
}

export type LabelStyles = typeof labelStyles

export interface LabelProps extends HTMLStyleProps<'span', LabelStyles> {

}

export function LabelComponent (props: LabelProps) {
  const styles = useStyles(labelStyles, props.class)

  return <span {...props} class={styles.root} />
}

export const Label = import.meta.env?.RD_UI_TITLE
  ? import.meta.require?.(import.meta.env.RD_UI_TITLE).Title as typeof LabelComponent
  : LabelComponent
