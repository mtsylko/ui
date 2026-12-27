A label, a control and its error, stacked.

- One label for each control, above it. No help text under a field: say it in the label or in the error.
- On an error, set `data-invalid` on `Field`, `aria-invalid` and `aria-describedby` on the control. The text says what to enter.
- Fields sit in a grid with `gap-4`: two columns from 768px, one below.
