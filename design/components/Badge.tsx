import { Badge } from '@mtsylko/ui/components/badge';

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-2 p-6">
      <Badge>New</Badge>
      <Badge variant="success">Healthy</Badge>
      <Badge variant="warning">Dry</Badge>
      <Badge variant="destructive">Lost</Badge>
      <Badge variant="outline">Indoor</Badge>
      <Badge variant="muted">Resting</Badge>
      <Badge variant="secondary">Gift</Badge>
    </div>
  );
}
