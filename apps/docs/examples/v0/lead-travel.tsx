"use client";

import { ToggleGroup, ToggleGroupItem } from "@durnir/rushui";
import { useState } from "react";

export default function Example() {
  const [view, setView] = useState(["week"]);
  const [station, setStation] = useState(["kitchen"]);
  return (
    <div className="flex flex-wrap items-start justify-center gap-10">
      {/* Keep one item on: ignore the change that would turn the last one off. */}
      <ToggleGroup
        aria-label="Schedule view"
        value={view}
        onValueChange={(next) => next.length && setView(next)}
      >
        <ToggleGroupItem value="day">Day</ToggleGroupItem>
        <ToggleGroupItem value="week">Week</ToggleGroupItem>
        <ToggleGroupItem value="month">Month</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup
        aria-label="Station"
        orientation="vertical"
        value={station}
        onValueChange={(next) => next.length && setStation(next)}
      >
        <ToggleGroupItem className="justify-start" value="bar">
          Bar
        </ToggleGroupItem>
        <ToggleGroupItem className="justify-start" value="kitchen">
          Kitchen
        </ToggleGroupItem>
        <ToggleGroupItem className="justify-start" value="tables">
          Tables
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
