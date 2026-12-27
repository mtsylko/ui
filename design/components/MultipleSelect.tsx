import { useState } from 'react';

import { Field, FieldLabel } from '@mtsylko/ui/components/field';
import { MultipleSelect } from '@mtsylko/ui/form';

const known = ['fern', 'shade', 'gift', 'needs repotting', 'flowering'];

export function Example() {
  const [tags, setTags] = useState(['shade', 'gift', 'needs repotting']);
  return (
    <div className="p-6">
      <Field>
        <FieldLabel htmlFor="tags">Tags</FieldLabel>
        <MultipleSelect
          id="tags"
          values={tags}
          onChange={setTags}
          onSearch={async (query) =>
            known.filter((tag) => tag.includes(query.toLowerCase()))
          }
          placeholder="Add a tag"
        />
      </Field>
    </div>
  );
}
