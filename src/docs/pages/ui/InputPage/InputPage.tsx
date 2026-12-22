import type { HighlightExamples } from '@docs/ui'
import { Slot } from 'rune-hub'

import { Show } from '../../../../components'
import { message } from '../../../../helpers'
import {
  Body,
  Button,
  Card,
  CopyIcon,
  Description,
  Divider, Field,
  Flex,
  Input, Label,
  SearchIcon,
  Text,
  Toggle,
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
      <Input />
    ),
    placeholder: (
      <Input placeholder='Enter text' />
    ),
    size: (
      <Flex vertical gap={8}>
        <Input size='s' placeholder='Enter text' />
        <Input size='m' placeholder='Enter text' />
        <Input size='l' placeholder='Enter text' />
      </Flex>
    ),
    value: (
      <Flex vertical gap={8}>
        <Input placeholder='Input 1' value={inputValue} />
        <Input placeholder='Input 2' value={inputValue} />
      </Flex>
    ),
    clearable: (
      <Input clearable placeholder='Enter text' />
    ),
    beforeAfter: (
      <Input
        after={<CopyIcon />}
        before={<SearchIcon />}
        placeholder='Search components'
        clearable
      />
    ),
    disabled: (
      <Flex vertical gap={8}>
        <Input placeholder='Enter your name' value='Mike' disabled={isDisabled} />
        <Flex element='label' gap={8}>
          <Toggle checked={isDisabled} />
          disabled
        </Flex>
      </Flex>
    ),
    readonly: (
      <Flex vertical gap={8}>
        <Input placeholder='Enter your name' value='Mike' readonly={readonly} />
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
          <Input autofocus={500} placeholder='Focused after 500 ms' />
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
        <Input name='name' placeholder='Name' />
        <Button view='filled' type='submit'>Submit</Button>
      </Flex>
    ),
    required: (
      <Flex element='form' vertical gap={8} onsubmit={submitForm}>
        <Input required name='name' placeholder='Name' />
        <Button view='filled' type='submit'>Submit</Button>
      </Flex>
    ),
    onChange: (
      <Flex vertical gap={8}>
        <Input
          placeholder='Example: Mike Deight'
          value={() => surname.value ? `${name.value} ${surname.value}` : name.value}
          onChange={updateName}
        />
        <Text>Name: {name}</Text>
        <Text>Surname: {surname}</Text>
      </Flex>
    ),
    inputRef: (
      <Flex gap={8} align='center'>
        <Input inputRef={inputRef} placeholder='Name' />
        <Button onclick={focusInput}>Focus input</Button>
      </Flex>
    ),
    maxLength: (
      <Input
        maxLength={10}
        value={maxLengthValue}
        placeholder='Max 10 characters'
        after={() => `${maxLengthValue.value.length}/10`}
      />
    ),
    type: (
      <Flex vertical gap={8}>
        <Input type='email' placeholder='jane@example.com' />
        <Input type='password' placeholder='Password' />
      </Flex>
    ),
    field: (
      <Flex gap={16} vertical>
        <Field>
          <Label>API Key</Label>
          <Input placeholder='sk-...' />
          <Description>Your API key is encrypted and stored securely.</Description>
        </Field>
        <Divider />
        <Card size='l'>
          <Body vertical>
            <Flex align='start'>
              <Flex flex vertical>
                <Label>API Key</Label>
                <Description>Your API key is encrypted and stored securely.</Description>
              </Flex>
              <Input placeholder='sk-...    ' />
            </Flex>
            <Divider />
            <Flex align='start'>
              <Flex flex vertical>
                <Label>API Key</Label>
                <Description>Your API key is encrypted and stored securely.</Description>
              </Flex>
              <Input placeholder='                ' />
            </Flex>
          </Body>
        </Card>
      </Flex>
    ),
    inherited: (
      <Flex vertical gap={8}>
        <Input color='danger' placeholder='Danger' value='Mike' />
        <Input view='soft' color='primary' placeholder='Soft Primary' value='Mike' />
        <Input view='soft' color='danger' placeholder='Soft Danger' value='Mike' />
        <Input view='dashed' placeholder='Dashed' value='Mike' />
      </Flex>
    ),
  }

  return (
    <MarkdownTemplate text={description} examples={examples} />
  )
}
