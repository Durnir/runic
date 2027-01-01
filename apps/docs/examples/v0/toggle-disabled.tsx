"use client";

import { Toggle } from "@durnir/rushui";
import { IconArmchair } from "@tabler/icons-react";

export default function Example() {
  return (
    <div className="grid justify-items-center gap-2 text-center">
      <Toggle disabled aria-describedby="window-table-hint">
        <IconArmchair aria-hidden="true" />
        Window table
      </Toggle>
      <p id="window-table-hint" className="text-sm text-rush-secondary">
        All window tables are taken at 10:30.
      </p>
    </div>
  );
}
