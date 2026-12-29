"use client";

import { Input, Label } from "@durnir/runic";

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="booking-email">Email</Label>
      <Input
        id="booking-email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="astrid@example.com"
        aria-describedby="booking-email-hint"
      />
      <p id="booking-email-hint" className="text-sm text-runic-secondary">
        We send the booking confirmation here.
      </p>
    </div>
  );
}
