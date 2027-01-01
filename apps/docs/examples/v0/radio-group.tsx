"use client";

import { RadioGroup, RadioGroupOption } from "@durnir/rushui";

export default function Example() {
  return (
    <RadioGroup
      name="frequency"
      defaultValue="weekly"
      aria-label="Delivery schedule"
      className="w-full max-w-xs"
    >
      <RadioGroupOption value="daily">Daily</RadioGroupOption>
      <RadioGroupOption value="weekly">Weekly</RadioGroupOption>
      <RadioGroupOption value="monthly">Monthly</RadioGroupOption>
    </RadioGroup>
  );
}
