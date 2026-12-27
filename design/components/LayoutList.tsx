import { useState } from 'react';
import { Plus, Search, SearchX, SlidersHorizontal } from 'lucide-react';

import { Button } from '@mtsylko/ui/components/button';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput
} from '@mtsylko/ui/components/input-group';
import { ColumnPicker, DataTable, GroupByPicker } from '@mtsylko/ui/data-table';
import { MatchingCount, SelectionBar } from '@mtsylko/ui/list';
import {
  EmptyState,
  Page,
  PageBody,
  PageHead,
  PageTabs
} from '@mtsylko/ui/page';

import { usePlantTable } from './shared/plant-table';
import { PLANTS } from './shared/plants';
import { Shell } from './shared/Shell';

export function Example() {
  const { table, layout, picked, clear } = usePlantTable({ 0: true, 5: true });
  const [tab, setTab] = useState('all');
  return (
    <Shell active="Plants">
      <Page>
        <PageHead
          title="Plants"
          actions={
            <Button size="lg" className="gap-1.5">
              <Plus className="size-3.5" aria-hidden="true" />
              Add plant
            </Button>
          }
        />
        <PageTabs
          tabs={[
            { key: 'all', label: 'All', count: PLANTS.length },
            { key: 'dry', label: 'Dry', count: 4 }
          ]}
          value={tab}
          onChange={setTab}
        />
        <PageBody className="flex flex-col gap-4 overflow-visible pt-4">
          <div className="@container flex items-center gap-2">
            <InputGroup className="w-56 flex-none">
              <InputGroupAddon align="inline-start">
                <Search className="size-3.5" aria-hidden="true" />
              </InputGroupAddon>
              <InputGroupInput
                aria-label="Search"
                placeholder="Search plants"
              />
            </InputGroup>
            <Button variant="outline" className="gap-1.5">
              <SlidersHorizontal className="size-3.5" aria-hidden="true" />
              Filters
            </Button>
            <div className="ml-auto flex gap-2">
              <GroupByPicker table={table} />
              <ColumnPicker
                table={table}
                hiddenColumnCount={layout.hiddenColumnCount}
                onReset={layout.resetLayout}
              />
            </div>
          </div>
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="relative flex min-h-0 flex-1 flex-col">
              <DataTable
                table={table}
                hasActionBar={picked > 0}
                empty={<EmptyState icon={SearchX} title="Nothing found" />}
              />
              {picked > 0 && (
                <SelectionBar
                  label="Actions for the selected plants"
                  count={picked + ' selected'}
                  isPending={false}
                  onClear={clear}
                >
                  <Button variant="outline">Move</Button>
                  <Button>Water</Button>
                </SelectionBar>
              )}
            </div>
            <MatchingCount
              placement="footer"
              filteredCount={PLANTS.length}
              totalCount={PLANTS.length}
            />
          </div>
        </PageBody>
      </Page>
    </Shell>
  );
}
