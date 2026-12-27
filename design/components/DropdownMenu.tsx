import { Copy, Ellipsis, Pencil, Trash2 } from 'lucide-react';

import { Button } from '@mtsylko/ui/components/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@mtsylko/ui/components/dropdown-menu';

export function Example() {
  return (
    <div className="flex justify-center p-6">
      <DropdownMenu defaultOpen modal={false}>
        <DropdownMenuTrigger
          render={
            <Button
              size="icon-lg"
              variant="ghost"
              aria-label="Actions for Boston fern"
            />
          }
        >
          <Ellipsis aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="center">
          <DropdownMenuItem className="gap-2">
            <Pencil className="size-3.5" aria-hidden="true" />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem className="gap-2">
            <Copy className="size-3.5" aria-hidden="true" />
            Duplicate
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="gap-2 text-danger-ink">
            <Trash2 className="size-3.5" aria-hidden="true" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
