# ui

React components for work apps built around lists: a data table, forms, dialogs
and page frames. They are made with [shadcn/ui](https://ui.shadcn.com),
[Base UI](https://base-ui.com), TanStack Table and Tailwind CSS 4.

An app brings its own words, colours and data. The library brings the layout,
keyboard behavior, and light and dark themes.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/images/components-dark.png">
  <img alt="A list page with a menu, tabs, a table and a bar for the selected rows; a form; a dialog; the menu that picks columns" src=".github/images/components-light.png">
</picture>

The code of these examples is in [`design/components`](design/components).

## Install

The package is not on npm. Install the archive of a
[release](https://github.com/mtsylko/ui/releases):

```bash
yarn add @mtsylko/ui@https://github.com/mtsylko/ui/releases/download/v0.1.0/mtsylko-ui-0.1.0.tgz
```

The app also needs React 19, Tailwind CSS 4 and a bundler that reads CSS from
packages, such as Vite with `@tailwindcss/vite`.

Import the theme at the top of the app's stylesheet. It includes Tailwind, so do
not import Tailwind again:

```css
@import '@mtsylko/ui/globals.css';
```

## Use

```tsx
import { Button } from '@mtsylko/ui/components/button';
import { Page, PageHead, PageBody } from '@mtsylko/ui/page';

export function Plants() {
  return (
    <div className="flex h-svh flex-col overflow-hidden">
      <Page>
        <PageHead title="Plants" actions={<Button>Add</Button>} />
        <PageBody>…</PageBody>
      </Page>
    </div>
  );
}
```

| Import | What is there |
| --- | --- |
| `@mtsylko/ui/components/<name>` | shadcn primitives: button, input, select, calendar, sidebar and others |
| `@mtsylko/ui/data-table` | The list table with sorting, resizing, pinned columns and grouping |
| `@mtsylko/ui/list` | List pieces: a simple table, the count, the selection bar, opening a row |
| `@mtsylko/ui/form` | Form card, selects drawn from `options`, a field of chips |
| `@mtsylko/ui/modal` | The dialog, and the one for unsaved changes |
| `@mtsylko/ui/page` | Page frame, tabs, and the empty, loading and error states |
| `@mtsylko/ui/labels` | `UiLabelsProvider`, for an app in another language |
| `@mtsylko/ui/hooks/use-sending` | Sends a form that can close before the answer comes: a toast then says how it ended |
| `@mtsylko/ui/lib/utils` | `cn` |
| `@mtsylko/ui/eslint/type-scale` | ESLint entries that keep text on the type scale |

[`test/consumer`](test/consumer) is a small app that uses most of them.

### Colours

Override the palette after the import, in both `:root` and `.dark`:

```css
:root {
  --clay: #2f7d4f;
  --warm-bg: #f6f8f5;
}

.dark {
  --clay: #7cc79a;
  --warm-bg: #131613;
}
```

"Clay" is the accent and "warm" is the surface. The dark theme is the class
`dark` on `<html>`. [CLAUDE.md](CLAUDE.md) lists every variable to check, and the
styling rules for the library and its apps.

### Words

The library's own words are in English. An app in another language passes its
words once, at the root:

```tsx
<UiLabelsProvider labels={{ modal: { cancel: 'Abbrechen', close: 'Schließen' } }}>
```

## Develop

You need Node 22 and [Corepack](https://yarnpkg.com/corepack).

```bash
corepack enable
yarn install
yarn dev
```

| Command | What it does |
| --- | --- |
| `yarn dev` | Serves the test app on the sources, on port 5190 |
| `yarn lint` | ESLint and Prettier |
| `yarn compile` | Type-checks the library and the examples of its design page |
| `yarn test` | Packs the library, then type-checks and builds an app on it; draws every example of the design page |
| `yarn build` | Writes the package to `dist` |
| `yarn design` | Writes the design page to `design/dist/project` |

To try a change in an app before its release, pack it under a new name each time,
because Yarn caches an archive by its path:

```bash
npm pack && mv mtsylko-ui-*.tgz "/tmp/ui-$(date +%s).tgz"
```

Then run `yarn add @mtsylko/ui@file:/tmp/ui-<number>.tgz` in the app, and do not
commit it.

## License

[MIT](LICENSE). The primitives are based on shadcn/ui, see
[THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
