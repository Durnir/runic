"use client";

import { Checkbox, Label } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid max-w-xs gap-4">
      <div className="grid gap-1">
        <Label>
          <Checkbox name="sms" defaultChecked aria-describedby="sms-hint" />
          Text me when it’s ready
        </Label>
        <p id="sms-hint" className="ps-14 text-sm text-rush-secondary">
          One message, sent to the number on your order.
        </p>
      </div>
      <div className="grid gap-1">
        <Label>
          <Checkbox name="receipt" disabled aria-describedby="receipt-hint" />
          Paper receipt
        </Label>
        <p id="receipt-hint" className="ps-14 text-sm text-rush-secondary">
          The receipt printer is being repaired.
        </p>
      </div>
    </div>
  );
}
