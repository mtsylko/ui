import { useState, type ReactNode } from 'react';
import {
  createColumnHelper,
  type RowSelectionState
} from '@tanstack/react-table';
import { SearchX } from 'lucide-react';

import { Badge } from '@mtsylko/ui/components/badge';
import {
  ColumnPicker,
  DataTable,
  selectColumn,
  useDataTable,
  useTableLayout,
  type TableLayoutConfig
} from '@mtsylko/ui/data-table';
import { MatchingCount } from '@mtsylko/ui/list';
import { EmptyState } from '@mtsylko/ui/page';

import type { Plant } from './plants';

const LAYOUT: TableLayoutConfig = {
  storageKey: 'ui-consumer.plants.layout',
  hideableColumnIds: ['room', 'light', 'waterEveryDays'],
  resizableColumnIds: ['name', 'room', 'light'],
  defaultHiddenColumnIds: []
};

const PINNED_COLUMN_IDS = ['select', 'name'];

const column = createColumnHelper<Plant>();

const COLUMNS = [
  selectColumn<Plant>({
    selectAllLabel: 'Select all plants',
    rowLabel: (plant) => `Select ${plant.name}`
  }),
  column.accessor('name', { header: 'Plant', size: 260, meta: { fill: true } }),
  column.accessor('room', { header: 'Room', size: 160 }),
  column.accessor('light', {
    header: 'Light',
    size: 160,
    cell: ({ getValue }) => <Badge variant="secondary">{getValue()}</Badge>
  }),
  column.accessor('waterEveryDays', {
    header: 'Water, days',
    size: 140,
    meta: { align: 'center' }
  })
];

export function PlantsTable({
  plants,
  totalCount,
  toolbar
}: {
  plants: Plant[];
  totalCount: number;
  toolbar: ReactNode;
}) {
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const layout = useTableLayout(LAYOUT);
  const table = useDataTable({
    data: plants,
    columns: COLUMNS,
    getRowId: (plant) => plant.id,
    pinnedColumnIds: PINNED_COLUMN_IDS,
    layout,
    enableSorting: false,
    state: { rowSelection },
    onRowSelectionChange: setRowSelection
  });

  return (
    <>
      <div className="@container flex items-center gap-2 pb-3">
        <ColumnPicker
          table={table}
          hiddenColumnCount={layout.hiddenColumnCount}
          onReset={layout.resetLayout}
        />
        {toolbar}
      </div>
      <DataTable
        table={table}
        empty={<EmptyState icon={SearchX} title="No plants match" />}
      />
      <MatchingCount
        filteredCount={plants.length}
        totalCount={totalCount}
        placement="footer"
      />
    </>
  );
}
