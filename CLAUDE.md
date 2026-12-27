# Module Prompt: ui

You are editing `@mtsylko/ui`, a UI library: the shadcn primitives, a list
table, dialog, form and page pieces, `cn` and the theme. An app brings its own
words, colours and data. So name no app here, and nothing from its domain: not
in code, comments, class names or this guide.

## Layout
- `src/components`: vendored shadcn primitives (style `base-mira`, see
  `components.json`). An app imports one as `@mtsylko/ui/components/<name>`.
- `src/data-table`: the list table on TanStack Table (`DataTable`, the column
  and group-by pickers, `useDataTable`, `useTableLayout`), imported from
  `@mtsylko/ui/data-table`.
- `src/list`: the pieces every list uses (`ListTable`, `MatchingCount`,
  `SelectionBar`, `NoValue`, row opening, the scrolling frame, virtual rows),
  imported from `@mtsylko/ui/list`.
- `src/modal`: `Modal`, the one dialog, and `UnsavedChangesDialog` on it,
  imported from `@mtsylko/ui/modal`.
- `src/form`: `FormCard`, the `FormSection` legend and divider,
  `SelectField` (a select from `options`, plain values or labelled groups, each
  drawn by `renderOption`), `ClearableSelectField` on it, `MultiSelectField`
  (the same for several picks), `MultipleSelect` and its `RemovableChip`,
  imported from `@mtsylko/ui/form`.
