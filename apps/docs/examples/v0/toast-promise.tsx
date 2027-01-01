"use client";

import { Button, useToast } from "@durnir/rushui";
import { useState } from "react";

/** Stands in for a request that takes two seconds. */
const send = () => new Promise((resolve) => setTimeout(resolve, 2000));

export default function Example() {
  const toast = useToast();
  const [sending, setSending] = useState(false);
  async function share() {
    setSending(true);
    await toast.promise(send(), {
      loading: { title: "Sending next week’s shifts" },
      success: { title: "Shifts sent", description: "All nine people have them." },
      error: { title: "The shifts weren’t sent", description: "Try again." },
    });
    setSending(false);
  }
  return (
    <Button variant="secondary" disabled={sending} focusableWhenDisabled onClick={share}>
      Send shifts
    </Button>
  );
}
