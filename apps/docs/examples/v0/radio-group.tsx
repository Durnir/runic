"use client";

import { Label, RadioGroup, RadioGroupItem } from "@durnir/rushui";

export default function Example() {
  return (
    <RadioGroup name="frequency" defaultValue="weekly" aria-label="Delivery schedule">
      <Label>
        <RadioGroupItem value="daily" />
        Daily
      </Label>
      <Label>
        <RadioGroupItem value="weekly" />
        Weekly
      </Label>
      <Label>
        <RadioGroupItem value="monthly" />
        Monthly
      </Label>
    </RadioGroup>
  );
}
