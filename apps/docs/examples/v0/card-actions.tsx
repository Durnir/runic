import { Badge, Button, Card } from "@durnir/runic";

const details = [
  ["Departs", "08:25, platform 3"],
  ["Arrives", "15:20, Oslo S"],
  ["Seat", "Car 4, seat 52"],
];

export default function Example() {
  return (
    <Card className="w-full max-w-sm">
      <div className="grid gap-1 p-4 pb-2">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-medium">Bergen to Oslo</h3>
          <Badge variant="success">On time</Badge>
        </div>
        <p className="text-sm text-runic-secondary">Thursday, 1 adult with a bicycle</p>
      </div>
      <dl className="grid px-4 text-sm">
        {details.map(([term, value]) => (
          <div
            key={term}
            className="flex justify-between gap-3 border-b border-dashed border-runic-border py-2 last:border-0"
          >
            <dt className="text-runic-secondary">{term}</dt>
            <dd className="tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex justify-end gap-2 border-t border-runic-border p-4">
        <Button size="sm" variant="outline">
          Change seat
        </Button>
        <Button size="sm">Show ticket</Button>
      </div>
    </Card>
  );
}
