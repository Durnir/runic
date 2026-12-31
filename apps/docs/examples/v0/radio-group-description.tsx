"use client";

import { Label, RadioGroup, RadioGroupItem } from "@durnir/rushui";

const fares = [
  { value: "standard", label: "Standard", description: "No changes or refunds." },
  { value: "flex", label: "Flex", description: "Change or cancel for free until departure." },
  {
    value: "comfort",
    label: "Comfort",
    description: "A quiet carriage with more room. Sold out on this train.",
    disabled: true,
  },
];

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-3">
      <p id="fare-label" className="text-sm font-medium">
        Fare, Bergen to Oslo
      </p>
      <RadioGroup name="fare" defaultValue="flex" aria-labelledby="fare-label">
        {fares.map((fare) => (
          <div key={fare.value} className="grid gap-1">
            <Label>
              <RadioGroupItem
                value={fare.value}
                disabled={fare.disabled}
                aria-describedby={`fare-${fare.value}-hint`}
              />
              {fare.label}
            </Label>
            <p id={`fare-${fare.value}-hint`} className="ps-6 text-sm text-rush-secondary">
              {fare.description}
            </p>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
}
