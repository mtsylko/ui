The frame of a page: `Page` holds `PageHead`, then `PageTabs` if there are tabs, then `PageBody`, the only part that scrolls. `FormPage` is one centred column, up to 960px, for a form.

- The element around `Page` needs a height: `flex h-svh flex-col overflow-hidden`. Without it the title scrolls away.
- See them put together in LayoutList and LayoutForm.
