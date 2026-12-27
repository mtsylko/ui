Starts an action. One main button per view.

- `size="lg"` (36px high) in a page head and in an empty state. The default size (32px) in toolbars, dialogs and the save bar.
- `default` is the main action, `outline` the one beside it, `ghost` a quiet one or an icon button. `destructive` is the soft delete button on a page; the solid red one lives only in `Modal` with `tone="danger"`.
- An icon goes before the word, `size-3.5`, with `gap-1.5`. An icon-only button uses `icon-lg` and needs an `aria-label`.
- The word is a verb and names the thing: "Add plant", not "OK".
