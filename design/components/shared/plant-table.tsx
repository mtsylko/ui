import { useMemo, useState } from 'react';
import {
  createColumnHelper,
  type RowSelectionState,
  type SortingState
} from '@tanstack/react-table';

import {
  SELECT_COLUMN_ID,
  selectColumn,
  useDataTable,
  useTableLayout,
  type TableLayoutConfig
} from '@mtsylko/ui/data-table';
import { useAtRootSize } from '@mtsylko/ui/hooks/use-root-font-size';
import { cn } from '@mtsylko/ui/lib/utils';
import { ROW_OPENER, ROW_OPENER_CLASS } from '@mtsylko/ui/list';

import { PLANTS, type Plant } from './plants';

const LAYOUT: TableLayoutConfig = {
  storageKey: 'example:plants:v1',
  hideableColumnIds: ['room', 'litres', 'watered'],
  resizableColumnIds: ['name', 'litres', 'watered'],
  defaultHiddenColumnIds: []
};

const PINNED_COLUMN_IDS = [SELECT_COLUMN_ID, 'name'];

const column = createColumnHelper<Plant>();

/** The table's state and columns; `DataTable`, the pickers and the selection bar all read from it. */
export function usePlantTable(selected: RowSelectionState) {
  const [sorting, setSorting] = useState<SortingState>([
    { id: 'name', desc: false }
  ]);
  const [rowSelection, setRowSelection] = useState(selected);
  const at = useAtRootSize();
  const layout = useTableLayout(LAYOUT);

  const rows = useMemo(() => {
    const [{ id, desc }] = sorting;
    const key = id as keyof Plant;
    return [...PLANTS].sort(
      (a, b) => (desc ? -1 : 1) * String(a[key]).localeCompare(String(b[key]))
    );
  }, [sorting]);

  const columns = useMemo(
    () => [
      selectColumn<Plant>({
        selectAllLabel: 'Select all',
        rowLabel: (plant) => `Select ${plant.name}`
      }),
      column.accessor('name', {
        header: 'Plant',
        size: at(240),
        minSize: at(180),
        cell: ({ getValue }) => (
          <button
            type="button"
            {...ROW_OPENER}
            className={cn(ROW_OPENER_CLASS, 'truncate text-left font-medium')}
          >
            {getValue()}
          </button>
        )
      }),
      column.accessor('room', {
        header: 'Room',
        size: at(160),
        enableGrouping: true,
        meta: { fill: true }
      }),
      column.accessor('litres', {
        header: 'Litres',
        size: at(112),
        meta: { align: 'center' },
        cell: ({ getValue }) => <span className="num">{getValue()}</span>
      }),
      column.accessor('watered', {
        header: 'Watered',
        size: at(136),
        cell: ({ getValue }) => <span className="num">{getValue()}</span>
      })
    ],
    [at]
  );

  const table = useDataTable({
    data: rows,
    columns,
    getRowId: (plant) => plant.id,
    pinnedColumnIds: PINNED_COLUMN_IDS,
    layout,
    enableGrouping: true,
    state: { sorting, rowSelection },
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection
  });

  return {
    table,
    layout,
    picked: Object.keys(rowSelection).length,
    clear: () => setRowSelection({})
  };
}
