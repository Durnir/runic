"use client";

import { Label, Textarea } from "@durnir/runic";
import { IconAlertCircle } from "@tabler/icons-react";
import { useState } from "react";

export default function Example() {
  const [item, setItem] = useState("Blue bag");
  const invalid = item.trim().length < 20;
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="lost-item">What did you leave on board?</Label>
      <Textarea
        id="lost-item"
        name="item"
        rows={3}
        value={item}
        onChange={(event) => setItem(event.target.value)}
        aria-invalid={invalid}
        aria-describedby={invalid ? "lost-item-hint lost-item-error" : "lost-item-hint"}
      />
      <p id="lost-item-hint" className="text-sm text-runic-secondary">
        The colour, the brand and where you sat help the crew find it.
      </p>
      {invalid && (
        <p id="lost-item-error" className="flex gap-1.5 text-sm text-runic-destructive">
          <IconAlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          Describe the item in a few more words.
        </p>
      )}
    </div>
  );
}
