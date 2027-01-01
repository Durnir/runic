"use client";

import { Button, Notice } from "@durnir/rushui";
import { useRef, useState } from "react";

export default function Example() {
  const [state, setState] = useState<"idle" | "failed" | "sent">("idle");
  const send = useRef<HTMLButtonElement>(null);
  function retry() {
    setState("sent");
    // The notice took focus with it, so return focus to the control that started the task.
    send.current?.focus();
  }
  return (
    <div className="grid w-full max-w-md justify-items-start gap-3">
      {/* The first attempt fails, to show the error. */}
      <Button ref={send} variant="secondary" onClick={() => setState("failed")}>
        Send order to the kitchen
      </Button>
      {state === "failed" && (
        <Notice
          variant="error"
          role="alert"
          className="w-full"
          action={
            <Button size="sm" variant="secondary" onClick={retry}>
              Try again
            </Button>
          }
        >
          The kitchen printer is out of paper. Put in a new roll, then try again.
        </Notice>
      )}
      <p role="status" className="text-sm text-rush-secondary">
        {state === "sent" ? "Order sent to the kitchen." : ""}
      </p>
    </div>
  );
}
