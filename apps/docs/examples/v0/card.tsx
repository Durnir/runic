import { Button, Card } from "@durnir/rushui";

export default function Example() {
  return (
    <Card className="w-full max-w-sm gap-4 p-4">
      <div className="grid gap-1">
        <h3 className="font-medium">Morning crossing</h3>
        <p className="text-sm text-rush-secondary">
          Stockholm to Vaxholm at 08:15. Bicycles travel free.
        </p>
      </div>
      <Button className="self-start" size="sm">
        Book a seat
      </Button>
    </Card>
  );
}
