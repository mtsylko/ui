import { useState } from 'react';
import { Ellipsis, Plus, Search } from 'lucide-react';

import { Button } from '@mtsylko/ui/components/button';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput
} from '@mtsylko/ui/components/input-group';
import { cn } from '@mtsylko/ui/lib/utils';
import {
  ListTable,
  ListTableRow,
  MatchingCount,
  ROW_OPENER,
  ROW_OPENER_CLASS
} from '@mtsylko/ui/list';
import { Page, PageBody, PageHead, PageTabs } from '@mtsylko/ui/page';

import { PLANTS } from './shared/plants';

export function Example() {
  const [tab, setTab] = useState('all');
  return (
    <div className="flex h-svh flex-col overflow-hidden">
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
        <PageBody className="flex flex-col gap-4 pt-4">
          <div className="flex items-center gap-2">
            <InputGroup className="flex-1">
              <InputGroupAddon align="inline-start">
                <Search className="size-3.5" aria-hidden="true" />
              </InputGroupAddon>
              <InputGroupInput
                aria-label="Search"
                placeholder="Search plants"
              />
            </InputGroup>
            <MatchingCount
              placement="toolbar"
              filteredCount={PLANTS.length}
              totalCount={PLANTS.length}
            />
          </div>
          <ListTable className="shrink-0">
            {PLANTS.slice(0, 9).map((plant) => (
              <ListTableRow
                key={plant.id}
                opens
                className="grid-cols-[minmax(0,1fr)_auto_2rem]"
              >
                <div className="min-w-0">
                  <button
                    type="button"
                    {...ROW_OPENER}
                    className={cn(
                      ROW_OPENER_CLASS,
                      'max-w-full truncate font-medium'
                    )}
                  >
                    {plant.name}
                  </button>
                  <p className="text-xs text-muted-foreground">{plant.room}</p>
                </div>
                <span className="num text-xs text-muted-foreground">
                  {plant.watered}
                </span>
                <Button
                  size="icon-lg"
                  variant="ghost"
                  aria-label={'Actions for ' + plant.name}
                >
                  <Ellipsis aria-hidden="true" />
                </Button>
              </ListTableRow>
            ))}
          </ListTable>
        </PageBody>
      </Page>
    </div>
  );
}
