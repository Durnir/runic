"use client";

import { ToggleGroup, ToggleGroupItem } from "@durnir/rushui";

export default function Example() {
  return (
    <ToggleGroup
      aria-label="Show on map"
      orientation="vertical"
      multiple
      defaultValue={["piers"]}
      variant="outline"
      spacing={0}
    >
      <ToggleGroupItem className="justify-start px-3" value="piers">
        Piers
      </ToggleGroupItem>
      <ToggleGroupItem className="justify-start px-3" value="tickets">
        Ticket offices
      </ToggleGroupItem>
      <ToggleGroupItem className="justify-start px-3" value="parking">
        Bicycle parking
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
