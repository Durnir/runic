"use client";

import { Button, Notice } from "@durnir/runic";
import { useRef, useState } from "react";

export default function Example() {
  const [state, setState] = useState<"idle" | "failed" | "saved">("idle");
  const save = useRef<HTMLButtonElement>(null);
  function retry() {
    setState("saved");
    // The notice took focus with it, so return focus to the control that started the task.
    save.current?.focus();
  }
  return (
    <div className="grid w-full max-w-md justify-items-start gap-3">
      {/* The first attempt fails, to show the error. */}
      <Button ref={save} variant="outline" onClick={() => setState("failed")}>
        Save Utö map offline
      </Button>
      {state === "failed" && (
        <Notice
          variant="error"
          role="alert"
          className="w-full"
          action={
            <Button size="sm" variant="outline" onClick={retry}>
              Try again
            </Button>
          }
        >
          There isn’t enough space on this device for the map. Free up some space, then try again.
        </Notice>
      )}
      <p role="status" className="text-sm text-runic-secondary">
        {state === "saved" ? "Utö map saved for offline use." : ""}
      </p>
    </div>
  );
}
