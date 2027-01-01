"use client";

import { Button } from "@durnir/rushui";
import { IconCheck } from "@tabler/icons-react";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>Choose seats</Button>
      <Button lead={<IconCheck />}>Confirm booking</Button>
      <Button lead={null}>Sign in</Button>
      <Button variant="destructive">Cancel trip</Button>
    </div>
  );
}
