"use client";

import { Slider } from "@durnir/rushui";

import { useState } from "react";

export default function Example() {
  const [range, setRange] = useState([2, 8]);
  return (
    <div className="grid w-full max-w-xs gap-1">
      <div className="flex items-center justify-between text-sm">
        <span>Shift length</span>
        <span className="font-rush-mono text-xs">
          {range[0]} to {range[1]} h
        </span>
      </div>
      <Slider
        min={0}
        max={12}
        value={range}
        onValueChange={setRange}
        minStepsBetweenValues={1}
        aria-label="Shift length"
        getAriaLabel={(index) => (index === 0 ? "Shortest shift" : "Longest shift")}
        getAriaValueText={(_, value) => (value === 1 ? "1 hour" : `${value} hours`)}
      />
    </div>
  );
}
