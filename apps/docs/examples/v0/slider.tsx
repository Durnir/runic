"use client";

import { Slider } from "@durnir/runic";

import { useState } from "react";

export default function Example() {
  const [range, setRange] = useState([2, 8]);
  return (
    <div className="grid w-full max-w-xs gap-1">
      <div className="flex items-center justify-between text-sm">
        <span>Journey time</span>
        <span className="font-runic-mono text-xs">
          {range[0]}–{range[1]} h
        </span>
      </div>
      <Slider
        min={0}
        max={12}
        value={range}
        onValueChange={setRange}
        minStepsBetweenValues={1}
        aria-label="Journey time"
        getAriaLabel={(index) => (index === 0 ? "Minimum duration" : "Maximum duration")}
        getAriaValueText={(_, value) => (value === 1 ? "1 hour" : `${value} hours`)}
      />
    </div>
  );
}
