"use client";

import { Field, Input } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-5">
      <Field label="Station" description="Set by your manager.">
        <Input name="station" defaultValue="Bar" readOnly />
      </Field>
      <Field label="Swap with" description="Choose a shift to swap first." disabled>
        <Input name="swap" />
      </Field>
    </div>
  );
}
