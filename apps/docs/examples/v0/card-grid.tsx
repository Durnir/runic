import { Badge, Card } from "@durnir/rushui";

const stations = [
  { name: "Bar", working: "2 people", next: "13:30", status: "Covered" },
  { name: "Kitchen", working: "2 people", next: "14:00", status: "Covered" },
  { name: "Tables", working: "1 person", next: "16:15", status: "One short" },
];

export default function Example() {
  return (
    <ul className="grid w-full grid-cols-[repeat(auto-fit,minmax(min(11rem,100%),1fr))] gap-4">
      {stations.map(({ name, working, next, status }) => (
        <li key={name}>
          <Card className="h-full gap-3 p-4">
            <h3 className="font-medium">{name}</h3>
            <dl className="grid gap-1 text-sm">
              <div className="flex justify-between gap-2">
                <dt className="text-rush-secondary">Working now</dt>
                <dd className="tabular-nums">{working}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-rush-secondary">Next change</dt>
                <dd className="tabular-nums">{next}</dd>
              </div>
            </dl>
            <Badge variant={status === "One short" ? "warning" : "success"} className="mt-auto">
              {status}
            </Badge>
          </Card>
        </li>
      ))}
    </ul>
  );
}
