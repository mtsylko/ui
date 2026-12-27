import { useState } from 'react';
import { toast } from 'sonner';

import { Button } from '@mtsylko/ui/components/button';
import { Toaster } from '@mtsylko/ui/components/sonner';
import { SelectField } from '@mtsylko/ui/form';
import { Modal } from '@mtsylko/ui/modal';
import { Page, PageError, PageHead, PageTabs } from '@mtsylko/ui/page';

import { PlantForm } from './PlantForm';
import { PLANTS, ROOMS } from './plants';
import { PlantsTable } from './PlantsTable';

const TABS = [
  { key: 'list', label: 'List', count: PLANTS.length },
  { key: 'form', label: 'Form' },
  { key: 'error', label: 'Error' }
] as const;

const ALL_ROOMS = 'All rooms';

export function App() {
  const [tab, setTab] = useState<(typeof TABS)[number]['key']>('list');
  const [room, setRoom] = useState<string>(ALL_ROOMS);
  const [confirming, setConfirming] = useState(false);

  const plants =
    room === ALL_ROOMS ? PLANTS : PLANTS.filter((plant) => plant.room === room);

  return (
    <div className="flex h-svh flex-col overflow-hidden">
      <Page>
        <PageHead
          title="House plants"
          description="Invented data, to see the library on a page"
          actions={
            <>
              <Button
                variant="outline"
                onClick={() =>
                  document.documentElement.classList.toggle('dark')
                }
              >
                Theme
              </Button>
              <Button onClick={() => setConfirming(true)}>Delete</Button>
            </>
          }
        />
        <div className="pb-4">
          <PageTabs tabs={TABS} value={tab} onChange={setTab} />
        </div>

        {tab === 'list' && (
          <div className="flex min-h-0 flex-1 flex-col px-(--page-gutter) pb-7">
            <PlantsTable
              plants={plants}
              totalCount={PLANTS.length}
              toolbar={
                <SelectField
                  aria-label="Room"
                  className="w-44"
                  options={[ALL_ROOMS, ...ROOMS]}
                  value={room}
                  onChange={setRoom}
                />
              }
            />
          </div>
        )}
        {tab === 'form' && <PlantForm />}
        {tab === 'error' && (
          <PageError
            title="The plants did not load"
            error="Request failed with status 500"
            retry={{ label: 'Try again', onClick: () => setTab('list') }}
          />
        )}
      </Page>

      <Modal
        open={confirming}
        title="Delete the plant?"
        description="Its watering history goes with it"
        confirmLabel="Delete"
        tone="danger"
        onCancel={() => setConfirming(false)}
        onConfirm={() => {
          setConfirming(false);
          toast.success('Plant deleted');
        }}
      />
      <Toaster />
    </div>
  );
}
