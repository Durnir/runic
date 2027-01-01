"use client";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@durnir/rushui";
import { useState } from "react";

const bookings = [
  { time: "09:00", guests: 2 },
  { time: "09:45", guests: 4 },
  { time: "10:30", guests: 6 },
  { time: "11:15", guests: 2 },
  { time: "12:00", guests: 3 },
  { time: "12:45", guests: 4 },
  { time: "13:30", guests: 2 },
];

function Booking({ time, guests }: { time: string; guests: number }) {
  return (
    <li className="flex items-center justify-between rounded-rush bg-rush-muted px-3 py-2">
      <span className="font-rush-mono text-xs">{time}</span>
      <span className="text-rush-secondary">table for {guests}</span>
    </li>
  );
}

export default function Example() {
  const [open, setOpen] = useState(false);
  const first = bookings.slice(0, 3);
  const more = bookings.slice(3);
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-full max-w-xs">
      <strong>Saturday’s bookings</strong>
      <ul className="mt-2 grid gap-(--rush-gap)">
        {first.map((booking) => (
          <Booking key={booking.time} {...booking} />
        ))}
      </ul>
      <CollapsibleContent>
        <ul className="grid gap-(--rush-gap) pt-(--rush-gap)">
          {more.map((booking) => (
            <Booking key={booking.time} {...booking} />
          ))}
        </ul>
      </CollapsibleContent>
      <CollapsibleTrigger className="mt-2">
        {open ? "Show fewer bookings" : `Show ${more.length} more bookings`}
      </CollapsibleTrigger>
    </Collapsible>
  );
}
