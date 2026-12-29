"use client";

import { Button, Input, Label } from "@durnir/runic";
import { useState } from "react";

export default function Example() {
  const [result, setResult] = useState("");
  return (
    <form
      className="grid w-full max-w-sm gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        const reference = new FormData(event.currentTarget).get("reference");
        setResult(
          `${String(reference).trim().toUpperCase()}: Strömkajen to Sandhamn, 9 Jan at 09:15.`,
        );
      }}
    >
      <Label htmlFor="lookup-reference">Booking reference</Label>
      <div className="flex gap-2">
        <Input
          id="lookup-reference"
          name="reference"
          autoComplete="off"
          spellCheck={false}
          defaultValue="VX4K2P"
          required
        />
        <Button type="submit" variant="outline">
          Find booking
        </Button>
      </div>
      <p role="status" className="min-h-5 text-sm text-runic-secondary">
        {result}
      </p>
    </form>
  );
}
