"use client";

import { ToggleGroup, ToggleGroupItem } from "@durnir/rushui";

export default function Example() {
  return (
    <ToggleGroup
      aria-label="Show on schedule"
      orientation="vertical"
      multiple
      defaultValue={["breaks"]}
    >
      <ToggleGroupItem className="justify-start" value="breaks">
        Breaks
      </ToggleGroupItem>
      <ToggleGroupItem className="justify-start" value="open">
        Open shifts
      </ToggleGroupItem>
      <ToggleGroupItem className="justify-start" value="leave">
        Time off
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
