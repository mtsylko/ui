Picks one of a known list. `ClearableSelectField` adds a cross for a field that may be empty.

- You provide `options`, `value` and `onChange`. An option is a plain string, the value itself, never a `{ value, label }` pair.
- `renderOption` draws an option, in the list and as the picked value: an icon beside the word, or a word that differs from the value.
- For a list in parts, pass `{ label, options }` groups among the options.
- `addNew` puts a last row in the list that opens your way to add an option.
- Use `ClearableSelectField` with a `clearLabel` for an optional field, `SelectField` for a required one. Clearing gives an empty string.
- For a list people search in, use `SearchComboboxField`.
