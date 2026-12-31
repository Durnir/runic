"use client";

import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Label,
  RadioGroup,
  RadioGroupItem,
} from "@durnir/rushui";
import { IconChevronDown } from "@tabler/icons-react";
import { useRef, useState } from "react";

const options = [
  { value: "0", label: "No bicycles" },
  { value: "1", label: "One bicycle" },
  { value: "2", label: "Two bicycles" },
];

export default function Example() {
  const [open, setOpen] = useState(false);
  const [bicycles, setBicycles] = useState("0");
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
          Bicycles: <strong>{options.find((option) => option.value === bicycles)?.label}</strong>
        </span>
        <CollapsibleTrigger
          ref={trigger}
          aria-label="Change bicycles"
          className="group text-rush-signal"
        >
          Change
          <IconChevronDown aria-hidden="true" className="size-4 group-aria-expanded:rotate-180" />
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <div className="grid justify-items-start gap-4 pt-3">
          <RadioGroup aria-label="Bicycles" value={bicycles} onValueChange={setBicycles}>
            {options.map((option) => (
              <Label key={option.value}>
                <RadioGroupItem value={option.value} />
                {option.label}
              </Label>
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
