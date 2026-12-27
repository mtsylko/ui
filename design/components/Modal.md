The one dialog: a title, a body, Cancel and one confirm button.

- Use it for a short choice or one or two fields. A longer form is a page.
- The title names the action, and the confirm button repeats its verb.
- You provide `open`, `onConfirm` and `onCancel`. Cancel, the cross and Escape all call `onCancel`. Set `confirmPending` while it runs.
- Focus starts on Cancel. Pass `initialFocus` when the first field should have it.
