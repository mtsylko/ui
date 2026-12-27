import { Search } from 'lucide-react';

import { Input } from '@mtsylko/ui/components/input';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput
} from '@mtsylko/ui/components/input-group';
import { Textarea } from '@mtsylko/ui/components/textarea';

export function Example() {
  return (
    <div className="grid grid-cols-3 gap-4 p-6">
      <Input aria-label="Name" defaultValue="Boston fern" />
      <Input aria-label="Room" placeholder="Room" />
      <Input aria-label="Owner" defaultValue="Locked" disabled />
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <Search className="size-3.5" aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupInput aria-label="Search" placeholder="Search plants" />
      </InputGroup>
      <Textarea
        aria-label="Notes"
        className="col-span-2"
        defaultValue="Likes shade. Turn the pot once a week"
      />
    </div>
  );
}
