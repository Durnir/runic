"use client";

import { RadioGroup, RadioGroupOption } from "@durnir/rushui";

const sizes = [
  { value: "small", label: "Small", price: "£3.20", description: "One shot of espresso." },
  {
    value: "regular",
    label: "Regular",
    price: "£3.70",
    description: "Two shots, and the size most people choose.",
  },
  {
    value: "large",
    label: "Large",
    price: "£4.20",
    description: "Two shots and more milk. Out of cups today.",
    disabled: true,
  },
];

export default function Example() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <p id="size-label" className="text-[0.9375rem] font-semibold">
        Latte size
      </p>
      <RadioGroup name="size" defaultValue="regular" aria-labelledby="size-label">
        {sizes.map((size) => (
          <RadioGroupOption
            key={size.value}
            value={size.value}
            disabled={size.disabled}
            description={size.description}
            detail={size.price}
          >
            {size.label}
          </RadioGroupOption>
        ))}
      </RadioGroup>
    </div>
  );
}
