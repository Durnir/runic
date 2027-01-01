"use client";

import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  RadioGroup,
  RadioGroupOption,
} from "@durnir/rushui";
import { useRef, useState } from "react";

const options = [
  { value: "whole", label: "Whole" },
  { value: "skimmed", label: "Semi-skimmed" },
  { value: "oat", label: "Oat" },
];

export default function Example() {
  const [open, setOpen] = useState(false);
  const [milk, setMilk] = useState("whole");
  const trigger = useRef<HTMLButtonElement>(null);
  function done() {
    setOpen(false);
    // The Done button leaves with the panel, so hand focus back to the trigger.
    trigger.current?.focus();
  }
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-full max-w-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span>
          Milk: <strong>{options.find((option) => option.value === milk)?.label}</strong>
        </span>
        <CollapsibleTrigger ref={trigger} aria-label="Change milk">
          Change
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <div className="grid justify-items-start gap-4 pt-3">
          <RadioGroup aria-label="Milk" value={milk} onValueChange={setMilk}>
            {options.map((option) => (
              <RadioGroupOption key={option.value} value={option.value}>
                {option.label}
              </RadioGroupOption>
            ))}
          </RadioGroup>
          <Button size="sm" onClick={done}>
            Done
          </Button>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
