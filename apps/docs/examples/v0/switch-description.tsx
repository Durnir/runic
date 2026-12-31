"use client";

import { Label, Switch } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-1">
      <Label className="justify-between gap-4">
        Boarding reminders
        <Switch name="reminders" defaultChecked aria-describedby="reminders-hint" />
      </Label>
      <p id="reminders-hint" className="text-sm text-rush-secondary">
        A message 30 minutes before your boat leaves.
      </p>
    </div>
  );
}
