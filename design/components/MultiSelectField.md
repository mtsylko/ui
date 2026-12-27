Picks several options of a short fixed list. The button shows the picked ones, and the list stays open between picks.

- `options` are plain strings and `renderOption` draws one, as in `SelectField`.
- `onChange` gets the picks in the order of the options, whatever the order of the clicks.
- For many options, or free text, use `MultipleSelect`, which shows each value as a chip.
- The words for an empty list come from `UiLabelsProvider`.
