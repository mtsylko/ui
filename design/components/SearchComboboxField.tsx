import { useState } from 'react';

import { Field, FieldLabel } from '@mtsylko/ui/components/field';
import { SearchComboboxField } from '@mtsylko/ui/components/search-combobox-field';

const species = [
  'Boston fern',
  'Monstera',
  'Snake plant',
  'Peace lily',
  'Rubber plant'
].map((name) => ({ value: name, label: name }));

export function Example() {
  const [text, setText] = useState('');
  const [picked, setPicked] = useState<{ value: string; label: string } | null>(
    null
  );
  return (
    <div className="p-6">
      <Field>
        <FieldLabel htmlFor="species">Species</FieldLabel>
        <SearchComboboxField
          id="species"
          inputValue={text}
          selectedOption={picked}
          onInputValueChange={setText}
          onOptionChange={setPicked}
          minLetters={2}
          placeholder="Search species"
          onSearch={async (query) =>
            species.filter((option) =>
              option.label.toLowerCase().includes(query.toLowerCase())
            )
          }
        />
      </Field>
    </div>
  );
}
