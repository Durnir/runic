"use client";

import { ToggleGroup, ToggleGroupItem } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="@container flex w-full justify-center">
      <ToggleGroup
        aria-label="Transport filters"
        multiple
        defaultValue={["train", "ferry"]}
        variant="outline"
        spacing={0}
      >
        <ToggleGroupItem className="@max-[11rem]:px-[8px]" value="train">
          Train
        </ToggleGroupItem>
        <ToggleGroupItem className="@max-[11rem]:px-[8px]" value="ferry">
          Ferry
        </ToggleGroupItem>
        <ToggleGroupItem className="@max-[11rem]:px-[8px]" value="bus">
          Bus
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
