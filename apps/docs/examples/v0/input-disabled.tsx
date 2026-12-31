"use client";

import { Input, Label } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-5">
      <div className="grid gap-2">
        <Label htmlFor="season-pier">Departure pier</Label>
        <Input
          id="season-pier"
          name="pier"
          defaultValue="Stockholm, Strömkajen"
          readOnly
          aria-describedby="season-pier-hint"
        />
        <p id="season-pier-hint" className="text-sm text-rush-secondary">
          Set by your season ticket.
        </p>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="car-registration">Car registration</Label>
        <Input
          id="car-registration"
          name="registration"
          disabled
          aria-describedby="car-registration-hint"
        />
        <p id="car-registration-hint" className="text-sm text-rush-secondary">
          Add a car to your booking first.
        </p>
      </div>
    </div>
  );
}
