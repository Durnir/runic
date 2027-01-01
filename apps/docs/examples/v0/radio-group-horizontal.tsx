"use client";

import { Label, RadioGroup, RadioGroupItem } from "@durnir/rushui";

export default function Example() {
  return (
    <RadioGroup
      render={<fieldset />}
      name="seat"
      defaultValue="window"
      aria-labelledby="seat-legend"
    >
      <legend id="seat-legend" className="mb-3 text-[0.9375rem] font-semibold">
        Seat
      </legend>
      <div className="flex flex-wrap gap-x-6 gap-y-3">
        <Label>
          <RadioGroupItem value="window" />
          Window
        </Label>
        <Label>
          <RadioGroupItem value="aisle" />
          Aisle
        </Label>
        <Label>
          <RadioGroupItem value="any" />
          No preference
        </Label>
      </div>
    </RadioGroup>
  );
}
