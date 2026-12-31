"use client";

import { ToggleGroup, ToggleGroupItem } from "@durnir/rushui";
import { useState } from "react";

export default function Example() {
  const [view, setView] = useState(["week"]);
  const [pier, setPier] = useState(["2"]);
  return (
    <div className="flex flex-wrap items-start justify-center gap-10">
      {/* Keep one item on: ignore the change that would turn the last one off. */}
      <ToggleGroup
        aria-label="Timetable view"
        value={view}
        onValueChange={(next) => next.length && setView(next)}
      >
        <ToggleGroupItem value="day">Day</ToggleGroupItem>
        <ToggleGroupItem value="week">Week</ToggleGroupItem>
        <ToggleGroupItem value="month">Month</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup
        aria-label="Departure pier"
        orientation="vertical"
        value={pier}
        onValueChange={(next) => next.length && setPier(next)}
      >
        <ToggleGroupItem className="justify-start px-3" value="1">
          Pier 1
        </ToggleGroupItem>
        <ToggleGroupItem className="justify-start px-3" value="2">
          Pier 2
        </ToggleGroupItem>
        <ToggleGroupItem className="justify-start px-3" value="3">
          Pier 3
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
