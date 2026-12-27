import { useState } from 'react';
import { toast } from 'sonner';

import { Button } from '@mtsylko/ui/components/button';
import { Toaster } from '@mtsylko/ui/components/sonner';
import { SelectField } from '@mtsylko/ui/form';
import { Modal } from '@mtsylko/ui/modal';
import { Page, PageError, PageHead, PageTabs } from '@mtsylko/ui/page';

import { AddPlantDialog } from './AddPlantDialog';
import { PlantForm } from './PlantForm';
import { PLANTS, ROOMS } from './plants';
import { PlantsTable } from './PlantsTable';

type Tab = 'list' | 'form' | 'error';

const ALL_ROOMS = 'All rooms';

export function App() {
  const [tab, setTab] = useState<Tab>('list');
  const [plants, setPlants] = useState(PLANTS);
  const [adding, setAdding] = useState(false);
  const [room, setRoom] = useState<string>(ALL_ROOMS);
  const [confirming, setConfirming] = useState(false);

  const visible =
    room === ALL_ROOMS ? plants : plants.filter((plant) => plant.room === room);
  const tabs = [
    { key: 'list', label: 'List', count: plants.length },
    { key: 'form', label: 'Form' },
    { key: 'error', label: 'Error' }
  ] as const;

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
              <Button variant="outline" onClick={() => setConfirming(true)}>
                Delete
              </Button>
              <Button onClick={() => setAdding(true)}>Add</Button>
            </>
          }
        />
        <div className="pb-4">
          <PageTabs tabs={tabs} value={tab} onChange={setTab} />
        </div>

        {tab === 'list' && (
          <div className="flex min-h-0 flex-1 flex-col px-(--page-gutter) pb-7">
            <PlantsTable
              plants={visible}
              totalCount={plants.length}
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

      <AddPlantDialog
        open={adding}
        onAdded={(plant) => setPlants((current) => [plant, ...current])}
        onClose={() => setAdding(false)}
      />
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
