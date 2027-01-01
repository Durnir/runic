"use client";

import { Field, Textarea } from "@durnir/rushui";

export default function Example() {
  return (
    <Field
      label="Shift notes"
      description="The next shift reads these notes."
      className="w-full max-w-xs"
    >
      <Textarea name="notes" rows={4} placeholder="The grinder needs cleaning…" />
    </Field>
  );
}
