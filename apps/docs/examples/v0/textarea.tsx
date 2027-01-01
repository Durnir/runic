"use client";

import { Field, Textarea } from "@durnir/rushui";

export default function Example() {
  return (
    <Field
      label="Travel notes"
      description="Only you can see these notes."
      className="w-full max-w-xs"
    >
      <Textarea name="notes" rows={4} placeholder="Add a stop along the way…" />
    </Field>
  );
}
