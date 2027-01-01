"use client";

import { Field, Input } from "@durnir/rushui";

export default function Example() {
  return (
    <Field
      label="Email"
      description="We send the booking confirmation here."
      className="w-full max-w-xs"
    >
      <Input name="email" type="email" autoComplete="email" placeholder="hannah@example.com" />
    </Field>
  );
}
