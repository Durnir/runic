"use client";

import { Label, Textarea } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="notes">Travel notes</Label>
      <Textarea
        id="notes"
        name="notes"
        rows={4}
        aria-describedby="hint"
        placeholder="Add a stop along the way…"
      />
      <span id="hint" className="text-sm text-rush-secondary">
        Only you can see these notes.
      </span>
    </div>
  );
}
