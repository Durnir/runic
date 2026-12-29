"use client";

import { Slider } from "@durnir/runic";

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-1">
      <div className="flex items-center justify-between gap-4 text-sm">
        <span id="search-radius">Search radius</span>
        <span className="font-runic-mono text-xs tabular-nums">5 km</span>
      </div>
      <Slider
        disabled
        min={1}
        max={20}
        defaultValue={5}
        aria-labelledby="search-radius"
        aria-describedby="search-radius-hint"
        getAriaValueText={(_, value) => `${value} kilometres`}
      />
      <p id="search-radius-hint" className="text-sm text-runic-secondary">
        Turn on location to find piers near you.
      </p>
    </div>
  );
}
