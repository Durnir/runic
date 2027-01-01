"use client";

import { Button, Field, Input, Spinner } from "@durnir/rushui";
import { IconCheck } from "@tabler/icons-react";
import { useEffect, useState } from "react";

export default function Example() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!pending) return;
    // Stands in for a request to your server.
    const request = setTimeout(() => {
      setPending(false);
      setStatus("Menu saved.");
    }, 1500);
    return () => clearTimeout(request);
  }, [pending]);

  return (
    <form
      className="grid w-full max-w-xs gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setStatus("Saving your menu…");
        setPending(true);
      }}
    >
      <Field label="Menu name">
        <Input name="menu" defaultValue="Winter lunch" required />
      </Field>
      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="submit"
          disabled={pending}
          focusableWhenDisabled
          lead={pending ? <Spinner aria-hidden="true" /> : <IconCheck />}
        >
          {pending ? "Saving…" : "Save menu"}
        </Button>
        <p role="status" className="min-h-5 text-sm text-rush-secondary">
          {status}
        </p>
      </div>
    </form>
  );
}
