import { Link } from './Link'

import { rundom } from '../../../rundom'
import { pushHistory } from '../../../utils'

afterEach(() => {
  pushHistory('/')
  document.body.innerHTML = ''
})

describe('BaseLink', () => {
  it('should work without props', async () => {
    rundom(<Link>home</Link>)

    expect(document.body.innerHTML).toBe('<a>home</a>')
  })

  it('should contain default props on external', async () => {
    rundom(<Link href='https://cantinc.com'>CANT inc.</Link>)

    expect(document.body.innerHTML)
      .toBe('<a href="https://cantinc.com" rel="noopener noreferrer nofollow" target="_blank">CANT inc.</a>')
  })

  it('should have self class', () => {
    rundom(
      <Link href='/' class='test'>
        CANT inc.
      </Link>,
    )

    expect(document.body.innerHTML).toBe('<a class="test" href="/" aria-current="page">CANT inc.</a>')
  })

  it('should keep class prop', () => {
    rundom(
      <Link href='/' class='test1 test2'>
        CANT inc.
      </Link>,
    )

    expect(document.body.innerHTML).toBe('<a class="test1 test2" href="/" aria-current="page">CANT inc.</a>')
  })

  it('should work with any search', async () => {
    rundom(
      <Link class='test' href='/test?phone=+7%20(999)%20999-99-99'>
        CANT inc.
      </Link>,
    )

    expect(document.body.innerHTML).toBe('<a class="test" href="/test?phone=+7%20(999)%20999-99-99">CANT inc.</a>')

    pushHistory('/test?phone=+7%20(999)%20999-99-99')

    expect(document.body.innerHTML)
      .toBe('<a class="test" href="/test?phone=+7%20(999)%20999-99-99" aria-current="page">CANT inc.</a>')
  })

  it('should match the path boundary', () => {
    rundom(
      <Link class='test' href='/ui/option'>
        Option
      </Link>,
    )

    pushHistory('/ui/options')

    expect(document.body.innerHTML).toBe('<a class="test" href="/ui/option">Option</a>')

    pushHistory('/ui/option')

    expect(document.body.innerHTML).toBe('<a class="test" href="/ui/option" aria-current="page">Option</a>')

    pushHistory('/ui/option/group')

    expect(document.body.innerHTML).toBe('<a class="test" href="/ui/option" aria-current="page">Option</a>')
  })

  it('should respect exact matching for aria-current', () => {
    rundom(
      <Link class='test' href='/ui/option' exact>
        Option
      </Link>,
    )

    pushHistory('/ui/option/group')

    expect(document.body.innerHTML).toBe('<a class="test" href="/ui/option">Option</a>')

    pushHistory('/ui/option')

    expect(document.body.innerHTML).toBe('<a class="test" href="/ui/option" aria-current="page">Option</a>')
  })
})
