"use client";

import {
  Button,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  RadioGroup,
  RadioGroupOption,
} from "@durnir/rushui";
import { IconBell } from "@tabler/icons-react";
import { type FormEvent, useState } from "react";

const options = [
  { value: "15", label: "15 minutes before" },
  { value: "30", label: "30 minutes before" },
  { value: "60", label: "1 hour before" },
];

export default function Example() {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState<string | null>(null);
  const [choice, setChoice] = useState("30");
  function openChange(next: boolean) {
    // Start from the saved reminder each time, so Escape discards a change.
    if (next) setChoice(saved ?? "30");
    setOpen(next);
  }
  function save(event: FormEvent) {
    event.preventDefault();
    setSaved(choice);
    setOpen(false);
  }
  const label = options.find((option) => option.value === saved)?.label;
  return (
    <Popover open={open} onOpenChange={openChange}>
      <PopoverTrigger render={<Button variant="secondary" />}>
        <IconBell aria-hidden="true" />
        {label ? `Reminder ${label}` : "Set a reminder"}
      </PopoverTrigger>
      <PopoverContent className="p-4">
        <form onSubmit={save} className="grid gap-4">
          <PopoverHeader>
            <PopoverTitle>Departure reminder</PopoverTitle>
            <PopoverDescription>
              We’ll notify you before the 07:15 train leaves Bergen.
            </PopoverDescription>
          </PopoverHeader>
          <RadioGroup aria-label="Remind me" value={choice} onValueChange={setChoice}>
            {options.map((option) => (
              <RadioGroupOption key={option.value} value={option.value}>
                {option.label}
              </RadioGroupOption>
            ))}
          </RadioGroup>
          <Button type="submit" size="sm" className="justify-self-start">
            Save reminder
          </Button>
        </form>
      </PopoverContent>
    </Popover>
  );
}
