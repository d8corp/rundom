import type { HighlightExamples } from '@docs/ui'
import { Slot } from 'rune-hub'

import { Show } from '../../../../components'
import { message } from '../../../../helpers'
import {
  Button, CopyIcon, Flex, Input, SearchIcon, Text, Toggle,
} from '../../../../ui'
import { Ref } from '../../../../utils'
import { MarkdownTemplate } from '../../../templates'
import description from './InputPage.md'

export default function InputPage () {
  const inputValue = new Slot(() => '')
  const isDisabled = new Slot(() => true)
  const readonly = new Slot(() => true)
  const autofocus = new Slot(() => false)
  const debouncedValue = new Slot(() => 'Nothing yet')
  const name = new Slot(() => '')
  const surname = new Slot(() => '')
  const inputRef = new Ref<HTMLInputElement>()
  const maxLengthValue = new Slot(() => '')

  const updateName = (value: string) => {
    const res = value.split(' ')

    name.set(res[0])
    surname.set(res[1] || '')
  }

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
      <Input
        after={<CopyIcon />}
        before={<SearchIcon />}
        placeholder='Search components'
        clearable
      />
    ),
    clearable: (
      <Input clearable label='Clearable' />
    ),
    disabled: (
      <Flex vertical gap={8}>
        <Input label='Name' value='Mike' disabled={isDisabled} />
        <Flex element='label' gap={8}>
          <Toggle checked={isDisabled} />
          disabled
        </Flex>
      </Flex>
    ),
    readonly: (
      <Flex vertical gap={8}>
        <Input label='Name' value='Mike' readonly={readonly} />
        <Flex element='label' gap={8}>
          <Toggle checked={readonly} />
          readonly
        </Flex>
      </Flex>
    ),
    autofocus: (
      <Flex vertical gap={8}>
        <Flex element='label' gap={8}>
          <Toggle checked={autofocus} />
          Show input
        </Flex>
        <Show when={autofocus}>
          <Input autofocus={500} label='Focused after 500 ms' />
        </Show>
      </Flex>
    ),
    debounce: (
      <Flex vertical gap={8}>
        <Input debounce={500} value={debouncedValue} placeholder='Type here...' clearable />
        Debounced value: {debouncedValue}
      </Flex>
    ),
    name: (
      <Flex element='form' vertical gap={8} onsubmit={submitForm}>
        <Input name='name' label='Name' />
        <Button view='filled' type='submit'>Submit</Button>
      </Flex>
    ),
    required: (
      <Flex element='form' vertical gap={8} onsubmit={submitForm}>
        <Input required name='name' label='Name' />
        <Button view='filled' type='submit'>Submit</Button>
      </Flex>
    ),
    onChange: (
      <Flex vertical gap={8}>
        <Input
          label='Name'
          value={() => surname.value ? `${name.value} ${surname.value}` : name.value}
          onChange={updateName}
        />
        <Text>Name: {name}</Text>
        <Text>Surname: {surname}</Text>
      </Flex>
    ),
    inputRef: (
      <Flex gap={8} align='center'>
        <Input inputRef={inputRef} label='Name' />
        <Button onclick={focusInput}>Focus input</Button>
      </Flex>
    ),
    maxLength: (
      <Input
        maxLength={10}
        value={maxLengthValue}
        label='Max 10 characters'
        after={<Text box='trim-both'>{() => `${maxLengthValue.value.length}/10`}</Text>}
      />
    ),
    type: (
      <Flex vertical gap={8}>
        <Input type='email' label='Email' placeholder='jane@example.com' />
        <Input type='password' label='Password' />
      </Flex>
    ),
    inherited: (
      <Flex vertical gap={8}>
        <Input color='danger' label='Danger' value='Mike' />
        <Input view='soft' color='primary' label='Soft Primary' value='Mike' />
        <Input view='soft' color='danger' label='Soft Danger' value='Mike' />
        <Input view='dashed' label='Dashed' value='Mike' />
      </Flex>
    ),
  }

  return (
    <MarkdownTemplate text={description} examples={examples} />
  )
}
