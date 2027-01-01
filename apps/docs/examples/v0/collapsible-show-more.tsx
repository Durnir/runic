"use client";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@durnir/rushui";
import { useState } from "react";

const sailings = [
  ["07:10", "08:05"],
  ["08:40", "09:35"],
  ["10:15", "11:10"],
  ["12:00", "12:55"],
  ["13:30", "14:25"],
  ["15:45", "16:40"],
  ["17:20", "18:15"],
];

function Sailing({ leaves, arrives }: { leaves: string; arrives: string }) {
  return (
    <li className="flex items-center justify-between rounded-rush bg-rush-muted px-3 py-2">
      <span className="font-rush-mono text-xs">{leaves}</span>
      <span className="text-rush-secondary">arrives {arrives}</span>
    </li>
  );
}

export default function Example() {
  const [open, setOpen] = useState(false);
  const first = sailings.slice(0, 3);
  const more = sailings.slice(3);
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-full max-w-xs">
      <strong>Strömkajen to Vaxholm</strong>
      <ul className="mt-2 grid gap-(--rush-gap)">
        {first.map(([leaves, arrives]) => (
          <Sailing key={leaves} leaves={leaves} arrives={arrives} />
        ))}
      </ul>
      <CollapsibleContent>
        <ul className="grid gap-(--rush-gap) pt-(--rush-gap)">
          {more.map(([leaves, arrives]) => (
            <Sailing key={leaves} leaves={leaves} arrives={arrives} />
          ))}
        </ul>
      </CollapsibleContent>
      <CollapsibleTrigger className="mt-2">
        {open ? "Show fewer sailings" : `Show ${more.length} more sailings`}
      </CollapsibleTrigger>
    </Collapsible>
  );
}
