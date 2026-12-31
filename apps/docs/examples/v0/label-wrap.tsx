"use client";

import { Checkbox, Label, Switch } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-3">
      <Label>
        <Checkbox name="bicycle" />
        Bring a bicycle
      </Label>
      <Label className="justify-between gap-4">
        Window seat
        <Switch name="window" defaultChecked />
      </Label>
    </div>
  );
}
