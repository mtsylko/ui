This library draws calm work screens: lists, forms and short dialogs. The page is `warm-bg`, the content sits on `warm-surface` with a `warm-line` border, and one accent, `clay`, marks the main action. Keep it that quiet: a screen has one accent button, no gradients, no illustrations and no decorative colour.

## Colour

- Use the roles in markup: `bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-primary`. Never write a hex value.
- `clay` marks the main button, links, the active tab and ticked boxes. Do not use it for decoration or for large areas.
- `clay-soft` with `clay-ink` marks what is picked: an option, the counter of the active tab.
- Text has three levels: `ink` for content, `ink-2` for menu items and inactive tabs, `ink-3` for captions and table heads.
- `warm-line` only divides. A border that people must see to use a control, such as a checkbox, is `warm-line-2`, and it goes on `warm-surface`. In dark it is too weak on `warm-surface-2`.
- Red text and icons use `danger-ink`. The solid `danger` fill, with white text, is only for the confirm button that deletes or discards.
- `text-destructive` is drawn with `danger-ink` too. The `destructive` role itself is for soft red fills, borders and rings.
- A state is always a word. Colour only supports it.

### Another palette

Change the raw colours, not the roles, and give each one a light and a dark value: `warm-bg`, `warm-surface`, `warm-surface-2`, `warm-line`, `warm-line-2`, `ink`, `ink-2`, `ink-3`, `clay`, `clay-hover`, `clay-soft`, `clay-ink`, `shadow-tint`. Every component follows.

- Keep text at 4.5 to 1 or more on all three surfaces, and `warm-line-2` at 3 to 1 on `warm-surface`.
- Check `primary-foreground` on `clay` first. In dark it is the page colour, so a dark accent needs a light text there.
- `shadow-popover` has its tint written in. Rewrite it with the new `shadow-tint`.
- The green and yellow of `Badge` and of the toasts do not follow the palette.

## Type

- One face for everything: Golos Text. JetBrains Mono is only for code and addresses to copy.
- Headings are weight 500: `text-2xl` for the page title, `text-xl` for a dialog title, with `tracking-display`. Every heading sets its own size, since the library gives it none.
- All other text is 14px or smaller: `text-sm` for content, `text-xs` for captions. Set a name apart with weight 500, not with size.
- Figures in columns, dates and money have the class `num`, so digits line up. Centre a column of figures.
- A caption is one phrase. Do not join facts with dots.

## Space and shape

- Everything on a page starts on the same line, `page-gutter`: 1.75rem from 640px, 1rem below. Use `px-(--page-gutter)`, never a number.
- Between blocks `space-4`, between fields `space-4`, between buttons `space-2`, inside a card `space-7.5`.
- Buttons in a page head are 36px high, controls in a toolbar 32px. On a phone, a row in a sheet is 48px.
- Radius grows with size: `radius-sm` and `radius-md` for controls, `radius` for menus, `radius-xl` for a list, `radius-2xl` for a card and a dialog. Add no other radius.
- Only what floats has a shadow: menus, popovers, the selection bar and dialogs. A card has a border instead.
- Never put a frame inside a frame. Divide a card with a line, not with another box.

## Layout

The element around a page has a fixed height, `flex h-svh flex-col overflow-hidden`, so the title stays while the content scrolls.

| Page | Built from | Example |
| --- | --- | --- |
| List | `Page`, `PageHead`, `PageTabs`, `PageBody`, `DataTable` | LayoutList |
| List on a phone | the same, with `ListTable` rows | LayoutListPhone |
| Form | `FormPage`, `FormCard`, a save bar | LayoutForm |
| Page that did not load | `PageError` | LayoutError |
| Short question | `Modal` | Modal |

- One main button per page: at the end of the page head on a list, at the end of the save bar on a form.
- A list always has its three other states: loading, empty and not loaded.
- Under 768px the sidebar becomes a top bar with a `Sheet`, a table becomes rows, and a menu with a list opens as a `Sheet` from the bottom.

## Icons

Lucide icons, as they come. `size-3.5` beside a word, `size-4` in the sidebar, and `aria-hidden` when a word says the same. Import them from `lucide-react`; in a mockup they are `UI.Icons.Plus`. There is no logo: write the app's name in plain type, weight 500.

## Words

- Sentence case everywhere. No full stop at the end of a label, a hint, a title or a toast.
- No long dashes. Use a comma, a colon or two sentences.
- A button says what it does: "Add plant", "Delete". Never "OK" or "Yes".
- An error says what happened and what to do next.
- The words inside the components (Cancel, Search, Clear) are English. Give other ones through `UiLabelsProvider`.

## Access

- An icon-only button has an `aria-label`. Its tooltip repeats it.
- Everything works from the keyboard, and the focus ring stays visible.
- Movement is short, and it stops when the system asks for less motion.

## Using it

This page is version {{version}} of `@mtsylko/ui`, built from [its repository](https://github.com/mtsylko/ui). The library's README says how to install it. It needs React 19 and Tailwind 4. An app imports each part by its folder, as every example here does:

```tsx
import { Button } from '@mtsylko/ui/components/button';
import { Modal } from '@mtsylko/ui/modal';
import { DataTable, useDataTable } from '@mtsylko/ui/data-table';
```

In a mockup, load `tokens.css`, `components/bundle.css` and, after React 18, `components/bundle.js`. Every part an example imports from `@mtsylko/ui` is then on `window.UI` under the same name, and `toast` is there too. `data-theme="dark"` on the root element switches the theme.

These parts are in the bundle without a page of their own. Use the ready one where there is one:

| Instead of | Use |
| --- | --- |
| `Select`, `Combobox` | `SelectField`, `SearchComboboxField` |
| `AlertDialog` | `Modal` |
| `Tabs` | `PageTabs` |
| `Table`, `FrameTable` | `DataTable`, `ListTable` |
| `Card`, `Empty` | `FormCard`, `EmptyState` |
