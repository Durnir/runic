"use client";

import { Checkbox, Label, RadioGroup, RadioGroupItem } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-x-14 gap-y-8">
      <RadioGroup name="crossing" defaultValue="vaxholm" aria-label="Crossing">
        <Label>
          <RadioGroupItem value="vaxholm" />
          Vaxholm
        </Label>
        <Label>
          <RadioGroupItem value="sandhamn" />
          Sandhamn
        </Label>
        <Label>
          <RadioGroupItem value="uto" />
          Utö
        </Label>
      </RadioGroup>
      <div className="grid gap-3">
        <Label>
          <Checkbox name="bicycle" defaultChecked />
          Bring a bicycle
        </Label>
        <Label>
          <Checkbox name="cabin" />
          Cabin for the night
        </Label>
      </div>
    </div>
  );
}
