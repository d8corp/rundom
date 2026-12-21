# Select

`<Select>` is a select field built on [\<Field>](/ui/field) and [\<Dropdown>](/ui/dropdown).
The field shows the current selection and opens a dropdown with a search input and an [\<Options>](/ui/options) list.

The search is external: `<Select>` reports the query through `onSearch` and renders the `values` it receives.
The component never filters or loads anything by itself, so the same API covers local filtering, a remote request, or lazy loading.
The dropdown clears the query and calls `onSearch` with an empty string every time it opens, so the list can return to its initial state.

**Extends: [\<Field>](/ui/field)**

| Prop                                  | Type                                      | Description                                                       |
|---------------------------------------|-------------------------------------------|-------------------------------------------------------------------|
| [**children**](#custom-value-and-rows) | `RenderOption<T>`                        | Replaces the default row renderer                                 |
| [**dropdownProps**](#dropdown-props)  | `SelectDropdownProps<T, M, K>`            | Extra props forwarded to the inner dropdown                       |
| [**key**](#custom-value-and-rows)     | `ForKey<T[]>`                             | Option identity: a field name or a function                       |
| [**multiple**](#multiple-selection)   | `ObservableProp<M>`                       | Allows selecting several values at once                           |
| [**placeholder**](#label-and-placeholder) | `ObservableProp<string>`              | Text shown in the field while nothing is selected                 |
| [**renderValue**](#custom-value-and-rows) | `(value: GetForKey<T, K>) => JSXElement` | Renders the selected value inside the field                   |
| [**search**](#search)                 | `ObservableProp<string>`                  | Current query of the search field                                 |
| [**searchDebounce**](#async-search)   | `ObservableProp<boolean \| number>`       | Debounces the query and `onSearch`; `true` uses the default delay |
| [**searchPlaceholder**](#searchplaceholder) | `ObservableProp<string>`            | Placeholder of the search field                                   |
| [**searchProps**](#searchprops)       | `SelectSearchProps`                       | Extra props forwarded to the search input                         |
| [**selected**](#selected)             | `ObservableProp<GetOptionValue<T, M, K>>` | Selection: a single value, or an array when `multiple` is `true`  |
| [**values**](#values)                 | `ObservableProp<T[]>`                     | Values to display; every value becomes a row                      |
| EXTEND                                |                                           |                                                                   |
| [**after**](#inheritance)             | `JSX.Element`                             | Content after the value; the dropdown arrow is used by default    |
| [**before**](#inheritance)            | `JSX.Element`                             | Content before the value, usually an icon                         |
| [**label**](#label-and-placeholder)   | `ObservableProp<string>`                  | Text label rendered inside the field                              |
| [**size**](#size)                     | `ObservableProp<SMLSize>`                 | Field and row size: `'s'`, `'m'` (default) or `'l'`               |
| EVENTS                                |                                           |                                                                   |
| [**onSearch**](#search)               | `(query: string) => void`                 | Called with the query after typing or debounce                    |
| [**onSelect**](#selected)             | `SelectOnSelect<T, M, K>`                 | Called after the selection changes                                |

In addition to the props listed above, `<Select>` accepts the other [\<Field>](/ui/field) props such as `color`, `view` and `interact`, plus the layout props inherited from [\<Box>](/ui/box).
The field always stays in the filled state, so the label does not overlap the selected value or the placeholder.

## Basic usage
---

```tsx
//! View
//> basic
//! Code
import { rundom, Select } from 'rundom'

rundom(
  <Select
    label='Fruit'
    values={['Apple', 'Banana', 'Cherry']}
  />
)
```

## Clearable
---

```tsx
//! View
//> clearable
//! Code
import { rundom, Select } from 'rundom'

rundom(
  <Select
    clearable
    label='Fruit'
    values={['Apple', 'Banana', 'Cherry']}
  />
)
```

## renderValue
---

```tsx
//! View
//> keyRenderValue
//! Code
import { rundom, Select } from 'rundom'

rundom(
  <Select
    clearable
    label='Fruit'
    values={['Apple', 'Banana', 'Cherry']}
  />
)
```

## Search
---

`<Select>` does not know how to search.
It provides the search input and reports the query through `onSearch`, while the list renders whatever `values` it receives.
A local filter is the simplest implementation:

```tsx
//! View
//> search
//! Code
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
    label='Fruit'
  />
)
```

## Label and placeholder
---

`label` is forwarded to the field and stays visible above the value.
`placeholder` is shown while nothing is selected:

```tsx
//! View
//> label
//! Code
import { rundom, Flex, Select } from 'rundom'

const fruits = ['Apple', 'Banana', 'Cherry', 'Dragon fruit']

rundom(
  <Flex vertical gap={8}>
    <Select values={fruits} label='Fruit' />
    <Select values={fruits} placeholder='Pick a fruit' />
  </Flex>
)
```

The default placeholder is `Select`. Both props are reactive, so the label or the placeholder can change with the state.

## Multiple selection
---

Set `multiple` to allow selecting several values at once. `selected` then holds an array, and clicking a row adds its value to the array or removes it:

```tsx
//! View
//> multiple
//! Code
import { rundom, Flex, Select, Text } from 'rundom'
import { Slot } from 'rune-hub'

const frameworks = ['Angular', 'React', 'Svelte', 'Vue']
const selected = new Slot<string[]>(() => ['React', 'Vue'])

rundom(
  <Flex vertical gap={8} align='start'>
    <Select values={frameworks} selected={selected} multiple label='Frameworks' />
    <Text>Selected: {() => selected.value.join(', ') || 'none'}</Text>
  </Flex>
)
```

The dropdown stays open in multiple mode, so several rows can be toggled without reopening it.
The field shows the selected values separated by commas; use [renderValue](#custom-value-and-rows) to change how each value is displayed.

## Inheritance
---

## Theme
---

### Replacing the component

Set `RD_UI_SELECT` to a module alias to replace the component implementation. The value is taken from the `Select` export of that module:

```tsx
//! .env
RD_UI_SELECT='@theme/select'
//! theme/select.tsx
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
