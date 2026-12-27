"use client";

import { Checkbox, Label } from "@durnir/runic";

export default function Example() {
  return (
    <div className="grid gap-3">
      <Label>
        <Checkbox name="email" defaultChecked />
        Email updates
      </Label>
      <Label>
        <Checkbox name="push" />
        Push notifications
      </Label>
    </div>
  );
}
