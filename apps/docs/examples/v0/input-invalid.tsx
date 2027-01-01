"use client";

import { Field, Input } from "@durnir/rushui";
import { useState } from "react";

export default function Example() {
  const [start, setStart] = useState("7:3");
  const invalid = !/^([01]?\d|2[0-3]):[0-5]\d$/.test(start.trim());
  return (
    <Field
      label="Start time"
      error={invalid && "Enter a time like 07:30."}
      className="w-full max-w-xs"
    >
      <Input
        name="start"
        autoComplete="off"
        value={start}
        onChange={(event) => setStart(event.target.value)}
      />
    </Field>
  );
}
