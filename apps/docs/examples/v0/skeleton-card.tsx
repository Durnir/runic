"use client";

import { Button, Card, Skeleton } from "@durnir/rushui";

const caption = "text-sm font-semibold text-rush-secondary";

export default function Example() {
  return (
    <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2">
      <figure className="grid gap-2">
        <figcaption className={caption}>Loading</figcaption>
        <Card role="status" className="gap-3 p-4">
          <span className="sr-only">Loading menu item…</span>
          <Skeleton aria-hidden="true" className="my-0.5 h-5 w-2/5" />
          <div aria-hidden="true" className="grid gap-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/5" />
          </div>
          <Skeleton aria-hidden="true" className="h-9 w-38 rounded-rush-button" />
        </Card>
      </figure>
      <figure className="grid gap-2">
        <figcaption className={caption}>Loaded</figcaption>
        <Card className="gap-3 p-4">
          <p className="font-semibold leading-6">Flat white</p>
          <p className="text-sm text-rush-secondary">
            A double shot with steamed milk. Oat milk on request.
          </p>
          <Button className="self-start" size="sm">
            Add to order
          </Button>
        </Card>
      </figure>
    </div>
  );
}
