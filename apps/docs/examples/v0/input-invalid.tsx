"use client";

import { Field, Input } from "@durnir/rushui";
import { useState } from "react";

export default function Example() {
  const [postcode, setPostcode] = useState("1853");
  const invalid = !/^\d{3} ?\d{2}$/.test(postcode.trim());
  return (
    <Field
      label="Postcode"
      error={invalid && "Enter a 5-digit postcode, such as 185 31."}
      className="w-full max-w-xs"
    >
      <Input
        name="postcode"
        inputMode="numeric"
        autoComplete="postal-code"
        value={postcode}
        onChange={(event) => setPostcode(event.target.value)}
      />
    </Field>
  );
}
