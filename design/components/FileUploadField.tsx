import { useState } from 'react';

import { FileUploadField } from '@mtsylko/ui/components/file-upload-field';

export function Example() {
  const [file, setFile] = useState('');
  return (
    <div className="grid grid-cols-2 items-start gap-4 p-6">
      <FileUploadField
        id="photo"
        value={file}
        onValueChange={setFile}
        accept=".png,.jpg"
        acceptedFormatsLabel="PNG or JPG"
        maxSizeMb={5}
        uploadLabel="Photo"
      />
      <FileUploadField
        id="sending"
        value="fern.png"
        onValueChange={() => {}}
        accept=".png,.jpg"
        acceptedFormatsLabel="PNG or JPG"
        maxSizeMb={5}
        uploadLabel="Photo being sent"
        uploadPercent={64}
      />
    </div>
  );
}