- `src/page`: the page frame (`Page`, `PageHead`, `PageBody`, and `FormPage`
  for a form or a message in a page's place), `PageTabs`, `EmptyState`,
  `PageError` and `LoadingState`, imported from `@mtsylko/ui/page`.
- `src/labels`: `UiLabelsProvider`, `useUiLabels` and the English copy of the
  library's own components, imported from `@mtsylko/ui/labels`.
- `src/lib/utils.ts`: `cn`. `src/hooks`: `useIsMobile`, `useRootFontSize`,
  `useSidebar`, and `useSending` for a form that can close before the answer to
  its request comes.
- `src/styles/globals.css`: Tailwind, the fonts, the palette, the shadcn tokens,
  base typography and `@theme inline`. An app imports it as
  `@mtsylko/ui/globals.css` at the top of its own stylesheet, and keeps its
  own rules below it.
- `eslint-rules/type-scale.mjs`: the type scale as `no-restricted-syntax`
  entries, which an app imports from `@mtsylko/ui/eslint/type-scale`.
- `test/consumer`: a small app on the library, with invented data. `yarn dev`
  serves it on the sources, and `yarn test` builds it on the packed package.

## Implementation rules
- Do not modify the existing files in `src/components`. They are vendored and
  replaced on upgrade, so an edit there is lost work. Compose them instead. A
  new primitive is a new file: run `shadcn add` from this folder, and it writes
  the file with this package's import paths. There are two exceptions, to
  re-apply after an upgrade. The first is localization: an optional prop for
  built-in copy, with the original English as the default. These are `labels` on
  `file-upload-field` and `search-combobox-field`, and `mobileTitle` and
  `mobileDescription` on `sidebar`.
  The second is `useSidebar`: `sidebar.tsx` imports it and its context from
  `src/hooks/use-sidebar.ts` instead of defining them, so an app can close the
  phone menu itself (`setOpenMobile(false)`). Lint fails a hook exported beside
  components.
- No app code here: no `react-i18next`, router, API calls or app hooks, and
  lint fails an import of them. Every word the
  library's own components show is in `src/labels/labels.ts`, in English, and a
  component reads it with `useUiLabels()`. An app passes its language once,
  through `UiLabelsProvider` at its root. A new component adds its words to
  `labels.ts`, never a `labels` prop, and lint fails one. A word that differs
  from page to page, such as the selection bar's "2 selected", stays a required
  prop. A fixed word that one caller may replace, such as `Modal`'s Cancel,
  comes from the labels with an optional prop over it. The vendored primitives
  keep their own `labels` props.
- Everything but `src/components` follows the Styling rules below, and lint
  checks the type scale and one-line comments there.
- Colours go through the palette variables. An app re-colours the package by
  overriding the raw palette (`--warm-*`, `--ink*`, `--clay*`, `--ok`, `--warn`,
  `--danger*`) in its own `:root` and `.dark`, after the import. It sets both:
  its `:root` alone also beats the library's `.dark`, and dark mode shows light
  colours. The shadcn tokens and Tailwind colours follow the palette. Three
  values are set directly, so an app with another accent checks them too:
  `--primary-foreground` in light (the text on the accent), `--destructive` in
  dark (the soft red fills, borders and rings) and `--shadow-tint`, the colour
  of `Modal`'s shadow. `--backdrop`, the layer behind an open `Modal`, follows
  `--ink` in light and is black in dark. The success and warning badges and the
  rich toasts keep their own green and yellow, whatever the palette. The
  fonts are `--sans` and `--mono`.
- Red text is `--danger-ink` in both themes, and `text-destructive` is drawn
  with it too, not with `--destructive`. In dark the two differ: a red light
  enough to read as text also lightens the soft fill behind it.
- A colour or a font in `@theme inline` is a `var()` of `:root`, never the value
  itself: Tailwind copies it into the utility, and no `:root` of an app can
  change it there.
- A bare `h1`–`h4` gets its weight, colour and tracking from `globals.css`, and
  no size or margin. Give each one a size, and a margin where its parent has no
  `gap`. That goes for a title Base UI draws as an `h2` too: `Dialog.Title`, and
  `SheetTitle` and `PopoverTitle`, which bring only a size.
- Inside the package, import by the package's own name (`@mtsylko/ui/...`),
  never `@/`. In an app, `@/` is that app's own `src`.
- A relative import ends in `.js` (`./labels.js` for `labels.ts`): `tsc` writes
  the path as it is, and the package ships what `tsc` writes.
- Each folder but `components`, `lib` and `hooks` is imported through its
  `index.ts`, which exports what an app uses. `labels` imports none of the
  others, `data-table` imports `list` and `labels`, and the rest import at most
  `labels`, so no two import each other in a circle.
- The page's side margins are one variable, `--page-gutter` in `globals.css`
  (1.75rem, 1rem on phones). Everything that starts on them uses
  `px-(--page-gutter)`, never the numbers, and an app that wants other margins
  overrides the variable after the import, for phones and from `sm` up: one
  plain `:root` value replaces both.
- `Page` fills a flex column with a height of its own, which the app gives it:
  `flex h-svh flex-col overflow-hidden` on the element around it. Without one
  the whole document scrolls, and the title and tabs leave with it.
- `Page`, `PageHead`, `PageBody` and `FormPage` take a `className` for the page
  that differs, not a prop per difference.
- A few values assume one page layout: the count footer's `-mb-3` and the
  selection bar's button width. When an app needs other ones, add a `className`
  or a prop then; do not change the value for every app.
- `.page-tabs`, `.page-tab` and `.page-tab-count` in `globals.css` draw
  `PageTabs`. They stay unlayered, so they win over the vendored tabs' utilities.

## Styling rules
They hold for this library and for every app drawn with it.

Reach for Tailwind's built-in scale first — `text-sm`, `p-4`, `gap-2`, `rounded-lg`. It covers nearly everything this design needs.

- **Snap rather than invent.** When a design value sits within ~2px of a built-in step, use the step. Interstitial sizes cannot be named well: 11/12/13/14/15/16px is a continuum, not a scale, so tokens for them end up named by role (`text-ui`, `text-title`, `text-title-sm`) and nobody can tell which is larger. Those were tried here and removed. Weight already signals "heading": the size token does not need to repeat it.
- **Text never goes above 14px; only headings do.** The owner set 14px as the standard size for body text, tables and forms. The text tokens in `globals.css` are fixed in px: `text-2xs` 12px, `text-xs` 13px, `text-sm` 14px, which is also the body default. They do not follow the root (17px), which sizes spacing, controls and headings. `text-base` and larger belong to headings: an `h1`–`h4` or a `*Title` component, with `font-medium`. ESLint, with `eslint-rules/type-scale.mjs` in the config, rejects a size of its own (`text-[…]`, `fontSize`) and `text-base` or larger without `font-medium` outside a `*Title`. In the CSS nothing checks it, so it is on you.
- **Add a token only when nothing built-in is close.** The bar is that the name reads more clearly than the value it replaces. Current additions in `@theme inline` in `globals.css`: `--text-2xs` (12px, one step below `text-xs`), `--leading-display` (1.08, tighter than `leading-tight`), `--tracking-display` (-0.01em, half of `tracking-tight`). Page titles are `text-2xl font-medium`. Extend Tailwind's own convention (`2xs` as `2xl` does); never invent a role name.
- **Never redefine an existing token in passing.** `text-xs` and `text-sm` are on nearly every screen, so retuning one silently resizes all of them, in every app, behind a one-line CSS diff that review will not catch. A change to the scale itself is the owner's call, made from a mockup. Grep the utility name first; zero hits means it is free.
- **Colours always use the generated utility.** `@theme inline` maps `--color-ink`, `--color-clay-soft`, `--color-danger` and the rest, so write `text-ink`, `bg-clay-soft`, `border-danger`. `text-[var(--ink)]` compiles to identical CSS and is pure noise. Never a raw hex — it will not follow the dark theme; add a token instead.
- **Arbitrary values are fine when nothing fits.** `backdrop-blur-[2px]` is correct — there is no 2px blur token, and a bracket beats a wrong token or a bad name. Page and layout widths above 64px stay in px (`max-w-[960px]`, not `max-w-240`, which hides the value behind arithmetic). A width that has to fit controls, such as a column of icon buttons, goes in rem (`grid-cols-[…_4.5rem]`, `w-24`), or the controls outgrow it. For a quarter step, snap to the nearest step.
- **Check the property's own scale before using a numeric utility.** `backdrop-blur` reads `--blur-*`, not `--spacing`, so `backdrop-blur-0.5` generates no CSS at all and silently drops the effect — while lint and build both pass. When introducing an unfamiliar utility, confirm it emits CSS in an app's build, `dist/assets/index-*.css` (dots are escaped there: `.size-4\.5`; variants appear as `.hover\:bg-danger-hover:hover`).
- **`style={{}}` only for runtime-computed values** (`` width: `${pct}%` ``) or CSS custom properties a child consumes. Static styling belongs in `className`.

## Quality checks
- `yarn lint`
- `yarn compile`
- `yarn test`: packs the library, installs it into a copy of `test/consumer`,
  type-checks and builds that app. It also builds the design page and draws
  each of its examples.
- `yarn dev`: look at the change on http://localhost:5190, light and dark, at
  1440px and 390px. A new component gets a place in `test/consumer`.

## Design page
The library has a page in Claude Design, the design system "UI library": its
tokens, components, layouts and rules. `yarn design` builds that page from the
code into `design/dist/project`. The page is read-only (`"editing": "code"` in
its index), so a change to it is a change here. Its banner names
`/design-sync`: do not run that, it would replace these files with its own.

- `design/components/<Name>.md` says when to use a component and
  `design/components/<Name>.tsx` is its example. `design/cards.mjs` lists them
  with the frame of each; a list that opens has to fit in the frame.
- An example is written as an app would write it: imports from `@mtsylko/ui/...`,
  invented data about house plants. `yarn compile` checks it, so a changed prop
  changes its example in the same pull request.
- A new component gets a card. The build stops at a new colour with no line in
  `design/tokens.mjs`, and at an icon of an example that is not in
  `design/bundle/icons.js`.
- `design/README.md` holds the rules for the whole page.
- The page runs React 18, so `design/bundle/jsx-runtime.js` adapts the
  components. Look at the page in both themes after you change it.

## Comments and tests
- A code comment is one line that states a fact the code does not show. Lint
  checks it.
- Tests live in `test/`, never beside the sources, and are named by the behavior
  they check.

## Release
1. Raise `version` in `package.json` in the pull request with the change. Until
   1.0.0 a change that breaks an app raises the minor version.
2. After the merge, tag that commit `v<version>` and push the tag. The `Release`
   workflow checks it, packs it and attaches the archive to a GitHub release.
3. Raise the version in the address each app installs from.
4. On the tagged commit run `yarn design` and publish the files of
   `design/dist/project` that changed to the design page, each under
   `project/`. The page's index, `project/design-system.json`, is not built:
   keep it, `"editing": "code"` included, and write the version in its
   `lastChange`.

An archive that is out is never replaced: apps keep its checksum in their
lockfile. A mistake gets the next version.
