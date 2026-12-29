"use client";

import { Input, Label } from "@durnir/runic";
import { useId } from "react";

function Passenger({ number }: { number: number }) {
  // A unique ID for each copy of the form, so each label points at its own field.
  const id = useId();
  return (
    <fieldset className="grid gap-2">
      <legend className="mb-2 font-runic-mono text-[0.6875rem] font-medium tracking-[0.08em] text-runic-secondary uppercase">
        Passenger {number}
      </legend>
      <Label htmlFor={id}>Full name</Label>
      <Input id={id} name={`passenger-${number}`} />
    </fieldset>
  );
}

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-6">
      <Passenger number={1} />
      <Passenger number={2} />
    </div>
  );
}
