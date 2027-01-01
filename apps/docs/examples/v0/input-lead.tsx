"use client";

import { Field, Input } from "@durnir/rushui";
import { IconCalendar } from "@tabler/icons-react";

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-5">
      <Field label="Coffee beans" lead="kg" description="Order by noon on Monday.">
        <Input name="weight" inputMode="decimal" defaultValue="12.5" />
      </Field>
      <Field label="Delivery date" lead={<IconCalendar aria-hidden="true" />}>
        <Input name="date" defaultValue="6 January" />
      </Field>
    </div>
  );
}
