"use client";

import { Field, Input } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-5">
      <Field label="Departure pier" description="Set by your season ticket.">
        <Input name="pier" defaultValue="Stockholm, Strömkajen" readOnly />
      </Field>
      <Field label="Car registration" description="Add a car to your booking first." disabled>
        <Input name="registration" />
      </Field>
    </div>
  );
}
