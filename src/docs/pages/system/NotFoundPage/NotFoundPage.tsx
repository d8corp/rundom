import { Button, Link, Typography } from '../../../../ui'
import { Page, Title } from '../../../ui'
import styles from './NotFoundPage.scss'

export default function NotFoundPage () {
  return (
    <Page justify='center' align='center' class={styles.root}>
      <Typography class={styles.content}>
        <Title class={styles.h1}>404</Title>
        <h2>Page Not Found</h2>
        <p>
          The page you're looking for doesn't exist.
        </p>
        <Button as={Link} color='accent' view='filled' size='l' href='/'>
          Go Home
        </Button>
      </Typography>
    </Page>
  )
}
