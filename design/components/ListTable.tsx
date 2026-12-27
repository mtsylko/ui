import { Ellipsis } from 'lucide-react';

import { Button } from '@mtsylko/ui/components/button';
import { cn } from '@mtsylko/ui/lib/utils';
import {
  ListTable,
  ListTableLabels,
  ListTableRow,
  NoValue,
  ROW_OPENER,
  ROW_OPENER_CLASS
} from '@mtsylko/ui/list';

const GRID = 'grid-cols-[minmax(0,1fr)_7rem_2rem]';

export function Example() {
  return (
    <div className="p-6">
      <ListTable>
        <ListTableLabels className={GRID}>
          <span>Room</span>
          <span className="text-center">Plants</span>
          <span />
        </ListTableLabels>
        {[
          ['Kitchen', 'North window', 12],
          ['Balcony', 'Full sun', 7],
          ['Study', null, 3]
        ].map(([room, light, count]) => (
          <ListTableRow key={room} opens className={GRID}>
            <div className="min-w-0">
              <button
                type="button"
                {...ROW_OPENER}
                className={cn(ROW_OPENER_CLASS, 'font-medium')}
              >
                {room}
              </button>
              <p className="text-xs text-muted-foreground">
                {light ?? <NoValue />}
              </p>
            </div>
            <span className="num text-center">{count}</span>
            <Button
              size="icon-lg"
              variant="ghost"
              aria-label={'Actions for ' + room}
            >
              <Ellipsis aria-hidden="true" />
            </Button>
          </ListTableRow>
        ))}
      </ListTable>
    </div>
  );
}
