"use client";

import { Input, Label } from "@durnir/runic";
import { IconAlertCircle } from "@tabler/icons-react";
import { useState } from "react";

export default function Example() {
  const [postcode, setPostcode] = useState("1853");
  const invalid = !/^\d{3} ?\d{2}$/.test(postcode.trim());
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="postcode">Postcode</Label>
      <Input
        id="postcode"
        name="postcode"
        inputMode="numeric"
        autoComplete="postal-code"
        value={postcode}
        onChange={(event) => setPostcode(event.target.value)}
        aria-invalid={invalid}
        aria-describedby={invalid ? "postcode-error" : undefined}
      />
      {invalid && (
        <p id="postcode-error" className="flex gap-1.5 text-sm text-runic-destructive">
          <IconAlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          Enter a 5-digit postcode, such as 185 31.
        </p>
      )}
    </div>
  );
}
