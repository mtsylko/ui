A list page on desktop.

From top to bottom, every row starts on the page gutter:

1. `PageHead`: the title and the main button.
2. `PageTabs`, if the list has parts.
3. The toolbar, 16px under the tabs: search, Filters, and at the far end Group by and Columns.
4. The table, 16px under the toolbar. It takes all the height that is left and scrolls inside its frame.
5. `MatchingCount` under the table.

The page itself never scrolls. Ticked rows bring up `SelectionBar` over the foot of the table.
