import { useEffect } from 'react';

import { ColumnPicker, GroupByPicker } from '@mtsylko/ui/data-table';

import { usePlantTable } from './shared/plant-table';

export function Example() {
  const { table, layout } = usePlantTable({});
  useEffect(() => {
    document.querySelector<HTMLElement>('[data-open-me] button')?.click();
  }, []);
  return (
    <div className="@container flex justify-center gap-2 p-6">
      <GroupByPicker table={table} />
      <span data-open-me="">
        <ColumnPicker
          table={table}
          hiddenColumnCount={layout.hiddenColumnCount}
          onReset={layout.resetLayout}
        />
      </span>
    </div>
  );
}
