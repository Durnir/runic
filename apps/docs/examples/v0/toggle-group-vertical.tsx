"use client";

import { ToggleGroup, ToggleGroupItem } from "@durnir/rushui";

export default function Example() {
  return (
    <ToggleGroup aria-label="Show on map" orientation="vertical" multiple defaultValue={["piers"]}>
      <ToggleGroupItem className="justify-start" value="piers">
        Piers
      </ToggleGroupItem>
      <ToggleGroupItem className="justify-start" value="tickets">
        Ticket offices
      </ToggleGroupItem>
      <ToggleGroupItem className="justify-start" value="parking">
        Bicycle parking
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
