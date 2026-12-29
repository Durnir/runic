"use client";

import { Toggle } from "@durnir/runic";
import { IconBike, IconChargingPile, IconShip } from "@tabler/icons-react";

export default function Example() {
  return (
    <fieldset>
      <legend className="mb-2 font-runic-mono text-[0.6875rem] font-medium tracking-[0.08em] text-runic-secondary uppercase">
        Map layers
      </legend>
      <div className="flex gap-1">
        <Toggle aria-label="Ferry routes" defaultPressed>
          <IconShip aria-hidden="true" />
        </Toggle>
        <Toggle aria-label="Cycle paths">
          <IconBike aria-hidden="true" />
        </Toggle>
        <Toggle aria-label="Charging points">
          <IconChargingPile aria-hidden="true" />
        </Toggle>
      </div>
    </fieldset>
  );
}
