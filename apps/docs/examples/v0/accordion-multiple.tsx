"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
} from "@durnir/rushui";
import { useState } from "react";

const stations = [
  {
    value: "bar",
    title: "Bar",
    text: "Opens the café, makes the drinks and takes payment. The first shift starts at 06:30.",
  },
  {
    value: "kitchen",
    title: "Kitchen",
    text: "Cooks breakfast and lunch, then bakes for the next day. The first shift starts at 07:00.",
  },
  {
    value: "tables",
    title: "Tables",
    text: "Seats guests, brings their orders and clears up. The first shift starts at 10:15.",
  },
];

export default function Example() {
  const [open, setOpen] = useState(["tables"]);
  const all = open.length === stations.length;
  return (
    <div className="grid w-full max-w-md gap-2">
      <Button
        variant="ghost"
        size="sm"
        className="justify-self-end"
        onClick={() => setOpen(all ? [] : stations.map((station) => station.value))}
      >
        {all ? "Close all" : "Open all"}
      </Button>
      <Accordion multiple value={open} onValueChange={setOpen}>
        {stations.map((station) => (
          <AccordionItem key={station.value} value={station.value}>
            <AccordionTrigger>{station.title}</AccordionTrigger>
            <AccordionContent>{station.text}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
