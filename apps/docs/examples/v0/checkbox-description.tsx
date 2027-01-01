"use client";

import { Checkbox, Label } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid max-w-xs gap-4">
      <div className="grid gap-1">
        <Label>
          <Checkbox name="sms" defaultChecked aria-describedby="sms-hint" />
          Text me boarding updates
        </Label>
        <p id="sms-hint" className="ps-14 text-sm text-rush-secondary">
          Gate changes and delays, sent to the number on your booking.
        </p>
      </div>
      <div className="grid gap-1">
        <Label>
          <Checkbox name="print" disabled aria-describedby="print-hint" />
          Printed tickets
        </Label>
        <p id="print-hint" className="ps-14 text-sm text-rush-secondary">
          Not offered on this route.
        </p>
      </div>
    </div>
  );
}
