"use client";

import { Button, Checkbox, Label, RadioGroup, RadioGroupItem, Switch } from "@durnir/rushui";
import { IconArrowRight } from "@tabler/icons-react";

export default function Example() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-x-14 gap-y-8">
      <RadioGroup name="drink" defaultValue="flat-white" aria-label="Drink">
        <Label>
          <RadioGroupItem value="flat-white" />
          Flat white
        </Label>
        <Label>
          <RadioGroupItem value="oat-latte" />
          Oat latte
        </Label>
        <Label>
          <RadioGroupItem value="earl-grey" />
          Earl Grey
        </Label>
      </RadioGroup>
      <div className="grid gap-3">
        <Label>
          <Checkbox name="shot" defaultChecked />
          Extra shot
        </Label>
        <Label>
          <Switch name="text" />
          Text me when ready
        </Label>
        <Button size="sm" lead={<IconArrowRight />}>
          Place order
        </Button>
      </div>
    </div>
  );
}
