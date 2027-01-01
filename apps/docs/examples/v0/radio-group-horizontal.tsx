"use client";

import { Label, RadioGroup, RadioGroupItem } from "@durnir/rushui";

export default function Example() {
  return (
    <RadioGroup
      render={<fieldset />}
      name="table"
      defaultValue="window"
      aria-labelledby="table-legend"
    >
      <legend id="table-legend" className="mb-3 text-[0.9375rem] font-semibold">
        Table
      </legend>
      <div className="flex flex-wrap gap-x-6 gap-y-3">
        <Label>
          <RadioGroupItem value="window" />
          By the window
        </Label>
        <Label>
          <RadioGroupItem value="door" />
          By the door
        </Label>
        <Label>
          <RadioGroupItem value="any" />
          No preference
        </Label>
      </div>
    </RadioGroup>
  );
}
