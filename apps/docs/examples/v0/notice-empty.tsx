"use client";

import { Button, Notice } from "@durnir/rushui";

export default function Example() {
  return (
    <Notice
      variant="empty"
      className="w-full max-w-sm"
      action={
        <Button size="sm" variant="secondary">
          Copy this week
        </Button>
      }
    >
      <p className="font-medium text-rush-ink">No shifts next week yet</p>
      <p>Copy this week’s shifts to start, then change who works when.</p>
    </Notice>
  );
}
