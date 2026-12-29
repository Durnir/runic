"use client";

import { Progress, ProgressLabel, ProgressValue } from "@durnir/runic";

const steps = ["Passengers", "Seats", "Bicycles", "Payment"];
const done = 2;

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Progress
        value={done}
        max={steps.length}
        getAriaValueText={(_, value) => `${value} of ${steps.length} steps done`}
      >
        <ProgressLabel>Check-in</ProgressLabel>
        <ProgressValue>{(_, value) => `${value} of ${steps.length}`}</ProgressValue>
      </Progress>
      <p className="text-sm text-runic-secondary">Next: {steps[done]}</p>
    </div>
  );
}
