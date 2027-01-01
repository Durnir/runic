"use client";

import { Field, Textarea } from "@durnir/rushui";
import { useState } from "react";

export default function Example() {
  const [item, setItem] = useState("Blue bag");
  const invalid = item.trim().length < 20;
  return (
    <Field
      label="What did you leave on board?"
      description="The colour, the brand and where you sat help the crew find it."
      error={invalid && "Describe the item in a few more words."}
      className="w-full max-w-xs"
    >
      <Textarea
        name="item"
        rows={3}
        value={item}
        onChange={(event) => setItem(event.target.value)}
      />
    </Field>
  );
}
