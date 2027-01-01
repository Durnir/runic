"use client";

import {
  Button,
  Label,
  RadioGroup,
  RadioGroupOption,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Switch,
} from "@durnir/rushui";
import { useId, useState } from "react";

const times = [
  { value: "any", label: "Any time" },
  { value: "morning", label: "Morning" },
  { value: "afternoon", label: "Afternoon" },
  { value: "evening", label: "Evening" },
];

export default function Example() {
  const [time, setTime] = useState("any");
  const [bar, setBar] = useState(false);
  const [open, setOpen] = useState(false);
  const label = useId();
  const active = Number(time !== "any") + Number(bar) + Number(open);
  const shown = [
    time === "any" && "all",
    open && "open",
    time !== "any" && time,
    "shifts",
    bar && "at the bar",
  ].filter(Boolean);
  function reset() {
    setTime("any");
    setBar(false);
    setOpen(false);
  }
  return (
    <div className="grid justify-items-center gap-3">
      <Sheet>
        <SheetTrigger render={<Button variant="secondary" />}>
          {active ? `Filter shifts (${active})` : "Filter shifts"}
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Filter shifts</SheetTitle>
            <SheetDescription>Week of 4 January. The list updates as you choose.</SheetDescription>
          </SheetHeader>
          <div className="grid gap-6 px-4">
            <div className="grid gap-3">
              <span id={label} className="text-sm font-medium">
                Start time
              </span>
              <RadioGroup aria-labelledby={label} value={time} onValueChange={setTime}>
                {times.map((option) => (
                  <RadioGroupOption key={option.value} value={option.value}>
                    {option.label}
                  </RadioGroupOption>
                ))}
              </RadioGroup>
            </div>
            <div className="grid gap-3">
              <Label className="justify-between gap-4">
                Bar only
                <Switch checked={bar} onCheckedChange={setBar} />
              </Label>
              <Label className="justify-between gap-4">
                Open shifts only
                <Switch checked={open} onCheckedChange={setOpen} />
              </Label>
            </div>
          </div>
          <SheetFooter>
            <SheetClose render={<Button />}>Show shifts</SheetClose>
            <Button variant="secondary" onClick={reset}>
              Reset filters
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
      <p role="status" className="text-sm text-rush-secondary">
        Showing {shown.join(" ")}.
      </p>
    </div>
  );
}
