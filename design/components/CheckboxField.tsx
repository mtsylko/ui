import { useState } from 'react';

import { CheckboxField } from '@mtsylko/ui/components/checkbox-field';

export function Example() {
  const [indoor, setIndoor] = useState(true);
  const [toxic, setToxic] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-6 p-6">
      <CheckboxField
        id="indoor"
        label="Keep indoors"
        checked={indoor}
        onCheckedChange={setIndoor}
      />
      <CheckboxField
        id="toxic"
        label="Not safe for cats"
        checked={toxic}
        onCheckedChange={setToxic}
      />
      <CheckboxField
        id="locked"
        label="Shared with family"
        checked
        disabled
        onCheckedChange={() => {}}
      />
    </div>
  );
}
