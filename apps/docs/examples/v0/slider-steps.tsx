"use client";

import { Slider } from "@durnir/runic";
import { useState } from "react";

export default function Example() {
  const [minutes, setMinutes] = useState(30);
  return (
    <div className="grid w-full max-w-xs gap-1">
      <div className="flex items-center justify-between gap-4 text-sm">
        <span id="change-time">Time to change trains</span>
        <span className="font-runic-mono text-xs tabular-nums">{minutes} min</span>
      </div>
      <Slider
        min={10}
        max={60}
        step={10}
        value={minutes}
        onValueChange={setMinutes}
        aria-labelledby="change-time"
        getAriaValueText={(_, value) => `${value} minutes`}
      />
      <div
        aria-hidden="true"
        className="flex justify-between font-runic-mono text-xs text-runic-secondary tabular-nums"
      >
        <span>10</span>
        <span>60</span>
      </div>
    </div>
  );
}
