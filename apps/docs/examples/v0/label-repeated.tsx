"use client";

import { Input, Label } from "@durnir/rushui";
import { useId } from "react";

function Guest({ number }: { number: number }) {
  // A unique ID for each copy of the form, so each label points at its own field.
  const id = useId();
  return (
    <fieldset className="grid gap-2">
      <legend className="mb-2 text-sm font-semibold text-rush-secondary">Guest {number}</legend>
      <Label htmlFor={id}>Full name</Label>
      <Input id={id} name={`guest-${number}`} />
    </fieldset>
  );
}

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-6">
      <Guest number={1} />
      <Guest number={2} />
    </div>
  );
}
