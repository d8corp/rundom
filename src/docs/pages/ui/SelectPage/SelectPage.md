# Select

`<Select>` is a select field built on [\<Box>](/ui/box) and [\<Dropdown>](/ui/dropdown).
The field shows the current selection and opens a dropdown with a search input and an [\<Options>](/ui/options) list.

The search is external: `<Select>` reports the query through `onSearch` and renders the `values` it receives.
The component never filters or loads anything by itself, so the same API covers local filtering, a remote request, or lazy loading.
The dropdown clears the query and calls `onSearch` with an empty string every time it opens, so the list can return to its initial state.

**Extends: [\<Box>](/ui/box)**

| Prop                                  | Type                                      | Description                                                       |
|---------------------------------------|-------------------------------------------|-------------------------------------------------------------------|
| [**children**](#custom-value-and-rows) | `JSXElement`                             | Content rendered in the field for the selected value              |
| [**clearable**](#clearable)           | `ObservableProp<boolean>`                 | Shows a clear button while a value is selected                    |
| **dropdownProps**                     | `SelectDropdownProps<T, M, K>`            | Extra props forwarded to the inner dropdown                       |
| [**key**](#custom-value-and-rows)     | `ForKey<T[]>`                             | Option identity: a field name or a function                       |
| [**multiple**](#multiple-selection)   | `ObservableProp<M>`                       | Allows selecting several values at once                           |
| [**placeholder**](#placeholder)       | `ObservableProp<string>`                  | Text shown in the field while nothing is selected                 |
| [**renderOption**](#custom-value-and-rows) | `RenderOption<T>`                    | Renders every row of the list                                     |
| [**search**](#search)                 | `ObservableProp<string>`                  | Current query of the search field                                 |
| **searchable**                        | `ObservableProp<boolean>`                 | Enables the search input; detected from `search` or `onSearch`    |
| [**searchDebounce**](#search)         | `ObservableProp<boolean \| number>`       | Debounces the query and `onSearch`; `true` uses the default delay |
| **selected**                          | `ObservableProp<GetOptionValue<T, M, K>>` | Selection: a single value, or an array when `multiple` is `true`  |
| **values**                            | `ObservableProp<T[]>`                     | Values to display; every value becomes a row                      |
| EXTEND                                |                                           |                                                                   |
| **size**                              | `ObservableProp<SMLSize>`                 | Box and row size: `'s'`, `'m'` (default) or `'l'`                 |
| EVENTS                                |                                           |                                                                   |
| [**onSearch**](#search)               | `(query: string) => void`                 | Called with the query after typing or debounce                    |
| **onSelect**                          | `SelectOnSelect<T, M, K>`                 | Called after the selection changes                                |

In addition to the props listed above, `<Select>` accepts the other [\<Box>](/ui/box) props such as `color`, `view`, `level` and `interact`.

## Basic usage
---

```:basic View
Unknown example: basic
```
```tsx Code
import { rundom, Select } from 'rundom'

rundom(
  <Select
    placeholder='Pick a fruit'
    values={['Apple', 'Banana', 'Cherry']}
  />
)
```

## Clearable
---

```:clearable View
Unknown example: clearable
```
```tsx Code
import { rundom, Select } from 'rundom'

rundom(
  <Select
    clearable
    placeholder='Pick a fruit'
    values={['Apple', 'Banana', 'Cherry']}
  />
)
```

## Placeholder
---

The `placeholder` is shown while nothing is selected. The default placeholder is `Select`:

```:placeholder View
Unknown example: placeholder
```
```tsx Code
import { rundom, Flex, Select } from 'rundom'

const fruits = ['Apple', 'Banana', 'Cherry', 'Dragon fruit', 'Elderberry', 'Fig', 'Grape', 'Kiwi', 'Lemon', 'Mango']

rundom(
  <Flex vertical gap={8}>
    <Select values={fruits} clearable />
    <Select values={fruits} placeholder='Pick a fruit' clearable />
    <Select values={fruits} onSearch={() => {}} placeholder='Search or pick a fruit' clearable />
  </Flex>
)
```

## Search
---

`<Select>` does not know how to search.
It provides the search input and reports the query through `onSearch`, while the list renders whatever `values` it receives.
A local filter is the simplest implementation:

```:search View
Unknown example: search
```
```tsx Code
import { rundom, Select } from 'rundom'
import { Slot } from 'rune-hub'

const fruits = ['Apple', 'Banana', 'Cherry', 'Dragon fruit', 'Elderberry', 'Fig', 'Grape', 'Kiwi', 'Lemon', 'Mango']
const search = new Slot(() => '')

const searchValues = new Slot(() => {
  return search.value ? fruits.filter(fruit => fruit.toLowerCase().includes(search.value.toLowerCase())) : fruits
})

rundom(
  <Select
    values={searchValues}
    search={search}
    placeholder='Pick a fruit'
  />
)
```

Passing `search` or `onSearch` enables the search input automatically; set `searchable` explicitly to control it yourself.
Use `searchDebounce` or `debounce` to delay query updates.

## Custom value and rows
---

By default the field renders the selected values as text and every row as a stringified value.
Pass `key` when values are objects, `renderOption` to customize the rows and `children` to customize the content shown in the field:

```:keyRenderValue View
Unknown example: keyRenderValue
```
```tsx Code
import { rundom, Box, CloseIcon, Flex, For, Option, Select, Text } from 'rundom'
import { Slot } from 'rune-hub'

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

rundom(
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
)
```

## Multiple selection
---

Set `multiple` to allow selecting several values at once. `selected` then holds an array, and clicking a row adds its value to the array or removes it:

```:multiple View
Unknown example: multiple
```
```tsx Code
import { rundom, Flex, Select, Text } from 'rundom'
import { Slot } from 'rune-hub'

const frameworks = ['Angular', 'React', 'Svelte', 'Vue']
const selected = new Slot<string[]>(() => ['React', 'Vue'])

rundom(
  <Flex vertical gap={8} align='start'>
    <Select values={frameworks} selected={selected} multiple onSearch={() => {}} />
    <Text>Selected: {() => selected.value.join(', ') || 'none'}</Text>
  </Flex>
)
```

The dropdown stays open in multiple mode, so several rows can be toggled without reopening it.
The field shows the selected values separated by commas; use `children` to change how the selected value is displayed.

## Theme
---

### Replacing the component

Set `RD_UI_SELECT` to a module alias to replace the component implementation. The value is taken from the `Select` export of that module:

```tsx .env
RD_UI_SELECT='@theme/select'
```
```tsx theme/select.tsx
import { SelectComponent, SelectProps } from 'rundom'

export function Select (props: SelectProps) {
  return <SelectComponent {...props} data-testid='select' />
}
```

## What's Next?
---

- Explore [\<Dropdown>](/ui/dropdown) for the popup and option list behind the select
- Learn about [\<Options>](/ui/options) and [\<Option>](/ui/option) to customize the list and its rows
- Read about [\<Input>](/ui/input) for the search field
- Review [State Management](/state-management) to connect the search to an API
