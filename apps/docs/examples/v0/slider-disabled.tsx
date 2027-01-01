"use client";

import { Slider } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-1">
      <div className="flex items-center justify-between gap-4 text-sm">
        <span id="delivery-distance">Delivery distance</span>
        <span className="font-rush-mono text-xs tabular-nums">5 km</span>
      </div>
      <Slider
        disabled
        min={1}
        max={20}
        defaultValue={5}
        aria-labelledby="delivery-distance"
        aria-describedby="delivery-distance-hint"
        getAriaValueText={(_, value) => `${value} kilometres`}
      />
      <p id="delivery-distance-hint" className="text-sm text-rush-secondary">
        Turn on delivery to change how far you go.
      </p>
    </div>
  );
}
