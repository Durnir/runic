"use client";

import { Toggle } from "@durnir/runic";
import { IconBike } from "@tabler/icons-react";

export default function Example() {
  return (
    <div className="grid justify-items-center gap-2 text-center">
      <Toggle variant="outline" disabled aria-describedby="bicycle-space-hint">
        <IconBike aria-hidden="true" />
        Bicycle space
      </Toggle>
      <p id="bicycle-space-hint" className="text-sm text-runic-secondary">
        Fully booked on the 07:30 to Vaxholm.
      </p>
    </div>
  );
}
