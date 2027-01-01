"use client";

import { ToggleGroup, ToggleGroupItem } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="@container flex w-full justify-center">
      <ToggleGroup aria-label="Menu filters" multiple defaultValue={["drinks", "bakery"]}>
        <ToggleGroupItem value="drinks">Drinks</ToggleGroupItem>
        <ToggleGroupItem value="bakery">Bakery</ToggleGroupItem>
        <ToggleGroupItem value="lunch">Lunch</ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
