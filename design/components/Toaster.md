Says how an action ended. Call `toast.success`, `toast.error` or `toast.warning`.

- One `Toaster` at the app's root: `position="bottom-right" richColors closeButton`, and `theme` set to the app's theme, or it stays light.
- Offer `Undo` instead of asking first when the action can be taken back.
- A form that can close before the answer comes: send it with `useSending`, and call its `followInMessage` on close.
- An error in one field belongs under that field, not here.
