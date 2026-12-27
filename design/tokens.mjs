const PALETTE = {
  'warm-bg': 'Page background. Dialog footers and fields on a card use it too.',
  'warm-surface': 'Cards, lists, dialogs, menus.',
  'warm-surface-2': 'Sidebar, muted strips, counters, skeletons.',
  'warm-line': 'Hairline borders and dividers. Decorative only: it is below 3:1.',
  'warm-line-2': 'The border of a checkbox, which must be seen: 3:1 or more on warm-surface.',
  ink: 'Main text and headings, on warm-bg, warm-surface and warm-surface-2.',
  'ink-2': 'Second-level text: menu items, inactive tabs. On all three surfaces.',
  'ink-3': 'Quiet text: captions, table heads, placeholders. On all three surfaces.',
  clay: 'The accent: main button, links, active tab line, ticked checkbox.',
  'clay-hover': 'Accent on hover: darker in light, lighter in dark.',
  'clay-soft': 'Soft accent fill: a picked option, the active tab counter, selected text.',
  'clay-ink': 'Text and icons on clay-soft.',
  ok: 'Text or icon for a good result. Always with a word.',
  warn: 'Text or icon for a warning. Always with a word.',
  danger: 'Solid fill under white text, for the confirm button that deletes or discards. The same in both themes.',
  'danger-hover': 'That button on hover.',
  'danger-ink': 'Error text and icons on a surface. Turns lighter in dark.',
  'shadow-tint': 'The colour the dialog shadow is mixed from. The same in both themes.'
};

const ROLES = {
  background: 'Role: page background (`bg-background`).',
  foreground: 'Role: main text (`text-foreground`).',
  card: 'Role: card and list fill (`bg-card`).',
  'card-foreground': 'Role: text on a card.',
  popover: 'Role: menus, popovers, the selection bar.',
  'popover-foreground': 'Role: text in them.',
  primary: 'Role: the main button.',
  'primary-foreground': 'Text on the accent. Check it first when the accent changes.',
  secondary: 'Role: secondary button fill.',
  'secondary-foreground': 'Role: text on it.',
  muted: 'Role: quiet fill.',
  'muted-foreground': 'Role: quiet text (`text-muted-foreground`).',
  accent: 'Role: hovered or picked option in a menu.',
  'accent-foreground': 'Role: text on it.',
  destructive:
    'Role: soft red fills, and the border and ring of an invalid field. Red text is danger-ink, and `text-destructive` is drawn with it too.',
  input: 'Role: border of a field.',
  border: 'Role: every other border (`border-border`).',
  sidebar: 'Role: sidebar fill.',
  'sidebar-foreground': 'Role: sidebar items.',
  'sidebar-primary': 'Role: accent inside the sidebar.',
  'sidebar-primary-foreground': 'Role: text on it.',
  'sidebar-accent': 'Role: the active or hovered sidebar item.',
  'sidebar-accent-foreground': 'Role: its text.',
  'sidebar-border': 'Role: the line beside the sidebar.'
};

export const COLOURS = { ...PALETTE, ...ROLES };

/** Mixed from the palette in the CSS, so on the page they follow it and have no value of their own. */
export const MIXED = ['row-hover', 'backdrop', 'ring', 'sidebar-ring'];

