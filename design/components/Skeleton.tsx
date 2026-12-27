import { Skeleton } from '@mtsylko/ui/components/skeleton';
import { Spinner } from '@mtsylko/ui/components/spinner';

export function Example() {
  return (
    <div className="flex items-center gap-6 p-6">
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full max-w-sm" />
      </div>
      <Spinner className="size-6 text-muted-foreground" />
    </div>
  );
}
