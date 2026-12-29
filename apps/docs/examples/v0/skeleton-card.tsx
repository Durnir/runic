"use client";

import { Button, Card, Skeleton } from "@durnir/runic";

const caption = "font-runic-mono text-[11px] tracking-wider text-runic-secondary uppercase";

export default function Example() {
  return (
    <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2">
      <figure className="grid gap-2">
        <figcaption className={caption}>Loading</figcaption>
        <Card role="status" className="gap-3 p-4">
          <span className="sr-only">Loading departure…</span>
          <Skeleton aria-hidden="true" className="h-5 w-2/5" />
          <div aria-hidden="true" className="grid gap-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/5" />
          </div>
          <Skeleton aria-hidden="true" className="h-7 w-24" />
        </Card>
      </figure>
      <figure className="grid gap-2">
        <figcaption className={caption}>Loaded</figcaption>
        <Card className="gap-3 p-4">
          <h3 className="font-medium">Morning crossing</h3>
          <p className="text-sm text-runic-secondary">
            Stockholm to Vaxholm at 08:15. Bicycles travel free.
          </p>
          <Button className="self-start" size="sm">
            Book a seat
          </Button>
        </Card>
      </figure>
    </div>
  );
}
