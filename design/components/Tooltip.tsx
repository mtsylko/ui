import { ArrowLeft } from 'lucide-react';

import { Button } from '@mtsylko/ui/components/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@mtsylko/ui/components/tooltip';

export function Example() {
  return (
    <TooltipProvider>
      <div className="flex justify-center p-6 pt-12">
        <Tooltip open>
          <TooltipTrigger
            render={
              <Button
                size="icon-lg"
                variant="outline"
                aria-label="Back to plants"
              />
            }
          >
            <ArrowLeft aria-hidden="true" />
          </TooltipTrigger>
          <TooltipContent>Back to plants</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}
