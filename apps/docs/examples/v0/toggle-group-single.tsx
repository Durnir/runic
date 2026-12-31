"use client";

import { ToggleGroup, ToggleGroupItem } from "@durnir/rushui";
import { useState } from "react";

export default function Example() {
  const [sort, setSort] = useState(["earliest"]);
  return (
    <ToggleGroup
      aria-label="Sort departures"
      variant="outline"
      value={sort}
      // Pressing the pressed item would empty the group. Ignore that change.
      onValueChange={(next) => {
        if (next.length > 0) setSort(next);
      }}
    >
      <ToggleGroupItem value="earliest">Earliest</ToggleGroupItem>
      <ToggleGroupItem value="fastest">Fastest</ToggleGroupItem>
      <ToggleGroupItem value="cheapest">Cheapest</ToggleGroupItem>
    </ToggleGroup>
  );
}
