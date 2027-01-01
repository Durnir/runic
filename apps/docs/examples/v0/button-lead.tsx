"use client";

import { Button } from "@durnir/rushui";
import { IconArrowRight, IconCheck } from "@tabler/icons-react";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button lead={<IconArrowRight />}>Choose a table</Button>
      <Button lead={<IconCheck />}>Confirm booking</Button>
      <Button variant="destructive">Cancel order</Button>
    </div>
  );
}
