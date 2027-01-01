"use client";

import { Button, Field, Input } from "@durnir/rushui";
import { useState } from "react";

export default function Example() {
  const [result, setResult] = useState("");
  return (
    <form
      className="grid w-full max-w-sm gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        const reference = new FormData(event.currentTarget).get("reference");
        setResult(`${String(reference).trim().toUpperCase()}: table for six, Saturday at 10:30.`);
      }}
    >
      <div className="flex gap-(--rush-gap)">
        <Field label="Booking reference" className="min-w-0 flex-1">
          <Input
            name="reference"
            autoComplete="off"
            spellCheck={false}
            defaultValue="HM4K2P"
            required
          />
        </Field>
        <Button type="submit" className="h-auto">
          Find
        </Button>
      </div>
      <p role="status" className="min-h-5 text-sm text-rush-secondary">
        {result}
      </p>
    </form>
  );
}
