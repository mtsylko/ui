import { Check } from 'lucide-react';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle
} from '@mtsylko/ui/components/sheet';

export function Example() {
  return (
    <Sheet defaultOpen>
      <SheetContent side="bottom">
        <SheetHeader>
          <SheetTitle>Room</SheetTitle>
        </SheetHeader>
        <div className="flex flex-col px-2 pb-4">
          {['Kitchen', 'Balcony', 'Study'].map((room, i) => (
            <button
              key={room}
              type="button"
              className="flex h-12 items-center justify-between rounded-lg px-4 text-sm hover:bg-accent"
            >
              {room}
              {i === 0 && (
                <Check className="size-4 text-primary" aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
