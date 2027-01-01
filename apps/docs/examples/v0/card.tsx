import { Button, Card } from "@durnir/rushui";

export default function Example() {
  return (
    <Card className="w-full max-w-sm gap-4 p-4">
      <div className="grid gap-1">
        <h3 className="font-medium">Soup of the day</h3>
        <p className="text-sm text-rush-secondary">
          Leek and potato with sourdough, served until 15:00.
        </p>
      </div>
      <Button className="self-start" size="sm">
        Add to order
      </Button>
    </Card>
  );
}
