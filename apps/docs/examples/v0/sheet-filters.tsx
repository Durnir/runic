"use client";

import {
  Button,
  Label,
  RadioGroup,
  RadioGroupItem,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Switch,
} from "@durnir/runic";
import { useId, useState } from "react";

const times = [
  { value: "any", label: "Any time" },
  { value: "morning", label: "Morning" },
  { value: "afternoon", label: "Afternoon" },
  { value: "evening", label: "Evening" },
];

export default function Example() {
  const [time, setTime] = useState("any");
  const [bicycle, setBicycle] = useState(false);
  const [direct, setDirect] = useState(false);
  const label = useId();
  const active = Number(time !== "any") + Number(bicycle) + Number(direct);
  const shown = [
    time === "any" && "all",
    direct && "direct",
    time !== "any" && time,
    "sailings",
    bicycle && "with space for a bicycle",
  ].filter(Boolean);
  function reset() {
    setTime("any");
    setBicycle(false);
    setDirect(false);
  }
  return (
    <div className="grid justify-items-center gap-3">
      <Sheet>
        <SheetTrigger render={<Button variant="outline" />}>
          {active ? `Filter sailings (${active})` : "Filter sailings"}
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Filter sailings</SheetTitle>
            <SheetDescription>
              Strömkajen to Sandhamn. Results update as you choose.
            </SheetDescription>
          </SheetHeader>
          <div className="grid gap-6 px-4">
            <div className="grid gap-3">
              <span id={label} className="text-sm font-medium">
                Departure time
              </span>
              <RadioGroup aria-labelledby={label} value={time} onValueChange={setTime}>
                {times.map((option) => (
                  <Label key={option.value}>
                    <RadioGroupItem value={option.value} />
                    {option.label}
                  </Label>
                ))}
              </RadioGroup>
            </div>
            <div className="grid gap-3">
              <Label className="justify-between gap-4">
                Space for a bicycle
                <Switch checked={bicycle} onCheckedChange={setBicycle} />
              </Label>
              <Label className="justify-between gap-4">
                Direct sailings only
                <Switch checked={direct} onCheckedChange={setDirect} />
              </Label>
            </div>
          </div>
          <SheetFooter>
            <SheetClose render={<Button />}>Show sailings</SheetClose>
            <Button variant="outline" onClick={reset}>
              Reset filters
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
      <p role="status" className="text-sm text-runic-secondary">
        Showing {shown.join(" ")}.
      </p>
    </div>
  );
}
