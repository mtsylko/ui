import { SearchX } from 'lucide-react';

import { DataTable } from '@mtsylko/ui/data-table';
import { EmptyState } from '@mtsylko/ui/page';

import { usePlantTable } from './shared/plant-table';

export function Example() {
  const { table } = usePlantTable({ 0: true });
  return (
    <div className="flex h-svh flex-col p-6">
      <DataTable
        table={table}
        empty={<EmptyState icon={SearchX} title="Nothing found" />}
      />
    </div>
  );
}
