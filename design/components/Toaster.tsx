import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { Toaster } from '@mtsylko/ui/components/sonner';

const readTheme = () =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';

function useTheme() {
  const [theme, setTheme] = useState<'dark' | 'light'>(readTheme);
  useEffect(() => {
    const watcher = new MutationObserver(() => setTheme(readTheme()));
    watcher.observe(document.documentElement, { attributes: true });
    return () => watcher.disconnect();
  }, []);
  return theme;
}

export function Example() {
  const theme = useTheme();
  useEffect(() => {
    toast.error('Plant could not be deleted', {
      description: 'No connection',
      duration: Infinity
    });
    toast.warning('Water level is low', { duration: Infinity });
    toast.success('Plant moved', {
      duration: Infinity,
      action: { label: 'Undo', onClick: () => {} }
    });
  }, []);

  return (
    <Toaster
      theme={theme}
      position="top-center"
      richColors
      closeButton
      expand
      visibleToasts={3}
    />
  );
}
