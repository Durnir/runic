"use client";

import { Button, Input, Label, Spinner } from "@durnir/runic";
import { useEffect, useState } from "react";

export default function Example() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!pending) return;
    // Stands in for a request to your server.
    const request = setTimeout(() => {
      setPending(false);
      setStatus("Trip saved.");
    }, 1500);
    return () => clearTimeout(request);
  }, [pending]);

  return (
    <form
      className="grid w-full max-w-xs gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setStatus("Saving your trip…");
        setPending(true);
      }}
    >
      <div className="grid gap-2">
        <Label htmlFor="trip-name">Trip name</Label>
        <Input id="trip-name" name="trip" defaultValue="Midsummer on Utö" required />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={pending} focusableWhenDisabled>
          {pending && <Spinner aria-hidden="true" />}
          {pending ? "Saving…" : "Save trip"}
        </Button>
        <p role="status" className="min-h-5 text-sm text-runic-secondary">
          {status}
        </p>
      </div>
    </form>
  );
}
