"use client";

import { Input, Label } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="display-name">Display name</Label>
      <Input id="display-name" name="displayName" autoComplete="nickname" placeholder="Astrid" />
    </div>
  );
}
