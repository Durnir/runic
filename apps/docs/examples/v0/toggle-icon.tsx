"use client";

import { Toggle } from "@durnir/rushui";
import { IconBike, IconChargingPile, IconShip } from "@tabler/icons-react";

export default function Example() {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold">Map layers</legend>
      <div className="flex gap-(--rush-gap)">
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
