import { Badge, Button, Card, CardSection } from "@durnir/rushui";

const details = [
  ["Departs", "08:25, platform 3"],
  ["Arrives", "15:20, Oslo S"],
  ["Seat", "Car 4, seat 52"],
];

export default function Example() {
  return (
    <Card className="w-full max-w-sm">
      <CardSection className="grid gap-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-medium">Bergen to Oslo</h3>
          <Badge variant="success">On time</Badge>
        </div>
        <p className="text-sm text-rush-secondary">Thursday, 1 adult with a bicycle</p>
      </CardSection>
      <CardSection>
        <dl className="grid gap-3 text-sm">
          {details.map(([term, value]) => (
            <div key={term} className="flex flex-wrap justify-between gap-x-3">
              <dt className="text-rush-secondary">{term}</dt>
              <dd className="tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </CardSection>
      <CardSection className="flex flex-wrap justify-end gap-2">
        <Button size="sm" variant="secondary">
          Change seat
        </Button>
        <Button size="sm">Show ticket</Button>
      </CardSection>
    </Card>
  );
}
