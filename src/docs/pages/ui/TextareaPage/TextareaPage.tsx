import type { HighlightExamples } from '@docs/ui'
import { Slot } from 'rune-hub'

import { Show } from '../../../../components'
import { message } from '../../../../helpers'
import {
  Button, CopyIcon, Flex, SearchIcon, Text, Textarea, Toggle,
} from '../../../../ui'
import { Ref } from '../../../../utils'
import { MarkdownTemplate } from '../../../templates'
import description from './TextareaPage.md'

export default function TextareaPage () {
  const textareaValue = new Slot(() => '')
  const isDisabled = new Slot(() => true)
  const readonly = new Slot(() => true)
  const autofocus = new Slot(() => false)
  const debouncedValue = new Slot(() => 'Nothing yet')
  const name = new Slot(() => '')
  const surname = new Slot(() => '')
  const textareaRef = new Ref<HTMLTextAreaElement>()
  const maxLengthValue = new Slot(() => '')

  const updateName = (value: string) => {
    const res = value.split(' ')

    name.set(res[0])
    surname.set(res[1] || '')
  }

  const focusTextarea = () => textareaRef.value?.focus()

  const submitForm = (e: SubmitEvent) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget as HTMLFormElement)
    message(`Name: ${data.get('name') || 'empty'}`)
  }

  const examples: HighlightExamples = {
    basic: (
      <Textarea label='Label' maxHeight={120} />
    ),
    size: (
      <Flex vertical gap={8}>
        <Textarea size='s' />
        <Textarea size='m' />
        <Textarea size='l' />
      </Flex>
    ),
    label: (
      <Flex vertical gap={8}>
        <Textarea size='s' label='Label s' />
        <Textarea size='m' label='Label m' />
        <Textarea size='l' label='Label l' />
      </Flex>
    ),
    value: (
      <Flex vertical gap={8}>
        <Textarea label='Textarea 1' value={textareaValue} />
        <Textarea label='Textarea 2' value={textareaValue} />
      </Flex>
    ),
    placeholder: (
      <Flex vertical gap={8}>
        <Textarea size='s' placeholder='Tell us about yourself...' />
        <Textarea size='m' placeholder='Tell us about yourself...' />
        <Textarea size='l' placeholder='Tell us about yourself...' />
      </Flex>
    ),
    resize: (
      <Flex vertical gap={8}>
        <Textarea placeholder='None' resize='none' />
        <Textarea placeholder='Vertical' resize='vertical' />
        <Flex gap={8} align='start'>
          <Textarea placeholder='Both' resize='both' />
          <Textarea placeholder='Horizontal' resize='horizontal' />
        </Flex>
      </Flex>
    ),
    width: (
      <Flex vertical gap={8}>
        <Flex gap={8}>
          <Textarea placeholder='width={160} height={80}' width={160} height={80} />
          <Textarea placeholder='minWidth={160} minHeight={80}' minWidth={160} minHeight={80} />
        </Flex>
        <Textarea
          placeholder='min: 80px, max: 160px'
          minHeight={80}
          maxHeight={160}
        />
        <Textarea
          placeholder='min: 2 rows, max: 6 rows'
          minHeight='calc(var(--box-size) + 1lh)'
          maxHeight='calc(var(--box-size) + 5lh)'
        />
        <Textarea
          label='Resize and max height'
          maxHeight={220}
          resize='vertical'
        />
      </Flex>
    ),
    clearable: (
      <Textarea clearable label='Clearable' />
    ),
    beforeAfter: (
      <Textarea
        after={<CopyIcon />}
        before={<SearchIcon />}
        placeholder='Search components'
        clearable
      />
    ),
    disabled: (
      <Flex vertical gap={8}>
        <Textarea label='Name' value='Mike' disabled={isDisabled} />
        <Flex element='label' gap={8}>
          <Toggle checked={isDisabled} />
          disabled
        </Flex>
      </Flex>
    ),
    readonly: (
      <Flex vertical gap={8}>
        <Textarea label='Name' value='Mike' readonly={readonly} />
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
          Show textarea
        </Flex>
        <Show when={autofocus}>
          <Textarea autofocus={500} label='Focused after 500 ms' />
        </Show>
      </Flex>
    ),
    debounce: (
      <Flex vertical gap={8}>
        <Textarea debounce={500} value={debouncedValue} placeholder='Type here...' clearable />
        Debounced value: {debouncedValue}
      </Flex>
    ),
    name: (
      <Flex element='form' vertical gap={8} onsubmit={submitForm}>
        <Textarea name='name' label='Name' />
        <Button view='filled' type='submit'>Submit</Button>
      </Flex>
    ),
    required: (
      <Flex element='form' vertical gap={8} onsubmit={submitForm}>
        <Textarea required name='name' label='Name' />
        <Button view='filled' type='submit'>Submit</Button>
      </Flex>
    ),
    onChange: (
      <Flex vertical gap={8}>
        <Textarea
          label='Name'
          value={() => surname.value ? `${name.value} ${surname.value}` : name.value}
          onChange={updateName}
        />
        <Text>Name: {name}</Text>
        <Text>Surname: {surname}</Text>
      </Flex>
    ),
    textareaRef: (
      <Flex gap={8} align='center'>
        <Textarea textareaRef={textareaRef} placeholder='Name' />
        <Button onclick={focusTextarea}>Focus textarea</Button>
      </Flex>
    ),
    maxLength: (
      <Textarea
        maxLength={10}
        value={maxLengthValue}
        label='Max 10 characters'
        after={(
          <Text lineHeight='1em'>
            {() => `${maxLengthValue.value.length}/10`}
          </Text>
        )}
      />
    ),
    inherited: (
      <Flex vertical gap={8}>
        <Textarea color='danger' label='Danger' value='Mike' />
        <Textarea view='soft' color='primary' label='Soft Primary' value='Mike' />
        <Textarea view='soft' color='danger' label='Soft Danger' value='Mike' />
        <Textarea view='dashed' label='Dashed' value='Mike' />
      </Flex>
    ),
  }

  return (
    <MarkdownTemplate text={description} examples={examples} />
  )
}
