import { Slot } from 'rune-hub'

import { Details } from './Details'

import { rundom } from '../../../rundom'

const flush = async (time?: number) => {
  await new Promise(resolve => setTimeout(resolve, time))
}

afterEach(() => {
  document.body.innerHTML = ''
})

describe('Details', () => {
  it('renders native details, summary, arrow and children without wrappers', () => {
    rundom(
      <Details summary='Summary' class='custom'>
        <span>Content</span>
      </Details>,
    )

    const details = document.querySelector('details')!
    const summary = details.querySelector('summary')!

    expect(details.className).toBe('custom')
    expect(summary.textContent).toBe('Summary')
    expect(summary.firstElementChild?.tagName).toBe('SPAN')
    expect(details.children.length).toBe(2)
    expect(details.children[1].tagName).toBe('SPAN')
    expect(details.open).toBe(false)
  })

  it('toggles the internal state on summary click', async () => {
    const changes: boolean[] = []

    rundom(
      <Details summary='Summary' onToggle={value => changes.push(value)}>
        Content
      </Details>,
    )

    const details = document.querySelector('details')!
    const summary = details.querySelector('summary')!

    summary.click()
    await flush()

    expect(details.open).toBe(true)
    expect(changes).toEqual([true])

    summary.click()
    await flush()

    expect(details.open).toBe(false)
    expect(changes).toEqual([true, false])
  })

  it('uses a controlled Slot for the open state', async () => {
    const opened = new Slot(() => false)
    const changes: boolean[] = []

    rundom(
      <Details summary='Summary' opened={opened} onToggle={value => changes.push(value)}>
        Content
      </Details>,
    )

    const details = document.querySelector('details')!
    const summary = details.querySelector('summary')!

    opened.set(true)
    await flush()
    expect(details.open).toBe(true)

    opened.set(false)
    await flush()
    expect(details.open).toBe(false)

    summary.click()
    await flush()
    expect(opened.value).toBe(true)
    expect(details.open).toBe(true)
    expect(changes).toEqual([true])
  })

  it('works with a read-only observable and onToggle', async () => {
    const model = new Slot(() => false)
    const opened = () => model.value
    const changes: boolean[] = []

    const handleToggle = (value: boolean) => {
      changes.push(value)
      model.set(value)
    }

    rundom(
      <Details summary='Summary' opened={opened} onToggle={handleToggle}>
        Content
      </Details>,
    )

    const details = document.querySelector('details')!
    const summary = details.querySelector('summary')!

    summary.click()
    await flush()

    expect(model.value).toBe(true)
    expect(details.open).toBe(true)
    expect(changes).toEqual([true])
  })

  it('keeps a read-only observable unchanged when onToggle ignores the request', async () => {
    const model = new Slot(() => false)
    const opened = () => model.value
    const changes: boolean[] = []

    rundom(
      <Details summary='Summary' opened={opened} onToggle={value => changes.push(value)}>
        Content
      </Details>,
    )

    const details = document.querySelector('details')!
    const summary = details.querySelector('summary')!

    summary.click()
    await flush()

    expect(model.value).toBe(false)
    expect(details.open).toBe(false)
    expect(changes).toEqual([true])
  })

  it('treats a static boolean as read-only', async () => {
    const changes: boolean[] = []

    rundom(
      <Details summary='Summary' opened onToggle={value => changes.push(value)}>
        Content
      </Details>,
    )

    const details = document.querySelector('details')!
    const summary = details.querySelector('summary')!

    expect(details.open).toBe(true)

    summary.click()
    await flush()

    expect(details.open).toBe(true)
    expect(changes).toEqual([false])
  })

  it('syncs the state when details is toggled natively', async () => {
    const opened = new Slot(() => false)
    const changes: boolean[] = []

    rundom(
      <Details summary='Summary' opened={opened} onToggle={value => changes.push(value)}>
        Content
      </Details>,
    )

    const details = document.querySelector('details')!
    const summary = details.querySelector('summary')!

    details.open = true
    await flush()

    expect(opened.value).toBe(true)
    expect(changes).toEqual([true])

    summary.click()
    await flush()

    expect(opened.value).toBe(false)
    expect(details.open).toBe(false)
    expect(changes).toEqual([true, false])
  })
})
