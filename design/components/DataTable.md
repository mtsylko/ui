The list on desktop: sorting, column widths, pinned columns, grouping and picking rows.

- You provide the columns and the rows, already sorted. `useDataTable` makes the table and `useTableLayout` remembers the widths and hidden columns under a `storageKey`.
- One column has `meta: { fill: true }` and takes the free width. Figures have `meta: { align: 'center' }` and the class `num`.
- The first column names the record. Its title has `ROW_OPENER`, and a click anywhere on the row opens it.
- It fills the height it is given and scrolls inside its own frame.
