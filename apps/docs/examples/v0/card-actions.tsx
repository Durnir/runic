import { Badge, Button, Card, CardSection } from "@durnir/rushui";

const details = [
  ["Drinks", "2 flat whites"],
  ["Food", "1 almond croissant"],
  ["Total", "£10.40"],
];

export default function Example() {
  return (
    <Card className="w-full max-w-sm">
      <CardSection className="grid gap-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-medium">Order for table 4</h3>
          <Badge variant="success">Ready</Badge>
        </div>
        <p className="text-sm text-rush-secondary">Two guests, ordered at 09:12</p>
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
          Change order
        </Button>
        <Button size="sm">Take payment</Button>
      </CardSection>
    </Card>
  );
}
