"use client";

import { Progress, ProgressLabel, ProgressValue } from "@durnir/rushui";

const steps = ["Details", "Station", "Hours", "Contract"];
const done = 2;

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Progress
        value={done}
        max={steps.length}
        getAriaValueText={(_, value) => `${value} of ${steps.length} steps done`}
      >
        <ProgressLabel>New team member</ProgressLabel>
        <ProgressValue>{(_, value) => `${value} of ${steps.length}`}</ProgressValue>
      </Progress>
      <p className="text-sm text-rush-secondary">Next: {steps[done]}</p>
    </div>
  );
}
