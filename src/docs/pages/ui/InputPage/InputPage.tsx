import type { HighlightExamples } from '@docs/ui'
import { set, Slot, slot } from 'rune-hub'

import { Show } from '../../../../components'
import { message } from '../../../../helpers'
import {
  Button, CopyIcon, Flex, Input, SearchIcon, Text,
} from '../../../../ui'
import { Ref } from '../../../../utils'
import { MarkdownTemplate } from '../../../templates'
import description from './InputPage.md'

export default function InputPage () {
  const inputValue = new Slot(() => '')
  const clearableValue = new Slot(() => 'Clear me')
  const autofocusVisible = new Slot(() => false)
  const debouncedValue = new Slot(() => 'Nothing yet')
  const query = () => ''
  const inputRef = new Ref<HTMLInputElement>()

  const toggleAutofocus = () => autofocusVisible.set(!autofocusVisible.value)
  const updateDebounced = (value: string) => debouncedValue.set(value)
  const updateQuery = (value: string) => set(query, value)
  const focusInput = () => inputRef.value?.focus()

  const submitForm = (e: SubmitEvent) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget as HTMLFormElement)
    message(`Name: ${data.get('name') || 'empty'}`)
  }

  const examples: HighlightExamples = {
    basic: (
      <Input label='Label' />
    ),
    size: (
      <Flex vertical gap={8}>
        <Input size='s' />
        <Input size='m' />
        <Input size='l' />
      </Flex>
    ),
    label: (
      <Flex vertical gap={8}>
        <Input size='s' label='Label s' />
        <Input size='m' label='Label m' />
        <Input size='l' label='Label l' />
      </Flex>
    ),
    value: (
      <Flex vertical gap={8}>
        <Input label='Input 1' value={inputValue} />
        <Input label='Input 2' value={inputValue} />
      </Flex>
    ),
    placeholder: (
      <Flex vertical gap={8}>
        <Input size='s' placeholder='jane@example.com' />
        <Input size='m' placeholder='jane@example.com' />
        <Input size='l' placeholder='jane@example.com' />
      </Flex>
    ),
    beforeAfter: (
      <Flex vertical gap={8}>
        <Input before={<SearchIcon />} placeholder='Search components' />
        <Input after={<CopyIcon />} value='rundom' />
      </Flex>
    ),
    clearable: (
      <Flex vertical gap={8}>
        <Input clearable label='Clearable' value={clearableValue} />
        <Input clearable label='Type to clear' />
      </Flex>
    ),
    autofocus: (
      <Flex vertical gap={8}>
        <Button onclick={toggleAutofocus}>Toggle input</Button>
        <Show when={autofocusVisible}>
          <Input autofocus={500} label='Focused after 500 ms' />
        </Show>
      </Flex>
    ),
    debounce: (
      <Flex vertical gap={8}>
        <Input debounce={500} onChange={updateDebounced} placeholder='Type here...' />
        <Text>Debounced value: {debouncedValue}</Text>
      </Flex>
    ),
    name: (
      <Flex element='form' vertical gap={8} onsubmit={submitForm}>
        <Input name='name' label='Name' />
        <Button view='filled' type='submit'>Submit</Button>
      </Flex>
    ),
    onChange: (
      <Flex vertical gap={8}>
        <Input
          label='Search'
          placeholder='Type a query'
          value={query}
          onChange={updateQuery}
        />
        <Text>Query: {slot(query)}</Text>
      </Flex>
    ),
    inputRef: (
      <Flex gap={8} align='center'>
        <Input inputRef={inputRef} label='Name' />
        <Button onclick={focusInput}>Focus input</Button>
      </Flex>
    ),
  }

  return (
    <MarkdownTemplate text={description} examples={examples} />
  )
}
