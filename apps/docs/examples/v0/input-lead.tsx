"use client";

import { Field, Input } from "@durnir/rushui";
import { IconCalendar } from "@tabler/icons-react";

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-5">
      <Field label="Luggage weight" lead="kg" description="Up to 23 kg on this route.">
        <Input name="weight" inputMode="decimal" defaultValue="18.5" />
      </Field>
      <Field label="Travel date" lead={<IconCalendar aria-hidden="true" />}>
        <Input name="date" defaultValue="9 January" />
      </Field>
    </div>
  );
}
