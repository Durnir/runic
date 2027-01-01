"use client";

import { Button, Checkbox, Label, RadioGroup, RadioGroupItem, Switch } from "@durnir/rushui";

export default function Example() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-x-14 gap-y-8">
      <RadioGroup name="crossing" defaultValue="vaxholm" aria-label="Crossing">
        <Label>
          <RadioGroupItem value="vaxholm" />
          Vaxholm
        </Label>
        <Label>
          <RadioGroupItem value="sandhamn" />
          Sandhamn
        </Label>
        <Label>
          <RadioGroupItem value="uto" />
          Utö
        </Label>
      </RadioGroup>
      <div className="grid gap-3">
        <Label>
          <Checkbox name="bicycle" defaultChecked />
          Bring a bicycle
        </Label>
        <Label>
          <Switch name="alerts" />
          Delay alerts
        </Label>
        <Button size="sm">Book crossing</Button>
      </div>
    </div>
  );
}
