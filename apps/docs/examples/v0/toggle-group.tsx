"use client";

import { ToggleGroup, ToggleGroupItem } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="@container flex w-full justify-center">
      <ToggleGroup aria-label="Transport filters" multiple defaultValue={["train", "ferry"]}>
        <ToggleGroupItem value="train">Train</ToggleGroupItem>
        <ToggleGroupItem value="ferry">Ferry</ToggleGroupItem>
        <ToggleGroupItem value="bus">Bus</ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