/** The page's tokens; `value` reads a variable of the theme. */
export const describeTokens = ({ value, number, colours, fonts, version }) => ({
  name: 'UI library',
  version: 1,
  color: {
    note: 'Only the raw palette (warm, ink, clay, ok, warn, danger, shadow-tint) holds values. The roles after it point at the palette, so an app changes its look in the palette alone, in both themes.',
    themes: [
      { id: 'light', name: 'Light' },
      { id: 'dark', name: 'Dark' }
    ],
    tokens: colours
  },
  type: {
    note: '1rem is 17px. Text is fixed in px and never goes above 14px; only headings do.',
    fonts,
    families: { sans: value('sans').replaceAll("'", '"'), mono: value('mono').replaceAll("'", '"') },
    groups: [
      {
        name: 'Headings',
        family: 'sans',
        styles: [
          {
            name: 'text-2xl',
            fontSize: value('text-2xl'),
            lineHeight: number('leading-tight'),
            fontWeight: 500,
            letterSpacing: value('tracking-display'),
            sample: 'House plants',
            usage: 'The page title, in PageHead. One per page.'
          },
          {
            name: 'text-xl',
            fontSize: value('text-xl'),
            lineHeight: number('text-xl--line-height'),
            fontWeight: 500,
            letterSpacing: value('tracking-display'),
            sample: 'Add a plant',
            usage: 'The dialog title, in Modal.'
          },
          {
            name: 'text-base',
            fontSize: value('text-base'),
            lineHeight: number('text-base--line-height'),
            fontWeight: 500,
            sample: 'No plants yet',
            usage: 'A message or card title, as in EmptyState.'
          }
        ]
      },
      {
        name: 'Text',
        family: 'sans',
        styles: [
          {
            name: 'text-sm',
            fontSize: value('text-sm'),
            lineHeight: number('text-sm--line-height'),
            fontWeight: 400,
            sample: 'Water it when the top of the soil is dry',
            usage: 'The standard size: body text, tables, forms, large buttons. The largest text that is not a heading.'
          },
          {
            name: 'text-xs',
            fontSize: value('text-xs'),
            lineHeight: number('text-xs--line-height'),
            fontWeight: 400,
            sample: 'Watered 3 days ago',
            usage: 'Toolbar buttons, table heads, menu items, the line under a name.'
          },
          {
            name: 'text-2xs',
            fontSize: value('text-2xs'),
            lineHeight: 1.5,
            fontWeight: 400,
            sample: '6 hidden',
            usage: 'Counters and key hints only.'
          }
        ]
      },
      {
        name: 'Code',
        family: 'mono',
        styles: [
          {
            name: 'font-mono',
            fontSize: value('text-sm'),
            lineHeight: number('text-sm--line-height'),
            fontWeight: 400,
            sample: 'plant_id = 42',
            usage: 'Code and raw text. Figures in a table stay in Golos Text with the class num.'
          }
        ]
      }
    ]
  },
  spacing: {
    note: '1rem is 17px, and one step is 0.25rem. Use the step names as utilities: gap-2, p-4.',
    tokens: [
      { name: 'space-1', value: '0.25rem', usage: 'Icon to text in a small button.' },
      { name: 'space-2', value: '0.5rem', usage: 'Between buttons, between toolbar controls, between chips.' },
      { name: 'space-3', value: '0.75rem', usage: 'Between columns of a list row.' },
      { name: 'space-4', value: '1rem', usage: 'Between fields of a form, and from the toolbar to the list.' },
      { name: 'space-6', value: '1.5rem', usage: 'Above and below a section line in a form, and the side padding of a dialog.' },
      { name: 'space-7', value: '1.75rem', usage: 'Above the page title and under the page body.' },
      { name: 'space-7.5', value: '1.875rem', usage: 'Inside a form card.' },
      {
        name: 'page-gutter',
        value: '1.75rem',
        usage: 'Side margins of a page: title, tabs, body and a bottom bar all start on it, as px-(--page-gutter). Phones under 640px use 1rem.'
      }
    ]
  },
  radius: {
    note: 'All corners come from one value, radius.',
    tokens: [
      { name: 'radius', value: value('radius'), usage: 'The base, also rounded-lg: menus, popovers, toasts.' },
      { name: 'radius-sm', value: value('radius-sm'), usage: 'rounded-sm, 0.6 of the base: options in a menu, small icon buttons.' },
      { name: 'radius-md', value: value('radius-md'), usage: 'rounded-md, 0.8 of the base: buttons, fields, badges.' },
      { name: 'radius-xl', value: value('radius-xl'), usage: 'rounded-xl, 1.4 of the base: the frame of a list.' },
      { name: 'radius-2xl', value: value('radius-2xl'), usage: 'rounded-2xl, 1.8 of the base: form cards and dialogs.' }
    ]
  },
  shadow: {
    note: 'Cards and lists have a border and no shadow. Only what floats has one.',
    tokens: [
      { name: 'shadow-popover', value: value('shadow-popover'), usage: 'The dialog. In code it is mixed from shadow-tint.' },
      {
        name: 'shadow-danger',
        value: value('shadow-danger'),
        usage: 'The solid delete button in a dialog. In code it is mixed from danger.'
      }
    ]
  },
  meta: {
    source: 'repository',
    package: '@mtsylko/ui',
    ref: `v${version}`,
    paths: { tokens: ['src/styles/globals.css'], docs: ['CLAUDE.md'] }
  }
});
