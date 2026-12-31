"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
} from "@durnir/rushui";
import { useState } from "react";

const berths = [
  {
    value: "seat",
    title: "Reclining seat",
    text: "A seat in an open carriage. Blankets and earplugs are handed out after departure.",
  },
  {
    value: "family",
    title: "Family compartment",
    text: "Four seats around a table, with room for a pram and a door that closes.",
  },
  {
    value: "sleeper",
    title: "Sleeper cabin",
    text: "Two beds, a washbasin and a door that locks. Bedding and towels are included.",
  },
];

export default function Example() {
  const [open, setOpen] = useState(["sleeper"]);
  const all = open.length === berths.length;
  return (
    <div className="grid w-full max-w-md gap-2">
      <Button
        variant="ghost"
        size="sm"
        className="justify-self-end"
        onClick={() => setOpen(all ? [] : berths.map((berth) => berth.value))}
      >
        {all ? "Close all" : "Open all"}
      </Button>
      <Accordion multiple value={open} onValueChange={setOpen}>
        {berths.map((berth) => (
          <AccordionItem key={berth.value} value={berth.value}>
            <AccordionTrigger>{berth.title}</AccordionTrigger>
            <AccordionContent>{berth.text}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
