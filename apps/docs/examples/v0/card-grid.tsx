import { Badge, Card } from "@durnir/runic";

const islands = [
  { name: "Vaxholm", journey: "1 h", next: "09:40", status: "On time" },
  { name: "Sandhamn", journey: "2 h 30 min", next: "10:15", status: "On time" },
  { name: "Utö", journey: "3 h 15 min", next: "11:05", status: "Delayed" },
];

export default function Example() {
  return (
    <ul className="grid w-full grid-cols-[repeat(auto-fit,minmax(11rem,1fr))] gap-4">
      {islands.map(({ name, journey, next, status }) => (
        <li key={name}>
          <Card className="h-full gap-3 p-4">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-medium">{name}</h3>
              <Badge variant={status === "Delayed" ? "warning" : "success"}>{status}</Badge>
            </div>
            <dl className="grid gap-1 text-sm">
              <div className="flex justify-between gap-2">
                <dt className="text-runic-secondary">Journey</dt>
                <dd className="tabular-nums">{journey}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-runic-secondary">Next</dt>
                <dd className="tabular-nums">{next}</dd>
              </div>
            </dl>
          </Card>
        </li>
      ))}
    </ul>
  );
}
