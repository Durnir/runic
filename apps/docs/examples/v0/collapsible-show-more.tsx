"use client";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@durnir/runic";
import { IconChevronDown } from "@tabler/icons-react";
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
    <li className="flex justify-between border-t border-dashed border-runic-border py-2">
      <span className="font-runic-mono text-xs">{leaves}</span>
      <span className="text-runic-secondary">arrives {arrives}</span>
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
      <ul className="mt-2">
        {first.map(([leaves, arrives]) => (
          <Sailing key={leaves} leaves={leaves} arrives={arrives} />
        ))}
      </ul>
      <CollapsibleContent>
        <ul>
          {more.map(([leaves, arrives]) => (
            <Sailing key={leaves} leaves={leaves} arrives={arrives} />
          ))}
        </ul>
      </CollapsibleContent>
      <CollapsibleTrigger className="group mt-1 text-runic-signal">
        {open ? "Show fewer sailings" : `Show ${more.length} more sailings`}
        <IconChevronDown aria-hidden="true" className="size-4 group-aria-expanded:rotate-180" />
      </CollapsibleTrigger>
    </Collapsible>
  );
}
