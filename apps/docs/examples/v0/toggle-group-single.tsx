"use client";

import { ToggleGroup, ToggleGroupItem } from "@durnir/rushui";
import { useState } from "react";

export default function Example() {
  const [sort, setSort] = useState(["popular"]);
  return (
    <ToggleGroup
      aria-label="Sort menu"
      value={sort}
      // Pressing the pressed item would empty the group. Ignore that change.
      onValueChange={(next) => {
        if (next.length > 0) setSort(next);
      }}
    >
      <ToggleGroupItem value="popular">Popular</ToggleGroupItem>
      <ToggleGroupItem value="newest">Newest</ToggleGroupItem>
      <ToggleGroupItem value="cheapest">Cheapest</ToggleGroupItem>
    </ToggleGroup>
  );
}
