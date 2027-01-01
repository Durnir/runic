"use client";

import { RadioGroup, RadioGroupOption } from "@durnir/rushui";

const fares = [
  { value: "standard", label: "Standard", price: "NOK 490", description: "No changes or refunds." },
  {
    value: "flex",
    label: "Flex",
    price: "NOK 640",
    description: "Change or cancel for free until departure.",
  },
  {
    value: "comfort",
    label: "Comfort",
    price: "NOK 820",
    description: "A quiet carriage. Sold out on this train.",
    disabled: true,
  },
];

export default function Example() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <p id="fare-label" className="text-[0.9375rem] font-semibold">
        Fare, Bergen to Oslo
      </p>
      <RadioGroup name="fare" defaultValue="flex" aria-labelledby="fare-label">
        {fares.map((fare) => (
          <RadioGroupOption
            key={fare.value}
            value={fare.value}
            disabled={fare.disabled}
            description={fare.description}
            detail={fare.price}
          >
            {fare.label}
          </RadioGroupOption>
        ))}
      </RadioGroup>
    </div>
  );
}
