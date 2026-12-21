import type { HighlightExamples } from '@docs/ui'
import { Slot } from 'rune-hub'

import { For } from '../../../../components'
import { Box, CloseIcon, Flex, Option, Select, Text } from '../../../../ui'
import { MarkdownTemplate } from '../../../templates'
import description from './SelectPage.md'

export default function SelectPage () {
  const fruits = ['Apple', 'Banana', 'Cherry', 'Dragon fruit', 'Elderberry', 'Fig', 'Grape', 'Kiwi', 'Lemon', 'Mango']

  const frameworks = ['Angular', 'React', 'Svelte', 'Vue']
  const selectedFrameworks = new Slot<string[]>(() => ['React', 'Vue'])

  const search = new Slot(() => '')

  const searchValues = new Slot(() => {
    return search.value ? fruits.filter(fruit => fruit.toLowerCase().includes(search.value.toLowerCase())) : fruits
  })

  interface City {
    id: string
    name: string
    country: string
  }

  const cities: City[] = [
    { id: 'amsterdam', name: 'Amsterdam', country: 'Netherlands' },
    { id: 'berlin', name: 'Berlin', country: 'Germany' },
    { id: 'lisbon', name: 'Lisbon', country: 'Portugal' },
    { id: 'london', name: 'London', country: 'UK' },
    { id: 'madrid', name: 'Madrid', country: 'Spain' },
    { id: 'paris', name: 'Paris', country: 'France' },
    { id: 'prague', name: 'Prague', country: 'Czechia' },
    { id: 'rome', name: 'Rome', country: 'Italy' },
    { id: 'tokyo', name: 'Tokyo', country: 'Japan' },
    { id: 'vienna', name: 'Vienna', country: 'Austria' },
  ]

  const cityMap: Record<string, City> = cities.reduce((r, v) => {
    r[v.id] = v

    return r
  }, {} as Record<string, City>)

  const selectedCity = new Slot<string[]>(() => [])

  const examples: HighlightExamples = {
    basic: (
      <Select
        label='Fruit'
        values={['Apple', 'Banana', 'Cherry']}
      />
    ),
    clearable: (
      <Select
        clearable
        label='Fruit'
        values={['Apple', 'Banana', 'Cherry']}
      />
    ),
    search: (
      <Select
        values={searchValues}
        search={search}
        label='Fruit'
      />
    ),
    label: (
      <Flex vertical gap={8}>
        <Select values={fruits} label='Fruit' clearable />
        <Select values={fruits} placeholder='Pick a fruit' clearable />
        <Select values={fruits} label='Fruit' placeholder='Pick a fruit' clearable />
        <Select values={fruits} onSearch={() => {}} label='Fruit' clearable />
        <Select values={fruits} onSearch={() => {}} placeholder='Pick a fruit' clearable />
        <Select values={fruits} onSearch={() => {}} label='Fruit' placeholder='Pick a fruit' clearable />
      </Flex>
    ),
    multiple: (
      <Flex vertical gap={8} align='start'>
        <Select onSearch={() => {}} values={frameworks} selected={selectedFrameworks} multiple label='Frameworks' />
        <Text>Selected: {() => selectedFrameworks.value.join(', ') || 'none'}</Text>
      </Flex>
    ),
    keyRenderValue: (
      <Flex vertical gap={8} align='start'>
        <Select
          values={cities}
          selected={selectedCity}
          multiple
          placeholder='Select City'
          key='id'
          searchable
          clearable
          renderOption={({ props, value }) => <Option {...props} children={() => value.name} />}
        >
          <For of={selectedCity}>
            {(id) => (
              <Box gap={2}>
                {cityMap[id].name}
                <CloseIcon
                  onclick={e => {
                    e.preventDefault()
                    e.stopPropagation()
                    selectedCity.set(selectedCity.raw.filter(v => v !== id))
                  }}
                />
              </Box>
            )}
          </For>
        </Select>
        <Text>Selected: [{() => selectedCity.value.join(', ')}]</Text>
      </Flex>
    ),
  }

  return <MarkdownTemplate text={description} examples={examples} />
}
