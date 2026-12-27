"use client";

import { Label, Switch } from "@durnir/runic";

export default function Example() {
  return (
    <Label className="gap-4">
      Automatic backups
      <Switch name="backups" defaultChecked />
    </Label>
  );
}
